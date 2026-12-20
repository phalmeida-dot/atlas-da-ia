import { expect, test } from "bun:test";
import { catalog } from "../src/data/catalog";
import {
  featuredPairs,
  pairSlug,
  parsePair,
  relatedTools,
  PAIR_SEPARATOR,
} from "../src/lib/related";
import { breadcrumbJsonLd, toolJsonLd } from "../src/lib/structured-data";
import { aiFacts } from "../src/data/facts";

const byId = (id: string) => catalog.find((c) => c.id === id)!;

test("nenhum ID do catálogo contém o separador de comparação", () => {
  for (const item of catalog) expect(item.id.includes(PAIR_SEPARATOR), item.id).toBe(false);
});

test("par: endereço canônico em ordem alfabética e leitura de volta", () => {
  expect(pairSlug("claude", "chatgpt")).toBe("chatgpt-vs-claude");
  expect(parsePair("chatgpt-vs-claude")).toEqual(["chatgpt", "claude"]);
  expect(parsePair("chatgpt")).toBeNull();
  expect(parsePair("chatgpt-vs-chatgpt")).toBeNull();
  expect(parsePair("a-vs-b-vs-c")).toBeNull();
});

test("parecidas: nunca a própria ficha, sem repetição, e do mesmo assunto", () => {
  for (const item of catalog) {
    const related = relatedTools(item, catalog);
    expect(related.length).toBeLessThanOrEqual(4);
    expect(
      related.some((r) => r.id === item.id),
      item.id,
    ).toBe(false);
    expect(new Set(related.map((r) => r.id)).size).toBe(related.length);
  }
  const chat = relatedTools(byId("chatgpt"), catalog).map((r) => r.id);
  expect(chat.length).toBeGreaterThan(0);
  expect(chat.includes("claude") || chat.includes("gemini")).toBe(true);
});

test("comparações do sitemap: só pares existentes, conferidos e da mesma categoria", () => {
  const pairs = featuredPairs(catalog);
  expect(pairs.length).toBeGreaterThan(0);
  expect(new Set(pairs).size).toBe(pairs.length);
  for (const pair of pairs) {
    const ids = parsePair(pair)!;
    expect(ids[0] < ids[1], pair).toBe(true);
    for (const id of ids) expect(aiFacts[id], id).toBeDefined();
    expect(byId(ids[0]).category).toBe(byId(ids[1]).category);
  }
});

test("dados estruturados: só afirmam gratuidade quando conferida", () => {
  const withFree = toolJsonLd(byId("chatgpt"), aiFacts.chatgpt) as Record<string, unknown>;
  expect(withFree["@type"]).toBe("SoftwareApplication");
  expect(withFree.isAccessibleForFree).toBe(true);
  expect(withFree.dateModified).toBe(aiFacts.chatgpt.verifiedAt);
  expect(withFree.url).toBe("https://atlasdaia.com/ia/chatgpt");
  const unchecked = toolJsonLd(byId("chatgpt"), undefined) as Record<string, unknown>;
  expect("isAccessibleForFree" in unchecked).toBe(false);
  expect("dateModified" in unchecked).toBe(false);
  const crumbs = breadcrumbJsonLd([{ name: "Catálogo", path: "/catalogo" }]);
  expect(crumbs.itemListElement[0]).toEqual({
    "@type": "ListItem",
    position: 1,
    name: "Catálogo",
    item: "https://atlasdaia.com/catalogo",
  });
});
