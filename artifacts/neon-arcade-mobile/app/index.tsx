import { StatusBar } from "expo-status-bar";
import * as WebBrowser from "expo-web-browser";
import { useEffect, useRef } from "react";
import { Alert, Platform, StyleSheet, Vibration, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import WebView, { type WebViewMessageEvent } from "react-native-webview";

import { GAME_HTML } from "@/constants/gameHtml";

const SKUS = ["credits_100", "credits_600", "remove_ads"] as const;
type Sku = (typeof SKUS)[number];
const ALLOWED_SKUS = new Set<string>(SKUS);

// Ad throttling: at most 3 rewarded ads per hour AND minimum 30s between ads.
const AD_COOLDOWN_MS = 30_000;
const AD_HOURLY_LIMIT = 3;
const AD_WINDOW_MS = 60 * 60 * 1000;

const SS_ADS_DISABLED = "neon_ads_disabled_v1";
const SS_AD_HISTORY = "neon_ad_history_v1";

let SecureStore: typeof import("expo-secure-store") | null = null;
let InAppPurchases: typeof import("expo-in-app-purchases") | null = null;
let GoogleAds: typeof import("react-native-google-mobile-ads") | null = null;
try {
  SecureStore = require("expo-secure-store");
} catch {
  /* not available (web preview / Expo Go without native module) */
}
try {
  InAppPurchases = require("expo-in-app-purchases");
} catch {
  /* not available */
}
try {
  GoogleAds = require("react-native-google-mobile-ads");
} catch {
  /* not available in Expo Go / web — falls back to simulated rewarded video. */
}

// AdMob ad unit IDs. iOS rewarded comes from the user's AdMob console; Android uses
// Google's official test ID until a real Android unit is created.
const REWARDED_AD_UNIT_IOS = "ca-app-pub-5934262465616821/2998677978";
const REWARDED_AD_UNIT_ANDROID = "ca-app-pub-3940256099942544/5224354917"; // test ID
function rewardedUnitId(): string {
  if (Platform.OS === "ios") return REWARDED_AD_UNIT_IOS;
  return REWARDED_AD_UNIT_ANDROID;
}

function getWsUrl(): string {
  const domain = process.env.EXPO_PUBLIC_DOMAIN;
  if (domain) return `wss://${domain}/api/ws`;
  if (Platform.OS === "web" && typeof window !== "undefined" && window.location) {
    const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
    return `${proto}//${window.location.host}/api/ws`;
  }
  return "";
}

function getApiBase(): string {
  const domain = process.env.EXPO_PUBLIC_DOMAIN;
  if (domain) return `https://${domain}`;
  if (Platform.OS === "web" && typeof window !== "undefined" && window.location) {
    return `${window.location.protocol}//${window.location.host}`;
  }
  return "";
}

function buildHtml(): string {
  return GAME_HTML.replace("__WS_URL__", getWsUrl()).replace("__API_URL__", getApiBase());
}

function injectJs(ref: React.RefObject<WebView | null>, code: string) {
  try {
    ref.current?.injectJavaScript(code + "; true;");
  } catch {
    /* noop */
  }
}

async function ssGet(key: string): Promise<string | null> {
  if (!SecureStore || Platform.OS === "web") return null;
  try {
    return await SecureStore.getItemAsync(key);
  } catch {
    return null;
  }
}
async function ssSet(key: string, value: string): Promise<void> {
  if (!SecureStore || Platform.OS === "web") return;
  try {
    await SecureStore.setItemAsync(key, value);
  } catch {
    /* noop */
  }
}

interface PendingPurchase {
  ok: (info?: string) => void;
  fail: (info: string) => void;
  timer: ReturnType<typeof setTimeout>;
}

interface StoreState {
  adsDisabled: boolean;
  adHistory: number[]; // timestamps (ms) of recent rewarded ads granted
  prices: Partial<Record<Sku, string>>;
  iapConnected: boolean;
}

function adGate(history: number[]): { ok: true } | { ok: false; reason: string; waitMs: number } {
  const now = Date.now();
  const recent = history.filter((t) => now - t < AD_WINDOW_MS);
  if (recent.length >= AD_HOURLY_LIMIT) {
    const oldest = Math.min(...recent);
    return { ok: false, reason: "HOURLY_LIMIT", waitMs: AD_WINDOW_MS - (now - oldest) };
  }
  const last = recent.length ? Math.max(...recent) : 0;
  const since = now - last;
  if (last && since < AD_COOLDOWN_MS) {
    return { ok: false, reason: "COOLDOWN", waitMs: AD_COOLDOWN_MS - since };
  }
  return { ok: true };
}

function fmtWait(ms: number): string {
  const s = Math.ceil(ms / 1000);
  if (s < 60) return `${s}s`;
  const m = Math.ceil(s / 60);
  return `${m}m`;
}

function makeMessageHandler(state: StoreStateInternal, inject: (code: string) => void) {
  return async (msg: { type?: string; [k: string]: unknown }) => {
    if (msg?.type === "vibrate") {
      const v = msg.ms as number | number[] | undefined;
      if (typeof v === "number") Vibration.vibrate(v);
      else if (Array.isArray(v)) Vibration.vibrate(v);
      return;
    }
    if (msg?.type === "openUrl" && typeof msg.url === "string") {
      WebBrowser.openBrowserAsync(msg.url).catch(() => {});
      return;
    }
    if (msg?.type === "restorePurchases") {
      if (state.adsDisabled) {
        Alert.alert("Restore Purchases", "Ads are already removed on this device.");
        inject(`window.__noAdsInit&&window.__noAdsInit(true)`);
        return;
      }
      if (!InAppPurchases) {
        Alert.alert("Restore Purchases", "In-app purchases unavailable in this build.");
        return;
      }
      try {
        const history = await InAppPurchases.getPurchaseHistoryAsync();
        const restored = (history.results ?? []).some(
          (r: any) => r.productId === "remove_ads" && r.acknowledged !== false,
        );
        if (restored) {
          state.adsDisabled = true;
          await ssSet(SS_ADS_DISABLED, "1");
          inject(`window.__noAdsInit&&window.__noAdsInit(true)`);
          Alert.alert("Restore Purchases", "Ads removed restored successfully.");
        } else {
          Alert.alert("Restore Purchases", "No prior purchases found for this account.");
        }
      } catch {
        Alert.alert("Restore Purchases", "Could not reach the store. Please try again later.");
      }
      return;
    }

    if (msg?.type === "watchAd") {
      const gate = adGate(state.adHistory);
      if (!gate.ok) {
        const wait = fmtWait(gate.waitMs);
        const reason =
          gate.reason === "HOURLY_LIMIT"
            ? `You've reached the limit of ${AD_HOURLY_LIMIT} rewarded ads per hour. Try again in ${wait}.`
            : `Please wait ${wait} before watching another ad.`;
        Alert.alert("Slow Down", reason);
        inject(
          `window.__adResult&&window.__adResult(${JSON.stringify({
            ok: false,
            msg: gate.reason === "HOURLY_LIMIT" ? `LIMIT - WAIT ${wait}` : `COOLDOWN - WAIT ${wait}`,
            waitMs: gate.waitMs,
          })})`,
        );
        return;
      }
      const grant = () => {
        state.adHistory.push(Date.now());
        ssSet(SS_AD_HISTORY, JSON.stringify(state.adHistory));
        inject(`window.__adResult&&window.__adResult(${JSON.stringify({ ok: true })})`);
      };
      const cancel = (reasonMsg = "AD CANCELLED") =>
        inject(`window.__adResult&&window.__adResult(${JSON.stringify({ ok: false, msg: reasonMsg })})`);

      // Real Google Mobile Ads rewarded flow when the native module is available.
      if (GoogleAds && Platform.OS !== "web") {
        try {
          const { RewardedAd, RewardedAdEventType, AdEventType } = GoogleAds;
          const rewarded = RewardedAd.createForAdRequest(rewardedUnitId(), {
            requestNonPersonalizedAdsOnly: true,
          });
          let rewarded_earned = false;
          let settled = false;
          const cleanup: Array<() => void> = [];
          const finish = (ok: boolean, info?: string) => {
            if (settled) return;
            settled = true;
            cleanup.forEach((u) => {
              try {
                u();
              } catch {}
            });
            if (ok) grant();
            else cancel(info ?? "AD UNAVAILABLE");
          };
          cleanup.push(
            rewarded.addAdEventListener(RewardedAdEventType.LOADED, () => {
              try {
                rewarded.show();
              } catch {
                finish(false, "AD SHOW FAILED");
              }
            }),
          );
          cleanup.push(
            rewarded.addAdEventListener(RewardedAdEventType.EARNED_REWARD, () => {
              rewarded_earned = true;
            }),
          );
          cleanup.push(
            rewarded.addAdEventListener(AdEventType.CLOSED, () => finish(rewarded_earned, "AD CLOSED")),
          );
          cleanup.push(
            rewarded.addAdEventListener(AdEventType.ERROR, () => finish(false, "AD ERROR")),
          );
          // Hard timeout in case the ad never loads.
          const tid = setTimeout(() => finish(false, "AD TIMEOUT"), 30_000);
          cleanup.push(() => clearTimeout(tid));
          rewarded.load();
          return;
        } catch {
          // Fall through to simulation if the SDK errored unexpectedly.
        }
      }

      // Dev / Expo Go / web preview fallback: simulated rewarded video.
      Alert.alert(
        "Watch Ad (Preview)",
        `Real rewarded video requires a native build with the AdMob SDK. Grant 25 test credits now?\n\n(Limit: ${AD_HOURLY_LIMIT}/hour, ${AD_COOLDOWN_MS / 1000}s cooldown)`,
        [
          { text: "Cancel", style: "cancel", onPress: () => cancel() },
          { text: "Grant", onPress: grant },
        ],
        { cancelable: false, onDismiss: () => cancel() },
      );
      return;
    }

    if (msg?.type === "purchase" && typeof msg.sku === "string") {
      const sku = msg.sku as Sku;
      if (!ALLOWED_SKUS.has(sku)) {
        inject(
          `window.__purchaseResult&&window.__purchaseResult(${JSON.stringify({ sku, ok: false, msg: "UNKNOWN SKU" })})`,
        );
        return;
      }
      const ok = (info?: string) =>
        inject(
          `window.__purchaseResult&&window.__purchaseResult(${JSON.stringify({ sku, ok: true, msg: info ?? "" })})`,
        );
      const fail = (info: string) =>
        inject(
          `window.__purchaseResult&&window.__purchaseResult(${JSON.stringify({ sku, ok: false, msg: info })})`,
        );

      // If the native IAP module is present and connected, trigger a real purchase.
      if (InAppPurchases && state.iapConnected) {
        // Reject any prior pending purchase for the same SKU so we don't dangle the lock.
        const prev = state.pendingPurchases.get(sku);
        if (prev) {
          clearTimeout(prev.timer);
          prev.fail("SUPERSEDED");
        }
        // CRITICAL: register pending BEFORE awaiting purchaseItemAsync — the purchase
        // listener can fire before the await resolves on fast paths.
        const timer = setTimeout(() => {
          const cur = state.pendingPurchases.get(sku);
          if (cur === pending) {
            state.pendingPurchases.delete(sku);
            fail("STORE TIMEOUT");
          }
        }, 90_000);
        const pending: PendingPurchase = { ok, fail, timer };
        state.pendingPurchases.set(sku, pending);
        try {
          await InAppPurchases.purchaseItemAsync(sku);
          // Result is delivered via the purchase listener registered in connectIap().
          return;
        } catch {
          const cur = state.pendingPurchases.get(sku);
          if (cur === pending) {
            clearTimeout(pending.timer);
            state.pendingPurchases.delete(sku);
            fail("PURCHASE FAILED");
          }
          return;
        }
      }

      // Dev/preview fallback: simulate a successful purchase via Alert dialog.
      const price = typeof msg.price === "string" ? msg.price : "";
      Alert.alert(
        "In-App Purchase (Preview)",
        `Purchase "${sku}" ${price}\n\nReal billing requires a native build with the App Store. Simulate a successful purchase now?`,
        [
          { text: "Cancel", style: "cancel", onPress: () => fail("CANCELLED") },
          {
            text: "Simulate Buy",
            onPress: async () => {
              if (sku === "remove_ads") {
                state.adsDisabled = true;
                await ssSet(SS_ADS_DISABLED, "1");
                inject(`window.__noAdsInit&&window.__noAdsInit(true)`);
              }
              ok("SIMULATED");
            },
          },
        ],
        { cancelable: false, onDismiss: () => fail("CANCELLED") },
      );
    }
  };
}

interface StoreStateInternal extends StoreState {
  // Keyed by productId so concurrent / restored purchases don't collide.
  pendingPurchases: Map<string, PendingPurchase>;
}

async function connectIap(state: StoreStateInternal, inject: (code: string) => void) {
  if (!InAppPurchases || Platform.OS === "web") return;
  try {
    await InAppPurchases.connectAsync();
    state.iapConnected = true;
    InAppPurchases.setPurchaseListener(async ({ responseCode, results, errorCode }: any) => {
      const resolvePending = (sku: string, kind: "ok" | "fail", msg?: string) => {
        const p = state.pendingPurchases.get(sku);
        if (!p) return;
        clearTimeout(p.timer);
        state.pendingPurchases.delete(sku);
        if (kind === "ok") p.ok(msg);
        else p.fail(msg ?? "");
      };
      if (responseCode === InAppPurchases!.IAPResponseCode.OK && results) {
        for (const purchase of results) {
          if (!purchase.acknowledged) {
            try {
              await InAppPurchases!.finishTransactionAsync(purchase, /* consumeIfApplicable */ purchase.productId !== "remove_ads");
            } catch {}
          }
          if (purchase.productId === "remove_ads") {
            state.adsDisabled = true;
            await ssSet(SS_ADS_DISABLED, "1");
            inject(`window.__noAdsInit&&window.__noAdsInit(true)`);
          }
          resolvePending(purchase.productId, "ok");
        }
      } else if (responseCode === InAppPurchases!.IAPResponseCode.USER_CANCELED) {
        // No productId in the cancel envelope — fail every pending purchase as cancelled.
        for (const sku of Array.from(state.pendingPurchases.keys())) resolvePending(sku, "fail", "CANCELLED");
      } else {
        for (const sku of Array.from(state.pendingPurchases.keys()))
          resolvePending(sku, "fail", `STORE ERROR ${errorCode ?? responseCode}`);
      }
    });

    // Match IDs against expo-in-app-purchases catalog.
    const { results } = await InAppPurchases.getProductsAsync([...SKUS]);
    if (results) {
      for (const p of results) {
        if (ALLOWED_SKUS.has(p.productId)) {
          state.prices[p.productId as Sku] = p.price ?? "";
        }
      }
      inject(`window.__priceUpdate&&window.__priceUpdate(${JSON.stringify(state.prices)})`);
    }
  } catch {
    state.iapConnected = false;
  }
}

function WebGame() {
  if (Platform.OS === "web") {
    const iframeRef = useRef<HTMLIFrameElement>(null);
    const blob = new Blob([buildHtml()], { type: "text/html" });
    const blobUrl = URL.createObjectURL(blob);
    return (
      <View style={styles.container}>
        {/* @ts-ignore web-only iframe */}
        <iframe
          ref={iframeRef}
          src={blobUrl}
          style={{
            flex: 1,
            width: "100%",
            height: "100%",
            border: "none",
            backgroundColor: "#020208",
          }}
          allow="autoplay"
          sandbox="allow-scripts allow-same-origin"
        />
      </View>
    );
  }

  const wvRef = useRef<WebView>(null);
  const stateRef = useRef<StoreStateInternal>({
    adsDisabled: false,
    adHistory: [],
    prices: {},
    iapConnected: false,
    pendingPurchases: new Map(),
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const inject = (code: string) => injectJs(wvRef, code);
      const [adsDisabledRaw, adHistoryRaw] = await Promise.all([
        ssGet(SS_ADS_DISABLED),
        ssGet(SS_AD_HISTORY),
      ]);
      if (cancelled) return;
      stateRef.current.adsDisabled = adsDisabledRaw === "1";
      try {
        const parsed = adHistoryRaw ? (JSON.parse(adHistoryRaw) as number[]) : [];
        const cutoff = Date.now() - AD_WINDOW_MS;
        stateRef.current.adHistory = parsed.filter((t) => typeof t === "number" && t > cutoff);
      } catch {
        stateRef.current.adHistory = [];
      }
      // Push initial state once the WebView has booted.
      const pushInitial = () => {
        if (stateRef.current.adsDisabled) inject(`window.__noAdsInit&&window.__noAdsInit(true)`);
      };
      setTimeout(pushInitial, 600);
      // Initialize AdMob once. Safe to call repeatedly; resolves immediately on subsequent calls.
      if (GoogleAds && Platform.OS !== "web") {
        try {
          await GoogleAds.default().initialize();
        } catch {
          /* SDK init failed — rewarded flow will still try and may fall back. */
        }
      }
      await connectIap(stateRef.current, inject);
    })();
    return () => {
      cancelled = true;
      if (InAppPurchases && stateRef.current.iapConnected) {
        InAppPurchases.disconnectAsync().catch(() => {});
      }
    };
  }, []);

  return (
    <View style={styles.container}>
      <WebView
        ref={wvRef}
        source={{ html: buildHtml() }}
        style={styles.webview}
        scrollEnabled={false}
        bounces={false}
        javaScriptEnabled
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        originWhitelist={["*"]}
        overScrollMode="never"
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
        automaticallyAdjustContentInsets={false}
        onMessage={(e: WebViewMessageEvent) => {
          try {
            const msg = JSON.parse(e.nativeEvent.data);
            const handler = makeMessageHandler(stateRef.current, (code) => injectJs(wvRef, code));
            handler(msg);
          } catch {}
        }}
      />
    </View>
  );
}

export default function GameScreen() {
  return (
    <SafeAreaProvider>
      <StatusBar hidden />
      <SafeAreaView style={styles.container} edges={["top", "bottom", "left", "right"]}>
        <WebGame />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#020208" },
  webview: { flex: 1, backgroundColor: "#020208" },
});
