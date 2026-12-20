// Feed RSS de novidades do catálogo: ferramentas detectadas pela varredura e fichas com
// dados práticos conferidos. Dá ao visitante um motivo para voltar sem exigir cadastro.

export interface FeedEntry {
  id: string;
  title: string;
  /** Caminho no site, começando com "/". */
  path: string;
  summary: string;
  /** Data ISO (com ou sem hora). */
  date: string;
}

const SITE = "https://atlasdaia.com";

// Caracteres de controle não são permitidos em XML 1.0 (exceto tab, quebra de linha e retorno).
function isAllowedXmlChar(char: string): boolean {
  const code = char.charCodeAt(0);
  return code >= 0x20 || code === 0x09 || code === 0x0a || code === 0x0d;
}

export function escapeXml(value: string): string {
  return [...value]
    .filter(isAllowedXmlChar)
    .join("")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** Ordena do mais novo para o mais antigo, remove repetidos e limita a quantidade. */
export function prepareEntries(entries: FeedEntry[], limit = 40): FeedEntry[] {
  const seen = new Set<string>();
  return entries
    .filter((entry) => !Number.isNaN(Date.parse(entry.date)))
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
    .filter((entry) => {
      if (seen.has(entry.id)) return false;
      seen.add(entry.id);
      return true;
    })
    .slice(0, limit);
}

export function buildRss(entries: FeedEntry[], now: Date = new Date()): string {
  const items = prepareEntries(entries)
    .map((entry) =>
      [
        "    <item>",
        `      <title>${escapeXml(entry.title)}</title>`,
        `      <link>${escapeXml(`${SITE}${entry.path}`)}</link>`,
        `      <guid isPermaLink="false">${escapeXml(entry.id)}</guid>`,
        `      <pubDate>${new Date(entry.date).toUTCString()}</pubDate>`,
        `      <description>${escapeXml(entry.summary)}</description>`,
        "    </item>",
      ].join("\n"),
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Atlas da IA — Novidades do catálogo</title>
    <link>${SITE}/catalogo</link>
    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Ferramentas de IA recém-detectadas e fichas com preço, plano gratuito e idade mínima conferidos na fonte oficial.</description>
    <language>pt-BR</language>
    <lastBuildDate>${now.toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
}
