import { useEffect, useRef, type ReactNode } from "react";
import { useI18n } from "@/lib/i18n/context";
import { DEFAULT_LANG } from "@/lib/i18n/languages";
import { resolveTranslationSource, type TranslationBaseline } from "@/lib/i18n/dom-text";

/**
 * Wraps a subtree and automatically translates every text node inside it
 * using the i18n context. Originals are preserved so switching languages
 * (including back to the default) restores correctly.
 *
 * Skips: <script>, <style>, <code>, <pre>, elements with `data-no-translate`,
 * and inputs/textareas. Numbers-only / whitespace-only nodes are ignored.
 */
export function AutoTranslate({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { t, lang, version } = useI18n();
  // Map node -> original text
  const originalsRef = useRef<WeakMap<Text, TranslationBaseline>>(new WeakMap());
  const attributesRef = useRef<WeakMap<HTMLElement, Map<string, TranslationBaseline>>>(new WeakMap());

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const SKIP_TAGS = new Set([
      "SCRIPT",
      "STYLE",
      "CODE",
      "PRE",
      "INPUT",
      "TEXTAREA",
      "NOSCRIPT",
      "SVG",
    ]);

    const shouldSkip = (node: Node): boolean => {
      let el: Node | null = node.parentNode;
      while (el && el !== root) {
        if (el.nodeType === 1) {
          const e = el as HTMLElement;
          if (SKIP_TAGS.has(e.tagName)) return true;
          if (e.hasAttribute("data-no-translate")) return true;
          if (e.getAttribute("contenteditable") === "true") return true;
        }
        el = el.parentNode;
      }
      return false;
    };

    const isTranslatable = (text: string): boolean => {
      const trimmed = text.trim();
      if (trimmed.length < 2) return false;
      // skip pure numbers / punctuation / single symbols
      if (!/[\p{L}]{2,}/u.test(trimmed)) return false;
      return true;
    };

    const translateNode = (node: Text) => {
      if (shouldSkip(node)) return;
      const original = resolveTranslationSource(node.nodeValue ?? "", originalsRef.current.get(node));
      if (!isTranslatable(original)) return;
      const match = original.match(/^(\s*)([\s\S]*?)(\s*)$/);
      const lead = match?.[1] ?? "";
      const core = match?.[2] ?? original;
      const trail = match?.[3] ?? "";
      const translated = lang === DEFAULT_LANG ? core : t(core);
      const next = lead + translated + trail;
      originalsRef.current.set(node, { source: original, rendered: next });
      if (node.nodeValue !== next) node.nodeValue = next;
    };

    const walkAll = () => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let n = walker.nextNode();
      while (n) {
        translateNode(n as Text);
        n = walker.nextNode();
      }
      // Also translate common attributes
      const attrEls = root.querySelectorAll<HTMLElement>(
        "[title], [aria-label], [placeholder], [alt]",
      );
      attrEls.forEach((el) => {
        if (el.closest("[data-no-translate]")) return;
        for (const attr of ["title", "aria-label", "placeholder", "alt"] as const) {
          const cur = el.getAttribute(attr);
          if (!cur) continue;
          const baselines = attributesRef.current.get(el) ?? new Map<string, TranslationBaseline>();
          const orig = resolveTranslationSource(cur, baselines.get(attr));
          if (!isTranslatable(orig)) continue;
          const translated = lang === DEFAULT_LANG ? orig : t(orig);
          baselines.set(attr, { source: orig, rendered: translated });
          attributesRef.current.set(el, baselines);
          if (el.getAttribute(attr) !== translated) el.setAttribute(attr, translated);
        }
      });
    };

    walkAll();

    const observer = new MutationObserver((mutations) => {
      let needsWalk = false;
      for (const m of mutations) {
        if (m.type === "childList" && m.addedNodes.length > 0) {
          needsWalk = true;
          break;
        }
        if (m.type === "characterData") {
          // Text changed externally — refresh original mapping for this node
          const node = m.target as Text;
          // If the change came from us (matches translated value), skip
          const orig = originalsRef.current.get(node);
          if (!orig || node.nodeValue !== orig.rendered) {
            needsWalk = true;
          }
        }
        if (m.type === "attributes") needsWalk = true;
      }
      if (needsWalk) walkAll();
    });

    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["title", "aria-label", "placeholder", "alt"],
    });

    return () => observer.disconnect();
  }, [t, lang, version]);

  return (
    <div ref={ref} className="contents">
      {children}
    </div>
  );
}