import { aiFacts, factsScope, type AIFacts, type FactsScope } from "@/data/facts";

/** Depois deste prazo, o dado conferido passa a aparecer como possivelmente desatualizado. */
export const FACTS_FRESH_DAYS = 180;

export type FactsState = "conferido" | "vencido" | "nao_conferido";

export function factsFor(id: string): AIFacts | undefined {
  return aiFacts[id];
}

/**
 * Motivo pelo qual os dados práticos não se aplicam à ficha, ou null quando se aplicam.
 * Dado conferido sempre vence: se a ficha tem registro em aiFacts, o escopo é ignorado.
 */
export function factsScopeFor(item: { id: string; openSource?: boolean }): FactsScope | null {
  if (aiFacts[item.id]) return null;
  return factsScope[item.id] ?? (item.openSource ? "aberto" : null);
}

/** Dias corridos desde a conferência (data AAAA-MM-DD, sem fuso). */
export function daysSince(isoDate: string, now: Date = new Date()): number {
  const [y, m, d] = isoDate.split("-").map(Number);
  const then = Date.UTC(y, m - 1, d);
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return Math.floor((today - then) / 86_400_000);
}

export function factsState(facts: AIFacts | undefined, now: Date = new Date()): FactsState {
  if (!facts) return "nao_conferido";
  return daysSince(facts.verifiedAt, now) > FACTS_FRESH_DAYS ? "vencido" : "conferido";
}

/** "2026-11-11" → "11/11/2026", sem depender do fuso do visitante. */
export function formatFactDate(isoDate: string): string {
  const [y, m, d] = isoDate.split("-");
  return `${d}/${m}/${y}`;
}

/** Texto curto do custo: usa o preço conferido quando existe. */
export function factPriceLabel(facts: AIFacts | undefined): string | null {
  if (!facts) return null;
  if (facts.price)
    return facts.freePlan
      ? `Tem plano gratuito; pago a partir de ${facts.price}`
      : `A partir de ${facts.price}`;
  if (facts.freePlan) return "Tem plano gratuito";
  return null;
}

/** Filtros do catálogo baseados só em dados conferidos na fonte oficial. */
export type VerifiedFilter = "any" | "conferido" | "gratuito" | "portugues" | "13anos";

/**
 * Sem conferência, a ficha nunca passa nos filtros conferidos: melhor esconder uma ferramenta
 * que talvez sirva do que afirmar, sem fonte, que ela é gratuita ou liberada para 13 anos.
 */
export function matchesVerifiedFilter(
  facts: AIFacts | undefined,
  filter: VerifiedFilter,
  now: Date = new Date(),
): boolean {
  if (filter === "any") return true;
  if (!facts || factsState(facts, now) !== "conferido") return false;
  if (filter === "gratuito") return facts.freePlan === true;
  if (filter === "portugues") return facts.portuguese === true;
  if (filter === "13anos") return facts.minAge !== undefined && facts.minAge <= 13;
  return true;
}
