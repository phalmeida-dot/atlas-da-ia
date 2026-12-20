import type { AICatalogItem } from "@/data/catalog";
import { aiFacts } from "@/data/facts";

/** Separador do endereço de comparação: /comparar/chatgpt-vs-claude. */
export const PAIR_SEPARATOR = "-vs-";

/**
 * Ferramentas parecidas: mesma categoria pesa mais; depois, focos e etiquetas em comum.
 * Empates favorecem fichas com dados práticos conferidos e, por fim, a ordem do catálogo.
 */
export function relatedTools(
  item: AICatalogItem,
  all: AICatalogItem[],
  limit = 4,
): AICatalogItem[] {
  const focus = new Set(item.focus);
  const tags = new Set(item.tags);
  return all
    .filter((other) => other.id !== item.id)
    .map((other, index) => {
      let score = other.category === item.category ? 4 : 0;
      for (const f of other.focus) if (focus.has(f)) score += 1;
      for (const t of other.tags) if (tags.has(t)) score += 1;
      return { other, score, verified: aiFacts[other.id] ? 1 : 0, index };
    })
    .filter((entry) => entry.score >= 3)
    .sort((a, b) => b.score - a.score || b.verified - a.verified || a.index - b.index)
    .slice(0, limit)
    .map((entry) => entry.other);
}

/** Endereço canônico do par: IDs em ordem alfabética, para não haver duas páginas iguais. */
export function pairSlug(a: string, b: string): string {
  return [a, b].sort().join(PAIR_SEPARATOR);
}

export function parsePair(slug: string): [string, string] | null {
  const parts = slug.split(PAIR_SEPARATOR);
  if (parts.length !== 2 || !parts[0] || !parts[1] || parts[0] === parts[1]) return null;
  return [parts[0], parts[1]];
}

/**
 * Pares publicados no sitemap: só entre fichas com dados conferidos e da mesma categoria,
 * que é onde a comparação tem informação verificável para mostrar.
 */
export function featuredPairs(all: AICatalogItem[]): string[] {
  const verified = all.filter((c) => aiFacts[c.id]);
  const pairs = new Set<string>();
  for (const a of verified) {
    for (const b of verified) {
      if (a.id < b.id && a.category === b.category) pairs.add(pairSlug(a.id, b.id));
    }
  }
  return [...pairs].sort();
}
