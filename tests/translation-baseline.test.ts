import { expect, test } from "bun:test";
import { resolveTranslationSource } from "../src/lib/i18n/dom-text";

test("changing languages retains Portuguese as the translation source", () => {
  expect(resolveTranslationSource("Installation", { source: "Instalação", rendered: "Installation" })).toBe("Instalação");
});
test("dynamic content replaces the source instead of restoring stale text", () => {
  expect(resolveTranslationSource("Copiado", { source: "Copiar", rendered: "Copy" })).toBe("Copiado");
});