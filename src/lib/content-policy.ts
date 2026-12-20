/**
 * Política de conteúdo do Atlas da IA: o site é family friendly e pensado
 * também para escolas com alunos menores de idade.
 *
 * Nenhuma ferramenta cujo foco seja conteúdo adulto, sexual, "sem censura" ou
 * companhia romântica pode constar no catálogo — nem nas fichas estáticas,
 * nem nas descobertas da varredura diária, nem no conector MCP.
 *
 * Esta lista é a última barreira. A primeira é a curadoria: não cadastre
 * ferramentas com esse viés, mesmo que populares.
 */
import type { AICatalogItem } from "@/data/catalog";

/** IDs e domínios conhecidos de serviços com foco em conteúdo adulto. */
export const BLOCKED_AI_IDS = new Set([
  "crushon",
  "crushon-ai",
  "novelai",
  "civitai",
  "janitor-ai",
  "janitorai",
  "spicychat",
  "candy-ai",
  "muah-ai",
  "replika",
  "kindroid",
  "nomi",
  "nomi-ai",
  "dreamgf",
  "pornify",
  "unstable-diffusion",
  "promptchan",
  "soulgen",
  "ourdream",
  "joi-ai",
]);

export const BLOCKED_DOMAINS = [
  "crushon.ai",
  "novelai.net",
  "civitai.com",
  "janitorai.com",
  "spicychat.ai",
  "candy.ai",
  "muah.ai",
  "replika.com",
  "replika.ai",
  "kindroid.ai",
  "nomi.ai",
  "dreamgf.ai",
  "pornify.cc",
  "unstability.ai",
  "promptchan.ai",
  "soulgen.net",
  "ourdream.ai",
];

/** Termos que, no texto da ficha, indicam viés adulto. */
const ADULT_PATTERN =
  /\b(nsfw|18\+|\+18|adult[oa]s?\b|conte[uú]do adulto|adult content|porn\w*|er[oó]tic\w*|hentai|nude\w*|nudez|sexual\w*|sexy|sem censura|uncensored|roleplay adulto|namorad[oa] virtual|ai girlfriend|ai boyfriend|companheir[oa] rom[aâ]ntic\w*)/i;

function hostOf(url: string | undefined): string {
  if (!url) return "";
  try {
    return new URL(url).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return "";
  }
}

type PolicyInput = Pick<AICatalogItem, "id" | "name"> &
  Partial<
    Pick<
      AICatalogItem,
      | "officialUrl"
      | "description"
      | "specialty"
      | "idealUser"
      | "limitations"
      | "useCases"
      | "tags"
    >
  >;

/** true quando a ficha pode ser exibida num site family friendly. */
export function isFamilyFriendly(item: PolicyInput): boolean {
  if (BLOCKED_AI_IDS.has(item.id)) return false;
  const host = hostOf(item.officialUrl);
  if (host && BLOCKED_DOMAINS.some((d) => host === d || host.endsWith(`.${d}`))) return false;
  const text = [
    item.name,
    item.specialty,
    item.description,
    item.idealUser,
    ...(item.limitations ?? []),
    ...(item.useCases ?? []),
    ...(item.tags ?? []),
  ]
    .filter(Boolean)
    .join(" ");
  return !ADULT_PATTERN.test(text);
}

/** Instrução incluída nos prompts que geram fichas automaticamente. */
export const FAMILY_FRIENDLY_PROMPT_RULE =
  'O site é family friendly e usado em escolas com alunos menores de idade. NUNCA inclua ferramentas de conteúdo adulto, sexual, NSFW, "sem censura", namoro/companhia romântica virtual ou roleplay adulto — mesmo que populares.';
