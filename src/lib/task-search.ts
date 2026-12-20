import type { AICatalogItem, Focus } from "@/data/catalog";

/**
 * Busca por tarefa (UX-05): quem não conhece nomes de produtos escreve o que
 * quer fazer ("escrever um convite", "resumir um texto"). Esta tabela local
 * liga palavras do dia a dia a focos e etiquetas do catálogo — sem serviço
 * externo nem IA.
 */
export interface Task {
  id: string;
  label: string;
  /** Palavras que indicam a tarefa (sem acento, minúsculas; casam por início de palavra). */
  words: string[];
  focus: Focus[];
  /** Termos procurados em etiquetas, casos de uso, especialidade e categoria. */
  keywords: string[];
}

export const TASKS: Task[] = [
  { id: "escrever", label: "Escrever textos", words: ["escrev", "redig", "redac", "convite", "carta", "email", "e-mail", "mensagem", "post", "legenda", "copy", "artigo", "corrigir texto", "revisar texto"], focus: ["texto"], keywords: ["escrita", "texto", "copy", "redação", "conteúdo", "marketing", "humanização", "gramática"] },
  { id: "resumir", label: "Resumir textos e documentos", words: ["resum", "sintet", "pdf", "documento", "livro", "ata", "reuniao", "reunioes"], focus: ["pesquisa", "texto"], keywords: ["documentos", "pdf", "rag", "reuniões", "síntese", "resum", "sumariz"] },
  { id: "traduzir", label: "Traduzir", words: ["traduz", "traduc", "ingles", "espanhol", "idioma", "lingua"], focus: ["texto"], keywords: ["tradu", "dublagem"] },
  { id: "imagem", label: "Criar imagens", words: ["imagem", "imagens", "foto", "desenh", "ilustra", "logo", "arte", "figurinha", "avatar"], focus: ["imagem"], keywords: ["imagem", "arte", "design", "difusão", "criativo"] },
  { id: "video", label: "Criar ou editar vídeos", words: ["video", "filme", "reels", "tiktok", "shorts", "animac"], focus: ["vídeo"], keywords: ["vídeo", "edição", "shorts", "reels"] },
  { id: "audio", label: "Voz, música e áudio", words: ["audio", "voz", "musica", "cancao", "podcast", "narrac", "locuc", "transcrev", "transcric"], focus: ["áudio"], keywords: ["áudio", "voz", "música", "transcrição"] },
  { id: "estudar", label: "Estudar e aprender", words: ["estud", "aprend", "prova", "escola", "faculdade", "enem", "concurso", "explicar", "aula"], focus: ["pesquisa"], keywords: ["estudo", "educação", "rag", "citações"] },
  { id: "pesquisar", label: "Pesquisar com fontes", words: ["pesquis", "buscar", "fontes", "noticia", "descobrir", "investig"], focus: ["busca", "pesquisa"], keywords: ["busca", "pesquisa", "citações"] },
  { id: "programar", label: "Programar e criar sites ou apps", words: ["program", "codigo", "site", "aplicativo", "app", "software", "planilha com formula", "script"], focus: ["código"], keywords: ["código", "desenvolvedor", "ide", "fullstack", "sites", "apps"] },
  { id: "apresentar", label: "Fazer apresentações", words: ["apresenta", "slide", "powerpoint"], focus: ["texto", "imagem"], keywords: ["apresentações", "slides", "storytelling"] },
  { id: "dados", label: "Analisar dados e planilhas", words: ["planilha", "excel", "dados", "grafico", "analis", "relatorio"], focus: ["dados"], keywords: ["dados", "análise", "bi", "planilhas"] },
  { id: "automatizar", label: "Automatizar tarefas", words: ["automat", "agente", "rotina", "tarefa repetit", "integra"], focus: ["automação"], keywords: ["automação", "agente", "agentes", "integrações", "no-code"] },
  { id: "conversar", label: "Conversar e tirar dúvidas", words: ["convers", "duvida", "pergunt", "chat", "conselho"], focus: ["texto"], keywords: ["assistente", "llm", "conversa"] },
];

/** Exemplos mostrados no placeholder, como atalhos e no resultado vazio. */
export const TASK_EXAMPLES = ["escrever um convite", "resumir um texto", "traduzir", "criar imagem", "estudar"];

export const normalize = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Tarefas reconhecidas na frase. */
export function matchTasks(query: string): Task[] {
  const q = ` ${normalize(query).replace(/[^\p{L}\p{N}\- ]/gu, " ")} `;
  return TASKS.filter((t) => t.words.some((w) => q.includes(` ${w}`)));
}

function haystack(c: AICatalogItem) {
  return normalize([c.name, c.company, c.category, c.categoryOriginal ?? "", c.specialty, c.description, ...c.tags, ...c.useCases].join(" "));
}

/** Pontuação de quanto um item serve para a tarefa (0 = não serve). */
export function taskScore(c: AICatalogItem, task: Task): number {
  const text = normalize([c.category, c.categoryOriginal ?? "", c.specialty, ...c.tags, ...c.useCases, ...c.features].join(" "));
  let score = 0;
  for (const f of task.focus) if (c.focus.includes(f)) score += 2;
  for (const k of task.keywords) if (text.includes(normalize(k))) score += 3;
  if (score === 0) return 0;
  if (c.status.includes("popular")) score += 2;
  if (c.status.includes("gratuita") || c.status.includes("freemium")) score += 1;
  if (c.editorialStatus && c.editorialStatus !== "publicado") score -= 1;
  return score;
}

/** Busca por nome (como antes) e, quando a frase descreve uma tarefa, por tarefa. */
export function searchCatalog(items: AICatalogItem[], query: string) {
  const q = normalize(query.trim());
  if (!q) return { byName: [] as AICatalogItem[], tasks: [] as Task[], byTask: [] as AICatalogItem[] };
  const byName = items.filter((c) => haystack(c).includes(q));
  const tasks = matchTasks(query);
  const nameIds = new Set(byName.map((c) => c.id));
  const scored = new Map<string, { item: AICatalogItem; score: number }>();
  for (const task of tasks) {
    for (const c of items) {
      if (nameIds.has(c.id)) continue;
      const s = taskScore(c, task);
      if (s >= 4) {
        const prev = scored.get(c.id);
        scored.set(c.id, { item: c, score: (prev?.score ?? 0) + s });
      }
    }
  }
  const byTask = [...scored.values()].sort((a, b) => b.score - a.score).map((x) => x.item);
  return { byName, tasks, byTask };
}
