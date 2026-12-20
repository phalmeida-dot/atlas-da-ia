/**
 * Gera public/sitemap.xml a partir das fontes de dados do site:
 * páginas da navegação (src/lib/site-nav.ts) + fichas do catálogo
 * (src/data/catalog.ts). Rode com: bun run sitemap
 *
 * As IAs descobertas pela varredura não entram aqui (exigiriam acesso ao
 * banco no build); elas continuam acessíveis pelo catálogo.
 */
import { writeFileSync } from "node:fs";
import { siteNav, institutionalNav } from "../src/lib/site-nav";
import { catalog } from "../src/data/catalog";
import { featuredPairs } from "../src/lib/related";

const BASE = "https://atlasdaia.com";

/** Frequência e prioridade das páginas fixas (valores mantidos do sitemap anterior). */
const PAGE_META: [string, string, string][] = [
  ["/", "daily", "1.0"],
  ["/catalogo", "daily", "0.9"],
  ["/timeline", "daily", "0.9"],
  ["/noticias", "hourly", "0.9"],
  ["/trilhas", "weekly", "0.8"],
  ["/fundamentos", "weekly", "0.8"],
  ["/explorador", "weekly", "0.8"],
  ["/comparador", "weekly", "0.7"],
  ["/benchmarks", "daily", "0.7"],
  ["/certificacoes", "weekly", "0.7"],
  ["/glossario", "weekly", "0.7"],
  ["/ecossistema", "weekly", "0.6"],
  ["/etica", "monthly", "0.6"],
  ["/lgpd", "monthly", "0.6"],
  ["/uso", "monthly", "0.6"],
  ["/tipos", "monthly", "0.6"],
  ["/desenvolvimento", "monthly", "0.6"],
  ["/laboratorio", "weekly", "0.6"],
  ["/flashcards", "weekly", "0.6"],
  ["/opencode", "monthly", "0.5"],
  ["/hermes", "monthly", "0.7"],
  ["/termos", "yearly", "0.3"],
  ["/privacidade", "yearly", "0.3"],
  ["/agentes", "weekly", "0.8"],
  ["/explorar", "weekly", "0.6"],
];

const pages = new Map(PAGE_META.map(([path, freq, prio]) => [path, { freq, prio }]));
for (const item of [...siteNav.flatMap((s) => s.items), ...institutionalNav]) {
  if (item.url === "/minha-conta") continue; // área pessoal, não indexar
  if (!pages.has(item.url)) pages.set(item.url, { freq: "weekly", prio: "0.6" });
}

const urls = [...pages].map(([path, m]) => `  <url><loc>${BASE}${path}</loc><changefreq>${m.freq}</changefreq><priority>${m.prio}</priority></url>`);
const seen = new Set<string>();
for (const item of catalog) {
  if (seen.has(item.id)) continue;
  seen.add(item.id);
  urls.push(`  <url><loc>${BASE}/ia/${encodeURIComponent(item.id)}</loc><changefreq>monthly</changefreq><priority>0.5</priority></url>`);
}

// Comparações diretas: só pares com dados conferidos dos dois lados e mesma categoria.
const pairs = featuredPairs(catalog);
for (const pair of pairs) {
  urls.push(`  <url><loc>${BASE}/comparar/${encodeURIComponent(pair)}</loc><changefreq>monthly</changefreq><priority>0.4</priority></url>`);
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;
writeFileSync(new URL("../public/sitemap.xml", import.meta.url), xml);
console.log(`sitemap.xml: ${urls.length} URLs (${seen.size} fichas, ${pairs.length} comparações)`);
