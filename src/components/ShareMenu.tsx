import { useState } from "react";
import { Share2, Check, Copy } from "lucide-react";
import { APP_WEB_URL } from "@/lib/site-info";

interface ShareMenuProps {
  title?: string;
  text?: string;
  url?: string;
  className?: string;
}

function getCanonicalShareUrl(explicitUrl?: string): string {
  if (explicitUrl) return explicitUrl;
  if (typeof window === "undefined") return APP_WEB_URL;
  const host = window.location.hostname;
  if (host === "localhost" || host === "127.0.0.1" || window.location.protocol === "capacitor:") {
    const cleanPath = window.location.pathname.replace(/^\/atlas-da-ia/, "");
    return `${APP_WEB_URL}${cleanPath}${window.location.search}`;
  }
  return window.location.href;
}

export function ShareMenu({ title = "Atlas da IA", text = "Confira no Atlas da IA", url, className }: ShareMenuProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = getCanonicalShareUrl(url);
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text, url: shareUrl });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label="Compartilhar"
      title="Compartilhar link"
      className={
        className ||
        "inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-card/60 px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
      }
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Share2 className="h-3.5 w-3.5" />}
      <span className="hidden sm:inline">{copied ? "Copiado" : "Compartilhar"}</span>
      {copied && <Copy className="sr-only" />}
    </button>
  );
}

export default ShareMenu;
