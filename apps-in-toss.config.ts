import { defineConfig } from "@apps-in-toss/web-framework/config";

export default defineConfig({
  // 앱인토스 콘솔에 등록한 고유 appName 과 동일하게 맞춰 주세요.
  appName: "shap-blue",
  webBundleDir: "dist",
  navigationBar: {
    withBackButton: true,
    withHomeButton: false,
    withTitle: true,
    theme: "light",
  },
  webView: {
    bounces: true,
    pullToRefreshEnabled: false,
    overScrollMode: "never",
    allowsInlineMediaPlayback: false,
    mediaPlaybackRequiresUserAction: true,
    allowsBackForwardNavigationGestures: true,
  },
  permissions: [
    { name: "clipboard", access: "write" },
  ],
});
