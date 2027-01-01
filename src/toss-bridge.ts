import {
  Clipboard,
  Device,
  Environment,
  SetClipboardTextPermissionError,
  Share,
  closeView,
  graniteEvent,
} from "@apps-in-toss/web-framework";

const APP_NAME = "shap-blue";
const OG_IMAGE_URL = "https://gubin0425k-a11y.github.io/couponkok/og-image.png?v=20270101";

function detectTossEnvironment(): boolean {
  try {
    const host = window.location.hostname || "";
    if (host.endsWith(".tossmini.com")) return true;
    const rn = (window as unknown as { ReactNativeWebView?: unknown }).ReactNativeWebView;
    if (rn) return true;
    const env = Environment.environment;
    return env === "toss" || env === "sandbox";
  } catch {
    return false;
  }
}

const isToss = detectTossEnvironment();
if (isToss) {
  document.documentElement.dataset.ait = "1";
}

function normalizeSharePath(hashPath: string): string {
  const clean = (hashPath || "").replace(/^#/, "");
  if (!clean || clean === "/") return `intoss://${APP_NAME}`;
  // 쿼리 파라미터가 있는 해시 경로는 route 파라미터로 안전하게 전달
  const encoded = encodeURIComponent(clean);
  return `intoss://${APP_NAME}?route=${encoded}`;
}

let backUnsubscribe: (() => void) | null = null;

async function copyText(text: string): Promise<boolean> {
  if (!isToss) return false;
  try {
    const status = await Clipboard.setText.getPermission();
    if (status !== "allowed") {
      const dialogResult = await Clipboard.setText.openPermissionDialog();
      if (dialogResult !== "allowed") return false;
    }
    await Clipboard.setText(text);
    return true;
  } catch (err) {
    const code = (err as { code?: string })?.code;
    if (err instanceof SetClipboardTextPermissionError || code === "PERMISSION_DENIED") {
      return false;
    }
    return false;
  }
}

async function openExternalUrl(url: string): Promise<boolean> {
  if (!isToss) return false;
  if (!url || !url.startsWith("https://")) return false;
  try {
    await Device.openURL(url);
    return true;
  } catch {
    return false;
  }
}

async function shareRoute(hashPath: string, title?: string): Promise<boolean> {
  if (!isToss) return false;
  try {
    const deepLink = normalizeSharePath(hashPath);
    const tossLink = await Share.createLink({
      path: deepLink,
      ogImageUrl: OG_IMAGE_URL,
    });
    const message = title ? `${title}\n${tossLink}` : tossLink;
    await Share.sendMessage({ message });
    return true;
  } catch {
    return false;
  }
}

function bindBackHandler(onBack: () => boolean): void {
  if (!isToss) return;
  if (backUnsubscribe) {
    try {
      backUnsubscribe();
    } catch {
      // ignore cleanup error
    }
    backUnsubscribe = null;
  }
  try {
    backUnsubscribe = graniteEvent.addEventListener("backEvent", {
      onEvent: () => {
        const handled = onBack();
        if (!handled) {
          closeView().catch(() => {});
        }
      },
    });
  } catch {
    // non-Toss runtime fallback
  }
}

declare global {
  interface Window {
    ShapBlueToss?: {
      isToss: boolean;
      appName: string;
      copyText: (text: string) => Promise<boolean>;
      openExternalUrl: (url: string) => Promise<boolean>;
      shareRoute: (hashPath: string, title?: string) => Promise<boolean>;
      bindBackHandler: (onBack: () => boolean) => void;
    };
  }
}

window.ShapBlueToss = {
  isToss,
  appName: APP_NAME,
  copyText,
  openExternalUrl,
  shareRoute,
  bindBackHandler,
};
