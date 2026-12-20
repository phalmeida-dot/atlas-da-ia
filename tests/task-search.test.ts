import { expect, test } from "bun:test";
import { catalog } from "../src/data/catalog";
import { searchCatalog, matchTasks } from "../src/lib/task-search";
import { canonicalCategory, sameCategory } from "../src/data/categories";

// Conjunto de 10 consultas de tarefa definido antes da mudança (UX-05).
const QUERIES = [
  "escrever um convite de aniversário",
  "resumir um texto",
  "traduzir um e-mail para o inglês",
  "criar imagem para o Instagram",
  "fazer um vídeo curto",
  "estudar para a prova",
  "transcrever uma reunião",
  "fazer uma apresentação",
  "analisar uma planilha",
  "criar um site",
];

// Busca antiga: só nome, empresa ou especialidade contendo a frase inteira.
const oldSearch = (q: string) =>
  catalog.filter((c) => `${c.name} ${c.company} ${c.specialty}`.toLowerCase().includes(q.toLowerCase()));

test("toda consulta de tarefa encontra IAs relevantes", () => {
  const rows = QUERIES.map((q) => {
    const { byName, byTask, tasks } = searchCatalog(catalog, q);
    return { q, antes: oldSearch(q).length, depois: byName.length + byTask.length, tarefa: tasks.map((t) => t.id).join(",") };
  });
  console.table(rows);
  for (const r of rows) {
    expect(r.tarefa).not.toBe("");
    expect(r.depois).toBeGreaterThan(0);
  }
});

test("busca por nome continua funcionando", () => {
  const { byName } = searchCatalog(catalog, "ChatGPT");
  expect(byName.some((c) => c.id === "chatgpt")).toBe(true);
});

test("frases sem tarefa não inventam tarefa", () => {
  expect(matchTasks("Anthropic")).toHaveLength(0);
});

test("categorias duplicadas viram uma só e o rótulo antigo continua valendo", () => {
  expect(canonicalCategory("Programação")).toBe("Desenvolvimento e código");
  expect(canonicalCategory("automação/agentes")).toBe("Agentes e automação");
  expect(sameCategory("Programação", "Desenvolvimento e código")).toBe(true);
  const cats = new Set(catalog.map((c) => c.category));
  for (const old of ["Programação", "Automação/agentes", "Automação e agentes", "IA para design/código"]) expect(cats.has(old)).toBe(false);
  expect(catalog.every((c) => c.category.trim().length > 0)).toBe(true);
});
