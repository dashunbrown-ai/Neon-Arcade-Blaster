// Native-only module shims. Metro picks this file on iOS/Android and the
// `.web.ts` sibling on web, so the web bundle never imports native packages
// that pull in `react-native/Libraries/...` internals.

let SecureStore: typeof import("expo-secure-store") | null = null;
let InAppPurchases: typeof import("expo-in-app-purchases") | null = null;
let GoogleAds: typeof import("react-native-google-mobile-ads") | null = null;

try {
  SecureStore = require("expo-secure-store");
} catch {}
try {
  InAppPurchases = require("expo-in-app-purchases");
} catch {}
try {
  GoogleAds = require("react-native-google-mobile-ads");
} catch {}

export { SecureStore, InAppPurchases, GoogleAds };
