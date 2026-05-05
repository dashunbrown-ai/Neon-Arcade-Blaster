import { StatusBar } from "expo-status-bar";
import * as WebBrowser from "expo-web-browser";
import { useRef } from "react";
import { Alert, Platform, StyleSheet, Vibration, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import WebView, { type WebViewMessageEvent } from "react-native-webview";

import { GAME_HTML } from "@/constants/gameHtml";

function getWsUrl(): string {
  // Prefer the Replit dev domain (where /api routes to the api-server). On the
  // mobile web preview, window.location.host points at the expo dev domain
  // which does NOT proxy /api, so EXPO_PUBLIC_DOMAIN must take priority.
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
  return GAME_HTML.replace("__WS_URL__", getWsUrl()).replace(
    "__API_URL__",
    getApiBase(),
  );
}

function injectJs(ref: React.RefObject<WebView | null>, code: string) {
  try {
    ref.current?.injectJavaScript(code + "; true;");
  } catch {
    /* noop */
  }
}

function handleWebMessage(
  msg: { type?: string; [k: string]: unknown },
  inject: (code: string) => void,
) {
  if (msg?.type === "vibrate") {
    const v = msg.ms as number | number[] | undefined;
    if (typeof v === "number") Vibration.vibrate(v);
    else if (Array.isArray(v)) Vibration.vibrate(v);
  } else if (msg?.type === "openUrl" && typeof msg.url === "string") {
    WebBrowser.openBrowserAsync(msg.url).catch(() => {});
  } else if (msg?.type === "restorePurchases") {
    Alert.alert(
      "Restore Purchases",
      "No purchases to restore yet. In-app purchases will be enabled in a future update.",
    );
  } else if (msg?.type === "watchAd") {
    // TODO: replace with react-native-google-mobile-ads RewardedAd flow.
    // For now, simulate a successful rewarded video so the credit grant flow is testable.
    const adOk = JSON.stringify({ ok: true });
    const adCancel = JSON.stringify({ ok: false, msg: "AD CANCELLED" });
    Alert.alert(
      "Watch Ad",
      "Rewarded video ads will be enabled in a future update.\n\nGrant 25 test credits now?",
      [
        { text: "Cancel", style: "cancel", onPress: () => inject(`window.__adResult&&window.__adResult(${adCancel})`) },
        { text: "Grant", onPress: () => inject(`window.__adResult&&window.__adResult(${adOk})`) },
      ],
      { cancelable: false, onDismiss: () => inject(`window.__adResult&&window.__adResult(${adCancel})`) },
    );
  } else if (msg?.type === "purchase" && typeof msg.sku === "string") {
    // TODO: replace with RevenueCat / expo-iap purchase flow.
    // Allowlist SKUs to prevent the WebView from invoking arbitrary purchase callbacks.
    const ALLOWED_SKUS = new Set(["credits_100", "credits_600", "remove_ads"]);
    const sku = msg.sku;
    const price = typeof msg.price === "string" ? msg.price : "";
    if (!ALLOWED_SKUS.has(sku)) {
      inject(
        `window.__purchaseResult&&window.__purchaseResult(${JSON.stringify({ sku, ok: false, msg: "UNKNOWN SKU" })})`,
      );
      return;
    }
    const okPayload = JSON.stringify({ sku, ok: true });
    const cancelPayload = JSON.stringify({ sku, ok: false, msg: "CANCELLED" });
    Alert.alert(
      "In-App Purchase",
      `Purchase "${sku}" ${price}\n\nReal billing will be enabled in a future update. Simulate a successful purchase now?`,
      [
        { text: "Cancel", style: "cancel", onPress: () => inject(`window.__purchaseResult&&window.__purchaseResult(${cancelPayload})`) },
        { text: "Simulate Buy", onPress: () => inject(`window.__purchaseResult&&window.__purchaseResult(${okPayload})`) },
      ],
      { cancelable: false, onDismiss: () => inject(`window.__purchaseResult&&window.__purchaseResult(${cancelPayload})`) },
    );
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
            handleWebMessage(msg, (code) => injectJs(wvRef, code));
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
  container: {
    flex: 1,
    backgroundColor: "#020208",
  },
  webview: {
    flex: 1,
    backgroundColor: "#020208",
  },
});
