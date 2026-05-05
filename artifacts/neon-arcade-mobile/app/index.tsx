import { StatusBar } from "expo-status-bar";
import { useRef } from "react";
import { Platform, StyleSheet, Vibration, View } from "react-native";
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

  return (
    <View style={styles.container}>
      <WebView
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
            if (msg?.type === "vibrate") {
              const v = msg.ms;
              if (typeof v === "number") Vibration.vibrate(v);
              else if (Array.isArray(v)) Vibration.vibrate(v);
            }
          } catch {}
        }}
      />
    </View>
  );
}

export default function GameScreen() {
  return (
    <>
      <StatusBar hidden />
      <WebGame />
    </>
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
