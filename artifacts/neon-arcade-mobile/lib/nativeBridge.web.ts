// Web shim: native modules are not available in the browser bundle.
export const SecureStore: typeof import("expo-secure-store") | null = null;
export const InAppPurchases: typeof import("expo-in-app-purchases") | null = null;
export const GoogleAds: typeof import("react-native-google-mobile-ads") | null = null;
