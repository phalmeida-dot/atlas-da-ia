import { queryOptions } from "@tanstack/react-query";
import { competitors } from "./competitors";

export const comparisonFeatures = [
  { id: "catalog", label: "Catálogo de ferramentas", group: "discover" },
  { id: "categories", label: "Descoberta por tema ou tarefa", group: "discover" },
  { id: "courses", label: "Aprendizagem estruturada", group: "learn" },
  { id: "exercises", label: "Exercícios ou revisão", group: "learn" },
  { id: "news", label: "Notícias e novidades", group: "follow" },
  { id: "guides", label: "Guias técnicos ou de agentes", group: "practice" },
  { id: "sandbox", label: "Prática com prompts no portal", group: "practice" },
] as const;

export type ComparisonFocus = "all" | "discover" | "learn" | "follow" | "practice";
export type FeatureId = typeof comparisonFeatures[number]["id"];
// Only positively documented capabilities are counted. Missing entries are not claims of absence.
export const documentedFeatures: Record<string, readonly FeatureId[]> = {
  atlas: ["catalog", "categories", "courses", "exercises", "news", "guides", "sandbox"],
  theresanai: ["catalog", "categories"],
  futuretools: ["catalog", "categories", "news"],
  aixploria: ["catalog", "categories"],
  elements: ["courses", "exercises"],
  huggingface: ["courses", "exercises", "guides"],
};

export function getComparisonCoverage(focus: ComparisonFocus = "all") {
  const features = comparisonFeatures.filter(f => focus === "all" || f.group === focus);
  return competitors.map(c => ({
    ...c,
    count: features.filter(f => documentedFeatures[c.id]?.includes(f.id)).length,
    total: features.length,
  }));
}

export const comparisonQueryOptions = queryOptions({
  queryKey: ["platform-comparison", "2026-10-18"],
  queryFn: async () => competitors,
  staleTime: Infinity,
});