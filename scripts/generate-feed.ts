import { readFileSync, writeFileSync } from "node:fs";
import { catalog } from "../src/data/catalog";
import { aiFacts } from "../src/data/facts";
import { buildRss, type FeedEntry } from "../src/lib/feed";
import { isFamilyFriendly } from "../src/lib/content-policy";
import { formatFactDate } from "../src/lib/facts";

type AiRow = {
  id: string;
  name: string;
  company: string;
  specialty: string;
  description: string;
  official_url?: string;
  created_at?: string;
};

const discoveredAis = JSON.parse(readFileSync("public/data/discovered-ais.json", "utf8")) as AiRow[];
const manifest = JSON.parse(readFileSync("public/data/manifest.json", "utf8")) as { updatedAt: string };

function verifiedEntries(): FeedEntry[] {
  return catalog
    .filter((item) => aiFacts[item.id])
    .map((item) => {
      const facts = aiFacts[item.id];
      const parts = [
        facts.price ? `plano pago a partir de ${facts.price}` : null,
        facts.freePlan === true ? "tem plano gratuito" : null,
        facts.minAge !== undefined ? `idade mínima de ${facts.minAge} anos` : null,
      ].filter((part): part is string => part !== null);
      return {
        id: `conferido:${item.id}:${facts.verifiedAt}`,
        title: `${item.name}: dados conferidos em ${formatFactDate(facts.verifiedAt)}`,
        path: `/ia/${item.id}`,
        summary: parts.length
          ? `${item.specialty}. Conferido na fonte oficial: ${parts.join("; ")}.`
          : item.specialty,
        date: facts.verifiedAt,
      };
    });
}

function discoveredEntries(): FeedEntry[] {
  const known = new Set(catalog.map((item) => item.id));
  return discoveredAis
    .filter((row) => !known.has(row.id))
    .filter((row) =>
      isFamilyFriendly({
        id: row.id,
        name: row.name,
        officialUrl: row.official_url,
        description: row.description,
        specialty: row.specialty,
      })
    )
    .slice(0, 30)
    .map((row) => ({
      id: `detectada:${row.id}`,
      title: `No catálogo: ${row.name} (${row.company})`,
      path: `/ia/${row.id}`,
      summary: `${row.specialty}.`,
      date: row.created_at ?? manifest.updatedAt,
    }));
}

const xml = buildRss([...verifiedEntries(), ...discoveredEntries()]);
writeFileSync("public/feed.xml", xml);
console.log(`public/feed.xml (${xml.length} bytes)`);
