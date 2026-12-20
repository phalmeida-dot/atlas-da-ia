import { useQuery } from "@tanstack/react-query";
import { fetchDataset } from "@/lib/data-repo";
import type { AICatalogItem, AccessType, Focus } from "@/data/catalog";
import type { TimelineEvent } from "@/data/timeline";
import type { BenchmarkRow } from "@/data/benchmarks";
import type { Fundamental } from "@/data/fundamentals";
import { isFamilyFriendly } from "@/lib/content-policy";

export interface DiscoveredBenchmark extends BenchmarkRow {
  notes?: string;
  source?: string;
  updatedAt?: string;
}

export function useDiscoveredBenchmarks() {
  return useQuery<DiscoveredBenchmark[]>({
    queryKey: ["discovered_benchmarks"],
    queryFn: async () => {
      const data = await fetchDataset<Record<string, unknown>[]>("discovered-benchmarks.json", []);
      return data.map((r): DiscoveredBenchmark => ({
        model: String(r.model ?? ""),
        company: String(r.company ?? ""),
        mmlu: Number(r.mmlu ?? 0),
        humanEval: Number(r.human_eval ?? 0),
        gpqa: Number(r.gpqa ?? 0),
        math: Number(r.math ?? 0),
        context: Number(r.context ?? 0),
        releaseYear: Number(r.release_year ?? new Date().getFullYear()),
        notes: (r.notes as string | null) ?? undefined,
        source: (r.source as string | null) ?? undefined,
        updatedAt: (r.updated_at as string | null) ?? undefined,
      }));
    },
    staleTime: 10 * 60 * 1000,
  });
}

export function mapDiscoveredAi(r: Record<string, unknown>): AICatalogItem {
  return {
    id: String(r.id ?? ""),
    name: String(r.name ?? ""),
    company: String(r.company ?? ""),
    category: String(r.category ?? "Outros"),
    specialty: String(r.specialty ?? ""),
    description: String(r.description ?? ""),
    features: (r.features as string[]) ?? [],
    strengths: (r.strengths as string[]) ?? [],
    limitations: (r.limitations as string[]) ?? [],
    idealUser: (r.ideal_user as string) ?? "",
    useCases: (r.use_cases as string[]) ?? [],
    access: ((r.access as string[]) ?? []) as AccessType[],
    officialUrl: (r.official_url as string) ?? "",
    docsUrl: (r.docs_url as string | null) ?? undefined,
    tags: [],
    status: ((r.status as string[]) ?? []) as AICatalogItem["status"],
    focus: ((r.focus as string[]) ?? []) as Focus[],
    multimodal: Boolean(r.multimodal),
    openSource: Boolean(r.open_source),
    launchYear: (r.launch_year as number | null) ?? undefined,
    editorialStatus: ((r.editorial_status as string) ?? "descoberto") as AICatalogItem["editorialStatus"],
  };
}

export function useDiscoveredAis() {
  return useQuery<AICatalogItem[]>({
    queryKey: ["discovered_ais"],
    queryFn: async () => {
      const data = await fetchDataset<Record<string, unknown>[]>("discovered-ais.json", []);
      return data.map(mapDiscoveredAi).filter(isFamilyFriendly);
    },
    staleTime: 10 * 60 * 1000,
  });
}

export function useDiscoveredEvents() {
  return useQuery<TimelineEvent[]>({
    queryKey: ["discovered_events"],
    queryFn: async () => {
      const data = await fetchDataset<Record<string, unknown>[]>("discovered-events.json", []);
      return data.map((r): TimelineEvent => ({
        id: String(r.id ?? ""),
        year: String(r.year ?? "2025"),
        yearNum: Number(r.year_num ?? r.year ?? 2025),
        decade: String(r.decade ?? "2020"),
        title: String(r.title ?? ""),
        description: String(r.description ?? ""),
        impact: String(r.impact ?? ""),
        category: (["fundamentos", "acadêmico", "comercial", "infraestrutura", "generativo", "modelo"].includes(String(r.category))
          ? String(r.category)
          : "modelo") as TimelineEvent["category"],
        relevance: (Number(r.relevance) >= 1 && Number(r.relevance) <= 5 ? Number(r.relevance) : 4) as TimelineEvent["relevance"],
        image: (r.image_url as string | null) ?? undefined,
      }));
    },
    staleTime: 10 * 60 * 1000,
  });
}

export function useDiscoveredFundamentals() {
  return useQuery<Fundamental[]>({
    queryKey: ["discovered_fundamentals"],
    queryFn: async () => {
      const data = await fetchDataset<Record<string, unknown>[]>("discovered-fundamentals.json", []);
      return data.map((r): Fundamental => ({
        id: String(r.id ?? ""),
        title: String(r.title ?? ""),
        short: String(r.short ?? r.summary ?? r.description ?? ""),
        long: String(r.long ?? r.explanation ?? r.description ?? ""),
        example: String(r.example ?? ""),
        analogy: String(r.analogy ?? ""),
        level: (["iniciante", "intermediário", "avançado"].includes(String(r.level ?? "").toLowerCase())
          ? String(r.level).toLowerCase()
          : "intermediário") as Fundamental["level"],
        related: (r.related as string[]) ?? [],
        tags: (r.tags as string[]) ?? [],
      }));
    },
    staleTime: 10 * 60 * 1000,
  });
}

export interface NewsFeedItem {
  title: string;
  link: string;
  source?: string;
  pubDate?: string;
  publishedAt?: string;
  summary?: string;
  lang?: string;
}

export function useNewsFeedData() {
  return useQuery<{ updatedAt: string; items: NewsFeedItem[] }>({
    queryKey: ["atlas_news_feed"],
    queryFn: () => fetchDataset<{ updatedAt: string; items: NewsFeedItem[] }>("news.json", { updatedAt: "2026-12-20", items: [] }),
    staleTime: 10 * 60 * 1000,
  });
}
