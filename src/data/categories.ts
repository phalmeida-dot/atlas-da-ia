/**
 * Categorias canônicas do catálogo (DATA-02).
 *
 * Vários rótulos diziam a mesma coisa ("Programação" × "Desenvolvimento e
 * código", "Automação/agentes" × "Agentes e automação") e fragmentavam os
 * filtros. Aqui cada apelido aponta para um nome canônico. O rótulo antigo
 * não se perde: fica em `categoryOriginal` e continua valendo na busca e no
 * filtro do conector MCP.
 */
export const CATEGORY_ALIASES: Record<string, string> = {
  "Programação": "Desenvolvimento e código",
  "Programação / pesquisa": "Desenvolvimento e código",
  "IA para design/código": "Desenvolvimento e código",
  "Automação/agentes": "Agentes e automação",
  "Automação e agentes": "Agentes e automação",
  "Geração e edição de imagem": "Geração de imagem",
  "Áudio e voz": "Geração de áudio",
  "Áudio e produção": "Geração de áudio",
  "Produtividade corporativa": "Produtividade",
  "Pesquisa e estudo": "Busca e pesquisa",
  "IA científica": "Pesquisa científica",
};

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
const ALIAS_INDEX = new Map(Object.entries(CATEGORY_ALIASES).map(([k, v]) => [norm(k), v]));

/** Nome canônico de uma categoria (ignora acentos, maiúsculas e espaços). */
export function canonicalCategory(name: string): string {
  return ALIAS_INDEX.get(norm(name)) ?? name.trim();
}

/** Verdadeiro quando `query` nomeia a mesma categoria que `category` (canônica ou apelido). */
export function sameCategory(query: string, category: string, original?: string): boolean {
  const q = canonicalCategory(query);
  return norm(q) === norm(canonicalCategory(category)) || (!!original && norm(query) === norm(original));
}

export function withCanonicalCategory<T extends { category: string; categoryOriginal?: string }>(item: T): T {
  const canonical = canonicalCategory(item.category);
  if (canonical === item.category) return item;
  return { ...item, category: canonical, categoryOriginal: item.categoryOriginal ?? item.category };
}
