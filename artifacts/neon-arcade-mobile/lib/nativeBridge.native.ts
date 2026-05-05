// Native-only module shims. Metro picks this file on iOS/Android and the
// `.web.ts` sibling on web, so the web bundle never imports native packages
// that pull in `react-native/Libraries/...` internals.

import Constants, { ExecutionEnvironment } from "expo-constants";

// Expo Go bundles a fixed set of native modules. Third-party native modules
// like `react-native-google-mobile-ads` and `expo-in-app-purchases` are NOT
// in that set: requiring them does not throw, but their module-init side
// effects (touching missing TurboModules / NativeModules) corrupt the
// native↔JS bridge and silently kill all touch events. So in Expo Go we
// MUST skip these requires entirely. They are still loaded in custom dev
// builds and production (App Store) builds where the native code is linked.
const isExpoGo =
  Constants.executionEnvironment === ExecutionEnvironment.StoreClient;

let SecureStore: typeof import("expo-secure-store") | null = null;
let InAppPurchases: typeof import("expo-in-app-purchases") | null = null;
let GoogleAds: typeof import("react-native-google-mobile-ads") | null = null;

try {
  SecureStore = require("expo-secure-store");
} catch {}

if (!isExpoGo) {
  try {
    InAppPurchases = require("expo-in-app-purchases");
  } catch {}
  try {
    GoogleAds = require("react-native-google-mobile-ads");
  } catch {}
}

export { SecureStore, InAppPurchases, GoogleAds };
