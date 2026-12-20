import { expect, test } from "bun:test";
import { catalog } from "../src/data/catalog";
import { aiFacts } from "../src/data/facts";
import { benchmarks, pricing } from "../src/data/benchmarks";
import {
  daysSince,
  factPriceLabel,
  factsState,
  formatFactDate,
  FACTS_FRESH_DAYS,
} from "../src/lib/facts";

const ids = new Set(catalog.map((c) => c.id));
const today = new Date();

// Todo dado prático precisa apontar para uma ficha real, ter data válida e fonte oficial.
test("dados práticos: ficha existente, data válida e não futura", () => {
  for (const [id, facts] of Object.entries(aiFacts)) {
    expect(ids.has(id), `ficha inexistente: ${id}`).toBe(true);
    expect(facts.verifiedAt, id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(Number.isNaN(Date.parse(facts.verifiedAt)), id).toBe(false);
    expect(daysSince(facts.verifiedAt, today), `data no futuro: ${id}`).toBeGreaterThanOrEqual(0);
  }
});

test("dados práticos: pelo menos uma fonte https e algum dado conferido", () => {
  for (const [id, facts] of Object.entries(aiFacts)) {
    expect(facts.sources.length, `sem fonte: ${id}`).toBeGreaterThan(0);
    for (const source of facts.sources) {
      expect(source.url, id).toMatch(/^https:\/\//);
      expect(source.label.trim().length, id).toBeGreaterThan(3);
    }
    const informed = [facts.freePlan, facts.price, facts.portuguese, facts.minAge].filter(
      (v) => v !== undefined,
    );
    expect(informed.length, `registro vazio: ${id}`).toBeGreaterThan(0);
  }
});

test("dados práticos: preço traz moeda e período; idade é plausível", () => {
  for (const [id, facts] of Object.entries(aiFacts)) {
    if (facts.price) expect(facts.price, id).toMatch(/^(R\$|US\$|€) ?\d[\d.,]*\/(mês|ano)/);
    if (facts.priceNote) expect(facts.price, `nota de preço sem preço: ${id}`).toBeDefined();
    if (facts.minAge !== undefined) {
      expect(facts.minAge, id).toBeGreaterThanOrEqual(13);
      expect(facts.minAge, id).toBeLessThanOrEqual(21);
    }
    if (facts.minAgeNote) expect(facts.minAge, `nota de idade sem idade: ${id}`).toBeDefined();
  }
});

test("validade: conferido, vencido depois do prazo e não conferido", () => {
  const facts = {
    verifiedAt: "2026-01-10",
    sources: [{ label: "Fonte", url: "https://example.com" }],
  };
  expect(factsState(facts, new Date("2026-01-20T12:00:00Z"))).toBe("conferido");
  expect(daysSince("2026-01-10", new Date("2026-01-20T23:59:00Z"))).toBe(10);
  expect(factsState(facts, new Date(Date.UTC(2026, 0, 10 + FACTS_FRESH_DAYS + 1)))).toBe("vencido");
  expect(factsState(undefined)).toBe("nao_conferido");
  expect(formatFactDate("2026-11-03")).toBe("03/11/2026");
});

test("rótulo de custo só usa o que foi conferido", () => {
  expect(factPriceLabel(undefined)).toBeNull();
  expect(factPriceLabel({ verifiedAt: "2026-01-01", sources: [], minAge: 13 })).toBeNull();
  expect(factPriceLabel({ verifiedAt: "2026-01-01", sources: [], freePlan: true })).toBe(
    "Tem plano gratuito",
  );
  expect(
    factPriceLabel({ verifiedAt: "2026-01-01", sources: [], price: "US$ 10/mês (Basic)" }),
  ).toBe("A partir de US$ 10/mês (Basic)");
});

test("benchmarks e preços por token não trazem modelo não confirmado", () => {
  for (const row of [...benchmarks, ...pricing])
    expect(row.model).not.toMatch(/não confirmad|unconfirmed|\?/i);
});

test("preços por token: toda empresa tem fonte oficial e os valores são coerentes", async () => {
  const { pricingSources, PRICING_VERIFIED_AT } = await import("../src/data/benchmarks");
  expect(PRICING_VERIFIED_AT).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  const companies = new Set(pricingSources.map((s) => s.company));
  for (const source of pricingSources) expect(source.url).toMatch(/^https:\/\//);
  for (const row of pricing) {
    expect(companies.has(row.company), `sem fonte: ${row.company}`).toBe(true);
    expect(row.inputPer1M).toBeGreaterThan(0);
    expect(row.outputPer1M).toBeGreaterThanOrEqual(row.inputPer1M);
  }
  expect(new Set(pricing.map((r) => r.model)).size).toBe(pricing.length);
});

test("escopo 'não se aplica': fichas existentes, sem dado conferido, e conferido sempre vence", async () => {
  const { factsScope, FACTS_SCOPE_TEXT } = await import("../src/data/facts");
  const { factsScopeFor } = await import("../src/lib/facts");
  for (const [id, scope] of Object.entries(factsScope)) {
    expect(ids.has(id), `ficha inexistente: ${id}`).toBe(true);
    expect(aiFacts[id], `tem dado conferido e escopo ao mesmo tempo: ${id}`).toBeUndefined();
    expect(FACTS_SCOPE_TEXT[scope].length).toBeGreaterThan(20);
  }
  expect(factsScopeFor({ id: "chatgpt" })).toBeNull();
  expect(factsScopeFor({ id: "alphafold" })).toBe("pesquisa");
  expect(factsScopeFor({ id: "ferramenta-qualquer", openSource: true })).toBe("aberto");
  expect(factsScopeFor({ id: "ferramenta-qualquer" })).toBeNull();
});

test("filtros conferidos: sem conferência (ou vencida) a ficha nunca passa", async () => {
  const { matchesVerifiedFilter } = await import("../src/lib/facts");
  const now = new Date("2026-11-20T12:00:00Z");
  const base = { verifiedAt: "2026-11-11", sources: [{ label: "Fonte", url: "https://example.com" }] };
  expect(matchesVerifiedFilter(undefined, "any", now)).toBe(true);
  for (const f of ["conferido", "gratuito", "portugues", "13anos"] as const) expect(matchesVerifiedFilter(undefined, f, now)).toBe(false);
  expect(matchesVerifiedFilter(base, "conferido", now)).toBe(true);
  expect(matchesVerifiedFilter(base, "gratuito", now)).toBe(false);
  expect(matchesVerifiedFilter({ ...base, freePlan: true }, "gratuito", now)).toBe(true);
  expect(matchesVerifiedFilter({ ...base, portuguese: true }, "portugues", now)).toBe(true);
  expect(matchesVerifiedFilter({ ...base, minAge: 13 }, "13anos", now)).toBe(true);
  expect(matchesVerifiedFilter({ ...base, minAge: 18 }, "13anos", now)).toBe(false);
  expect(matchesVerifiedFilter({ ...base, minAge: 13 }, "13anos", new Date("2028-01-01T00:00:00Z"))).toBe(false);
});
