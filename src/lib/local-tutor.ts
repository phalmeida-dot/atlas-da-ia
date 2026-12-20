import { agentGlossary, agentProfiles } from "@/data/agents";
import { catalog } from "@/data/catalog";
import { fundamentals } from "@/data/fundamentals";
import { glossary } from "@/data/glossary";

const STOP = new Set([
  "que", "com", "para", "uma", "por", "como", "das", "dos", "nas", "nos", "nao", "não",
  "sobre", "qual", "quais", "entre", "mais", "menos", "the", "and", "what", "how",
]);

function fold(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
}

function tokens(value: string) {
  return fold(value)
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 2 && !STOP.has(token));
}

type Doc = { title: string; body: string; where: string };

function docs(): Doc[] {
  const list: Doc[] = [];
  for (const term of glossary) {
    list.push({ title: term.term, body: `${term.short} ${term.long}`, where: "Glossário" });
  }
  for (const item of fundamentals) {
    list.push({
      title: item.title,
      body: `${item.short} ${item.long} Exemplo: ${item.example} Analogia: ${item.analogy}`,
      where: "Fundamentos",
    });
  }
  for (const agent of agentProfiles) {
    list.push({
      title: agent.name,
      body: `${agent.oneLiner} ${agent.whatItDoes.join(" ")}`,
      where: "Agentes",
    });
  }
  for (const term of agentGlossary) {
    list.push({ title: term.term, body: term.text, where: "Agentes" });
  }
  for (const item of catalog) {
    list.push({
      title: item.name,
      body: `${item.company}. ${item.specialty}. ${item.description}. Limitações: ${item.limitations.join("; ")}.`,
      where: "Catálogo",
    });
  }
  return list;
}

let cached: Doc[] | null = null;
function library() {
  if (!cached) cached = docs();
  return cached;
}

function score(doc: Doc, words: string[]) {
  const hay = fold(`${doc.title} ${doc.body}`);
  let value = 0;
  for (const word of words) {
    if (fold(doc.title).includes(word)) value += 5;
    else if (hay.includes(word)) value += 1;
  }
  return value;
}

/** Resposta a partir do acervo já presente no aplicativo. Não chama modelo nenhum. */
export function answerLocally(question: string): string {
  const words = tokens(question);
  if (words.length === 0) {
    return "Escreva uma pergunta sobre inteligência artificial, uma ferramenta do catálogo ou um termo do glossário. Eu respondo só com o que já está neste aplicativo.";
  }

  const ranked = library()
    .map((doc) => ({ doc, value: score(doc, words) }))
    .filter((hit) => hit.value > 0)
    .sort((a, b) => b.value - a.value)
    .slice(0, 3);

  if (ranked.length === 0) {
    return [
      "Não encontrei isso no acervo local.",
      "",
      "O tutor antigo pedia um modelo de IA na internet. Nesta versão a resposta sai só do glossário, dos fundamentos, dos agentes e do catálogo que viajam com o aplicativo — e esse acervo não se atualiza sozinho.",
      "",
      "Tente um termo como *transformer*, *RAG*, *LGPD* ou o nome de uma ferramenta.",
    ].join("\n");
  }

  const parts = [
    "Resposta montada no próprio dispositivo, sem modelo externo. O texto abaixo é o que o Atlas já trazia sobre o assunto.",
    "",
  ];
  for (const hit of ranked) {
    parts.push(`### ${hit.doc.title}`, hit.doc.body.trim(), "", `Fonte: ${hit.doc.where}`, "");
  }
  parts.push("Se a página oficial da ferramenta mudou depois do retrato embutido, confira o link na ficha antes de decidir.");
  return parts.join("\n");
}
