import { StatusBar } from "expo-status-bar";
import { useRef } from "react";
import { Platform, StyleSheet, Vibration, View } from "react-native";
import WebView, { type WebViewMessageEvent } from "react-native-webview";

import { GAME_HTML } from "@/constants/gameHtml";

function WebGame() {
  if (Platform.OS === "web") {
    const iframeRef = useRef<HTMLIFrameElement>(null);
    const blob = new Blob([GAME_HTML], { type: "text/html" });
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
        source={{ html: GAME_HTML }}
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
