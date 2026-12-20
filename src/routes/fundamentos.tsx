import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { fundamentals } from "@/data/fundamentals";
import { Search, Sparkles, Lightbulb, ChevronDown, BookOpen, Brain, Layers, Network, Eye, Bot, MessageCircle, Database, Cpu, ShieldCheck, GitBranch } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useT, T } from "@/lib/i18n/context";
import { useDiscoveredFundamentals } from "@/lib/discovered";

const iconMap: Record<string, typeof Brain> = {
  ia: Brain, ml: Layers, dl: Network, genai: Sparkles, nlp: MessageCircle, cv: Eye,
  multimodal: GitBranch, agentes: Bot, rag: Database, embeddings: Database, transformers: Cpu, alinhamento: ShieldCheck,
};

export const Route = createFileRoute("/fundamentos")({
  head: () => ({ meta: [{ title: "Fundamentos da IA — Atlas da IA" }, { name: "description", content: "Conceitos essenciais para entender IA." }, { property: "og:title", content: "Fundamentos da IA — Atlas da IA" }, { property: "og:description", content: "Conceitos essenciais para entender IA." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  const [level, setLevel] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [opened, setOpened] = useState<string | null>(null);
  const tPh = useT("Buscar conceito, exemplo ou tag...");
  const tAll = useT("Todos");
  const tEmpty = useT("Nenhum conceito encontrado para esta busca.");
  const tRelated = useT("Conceitos relacionados");
  const { data: discovered } = useDiscoveredFundamentals();

  const allFundamentals = useMemo(() => {
    const seen = new Set(fundamentals.map((f) => f.id));
    const extra = (discovered ?? []).filter((d) => !seen.has(d.id));
    return [...fundamentals, ...extra];
  }, [discovered]);

  const items = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return allFundamentals.filter((f) => {
      if (level && f.level !== level) return false;
      if (!ql) return true;
      return (
        f.title.toLowerCase().includes(ql) ||
        f.short.toLowerCase().includes(ql) ||
        f.long.toLowerCase().includes(ql) ||
        f.tags.some((t) => t.toLowerCase().includes(ql))
      );
    });
  }, [level, q, allFundamentals]);

  const stats = useMemo(() => ({
    total: allFundamentals.length,
    iniciante: allFundamentals.filter((f) => f.level === "iniciante").length,
    intermediario: allFundamentals.filter((f) => f.level === "intermediário").length,
    avancado: allFundamentals.filter((f) => f.level === "avançado").length,
  }), [allFundamentals]);

  const findRelated = (id: string) => allFundamentals.find((f) => f.id === id);

  return (
    <div>
      <PageHeader eyebrow="Aprender" title="Fundamentos da IA" description="Conceitos essenciais explicados de forma progressiva, do básico ao avançado." />
      <div className="mx-auto max-w-6xl px-6 py-8">
        {/* Stats hero */}
        <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { l: "Conceitos", v: stats.total, i: BookOpen, c: "from-primary to-primary-glow" },
            { l: "Iniciante", v: stats.iniciante, i: Sparkles, c: "from-emerald-500 to-emerald-300" },
            { l: "Intermediário", v: stats.intermediario, i: Brain, c: "from-amber-500 to-amber-300" },
            { l: "Avançado", v: stats.avancado, i: Cpu, c: "from-rose-500 to-rose-300" },
          ].map((s) => (
            <div key={s.l} className="overflow-hidden rounded-2xl border border-border bg-card">
              <div className={`h-1 w-full bg-gradient-to-r ${s.c}`} />
              <div className="flex items-center justify-between p-4">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground"><T>{s.l}</T></div>
                  <div className="font-display text-2xl">{s.v}</div>
                </div>
                <s.i className="h-5 w-5 text-primary" />
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={tPh} className="pl-9" />
          </div>
          <div className="flex flex-wrap gap-2">
            {[null, "iniciante", "intermediário", "avançado"].map((l) => (
              <button key={l ?? "all"} onClick={() => setLevel(l)} className={`rounded-full border px-3 py-1 text-xs transition ${level === l ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary/40"}`}>
                {l ? <T>{l}</T> : tAll}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((f) => {
            const Icon = iconMap[f.id] ?? Brain;
            const isOpen = opened === f.id;
            const relateds = f.related.map(findRelated).filter(Boolean) as typeof fundamentals;
            return (
              <article
                key={f.id}
                className="group overflow-hidden rounded-2xl border border-border bg-card transition hover:border-primary/50 hover:shadow-elegant"
              >
                <div className="h-1 w-full bg-gradient-to-r from-primary/60 via-primary/30 to-transparent" />
                <div className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="rounded-md border border-border bg-muted px-1.5 py-0.5 uppercase tracking-wider text-muted-foreground"><T>{f.level}</T></span>
                        <div className="flex flex-wrap gap-1">{f.tags.map((t) => <span key={t} className="rounded bg-accent px-1.5 py-0.5 text-[10px] text-accent-foreground"><T>{t}</T></span>)}</div>
                      </div>
                      <h3 className="mt-1 font-display text-lg font-semibold"><T>{f.title}</T></h3>
                      <p className="mt-1 text-sm text-muted-foreground"><T>{f.short}</T></p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm"><T>{f.long}</T></p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    <div className="rounded-lg border border-border/60 bg-muted/40 p-3 text-sm">
                      <div className="flex items-center gap-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                        <Lightbulb className="h-3 w-3" /> <T>Analogia</T>
                      </div>
                      <div className="mt-1 italic"><T>{f.analogy}</T></div>
                    </div>
                    <div className="rounded-lg border border-border/60 bg-muted/40 p-3 text-sm">
                      <div className="flex items-center gap-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                        <Sparkles className="h-3 w-3" /> <T>Exemplo</T>
                      </div>
                      <div className="mt-1"><T>{f.example}</T></div>
                    </div>
                  </div>

                  {relateds.length > 0 && (
                    <button
                      onClick={() => setOpened(isOpen ? null : f.id)}
                      className="mt-3 flex w-full items-center justify-between rounded-lg border border-dashed border-border px-3 py-2 text-xs transition hover:border-primary/40"
                    >
                      <span className="text-muted-foreground">{tRelated} ({relateds.length})</span>
                      <ChevronDown className={`h-3.5 w-3.5 transition ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                  )}
                  {isOpen && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {relateds.map((r) => (
                        <button
                          key={r.id}
                          onClick={() => {
                            setOpened(null);
                            const el = document.getElementById(`fund-${r.id}`);
                            el?.scrollIntoView({ behavior: "smooth", block: "center" });
                          }}
                          className="rounded-full border border-primary/40 bg-primary/5 px-2.5 py-0.5 text-[11px] text-primary transition hover:bg-primary/10"
                        >
                          <T>{r.title}</T>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <span id={`fund-${f.id}`} />
              </article>
            );
          })}
          {items.length === 0 && (
            <div className="md:col-span-2 rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
              {tEmpty}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
