import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { useCases } from "@/data/useCases";
import { ShieldCheck, Search, GraduationCap, Scale, HeartPulse, Code, Megaphone, Palette, LineChart, Headphones, Workflow, Sparkles, Microscope, Film, Landmark, TrendingUp, ChevronDown, ChevronUp, Lightbulb } from "lucide-react";
import { Input } from "@/components/ui/input";
import { YoutubeVideos } from "@/components/YoutubeVideos";

const iconMap: Record<string, typeof GraduationCap> = {
  GraduationCap, Scale, HeartPulse, Code, Megaphone, Palette, LineChart, Headphones, Workflow, Sparkles, Microscope, Film, Landmark, ShieldCheck,
};

const riskStyle: Record<string, string> = {
  baixo: "border-emerald-500/40 bg-emerald-500/10 text-emerald-500",
  médio: "border-amber-500/40 bg-amber-500/10 text-amber-500",
  alto: "border-destructive/40 bg-destructive/10 text-destructive",
};

export const Route = createFileRoute("/uso")({
  head: () => ({ meta: [{ title: "Uso da IA na prática — Atlas da IA" }, { name: "description", content: "Casos de uso de IA por área." }, { property: "og:title", content: "Uso da IA na prática — Atlas da IA" }, { property: "og:description", content: "Casos de uso de IA por área." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  const [risk, setRisk] = useState<string | null>(null);
  const [maturity, setMaturity] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  const items = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return useCases.filter((u) => {
      if (risk && u.riskLevel !== risk) return false;
      if (maturity && u.maturity !== maturity) return false;
      if (!ql) return true;
      return [u.area, u.summary, ...u.tools, ...u.aiTypes].join(" ").toLowerCase().includes(ql);
    });
  }, [risk, maturity, q]);

  const stats = useMemo(() => ({
    total: useCases.length,
    maduros: useCases.filter((u) => u.maturity === "maduro").length,
    altoRisco: useCases.filter((u) => u.riskLevel === "alto").length,
  }), []);

  return (
    <div>
      <PageHeader eyebrow="Aplicações" title="Uso da IA na prática" description="Como a IA é usada em cada área, com benefícios, riscos e boas práticas." />
      <div className="mx-auto max-w-6xl px-6 py-8">
        <Link to="/lgpd" className="mb-6 flex items-center gap-3 rounded-xl border border-primary/30 bg-primary/5 p-4 text-sm transition hover:border-primary/60">
          <ShieldCheck className="h-5 w-5 shrink-0 text-primary" />
          <span>
            Todo uso de IA que trate dados pessoais no Brasil está sob a <strong className="text-primary">LGPD</strong>. Veja o guia completo: princípios, bases legais, direitos e checklist.
          </span>
        </Link>

        <div className="mb-6 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-border bg-card p-3"><div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Áreas</div><div className="font-display text-2xl">{stats.total}</div></div>
          <div className="rounded-xl border border-border bg-card p-3"><div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Maduros</div><div className="font-display text-2xl text-emerald-500">{stats.maduros}</div></div>
          <div className="rounded-xl border border-border bg-card p-3"><div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Alto risco</div><div className="font-display text-2xl text-destructive">{stats.altoRisco}</div></div>
        </div>

        <div className="mb-4 relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar área, ferramenta ou tipo..." className="pl-9" />
        </div>

        <div className="mb-2 flex flex-wrap gap-2">
          <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground self-center">Risco:</span>
          {[null, "baixo", "médio", "alto"].map((r) => (
            <button key={r ?? "all"} onClick={() => setRisk(r)} className={`rounded-full border px-3 py-1 text-xs transition ${risk === r ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary/40"}`}>
              {r ?? "todos"}
            </button>
          ))}
        </div>
        <div className="mb-6 flex flex-wrap gap-2">
          <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground self-center">Maturidade:</span>
          {[null, "emergente", "em adoção", "maduro"].map((m) => (
            <button key={m ?? "all"} onClick={() => setMaturity(m)} className={`rounded-full border px-3 py-1 text-xs transition ${maturity === m ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary/40"}`}>
              {m ?? "todas"}
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {items.map((u) => {
            const Icon = iconMap[u.icon] ?? Sparkles;
            const isExpanded = expanded === u.id;
            return (
              <article key={u.id} className="group overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-elegant">
                <div className="h-1 w-full bg-gradient-to-r from-primary via-primary/40 to-transparent" />
                <div className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-lg font-semibold">{u.area}</h3>
                        <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-wider ${riskStyle[u.riskLevel]}`}>
                          Risco {u.riskLevel}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{u.summary}</p>
                      <div className="mt-1 flex flex-wrap gap-1 text-[10px]">
                        <span className="rounded-md border border-border bg-muted px-1.5 py-0.5 uppercase tracking-wider">{u.maturity}</span>
                        <span className="flex items-center gap-1 rounded-md border border-border bg-muted px-1.5 py-0.5 uppercase tracking-wider">
                          <TrendingUp className="h-2.5 w-2.5" /> auto {u.automationLevel}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <Section title="Como é usada" items={u.howUsed} />
                    <Section title="Benefícios" items={u.benefits} tone="ok" />
                    <Section title="Riscos" items={u.risks} tone="warn" />
                    <Section title="Boas práticas" items={u.bestPractices} tone="ok" />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1 text-[10px]">
                    {u.tools.map((t) => <span key={t} className="rounded bg-accent px-1.5 py-0.5 text-accent-foreground">{t}</span>)}
                  </div>
                  {(u.examples?.length || u.videoQuery) && (
                    <button
                      type="button"
                      onClick={() => setExpanded(isExpanded ? null : u.id)}
                      className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-border bg-muted/40 px-3 py-1.5 text-xs font-medium transition hover:border-primary/60 hover:text-primary"
                    >
                      {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                      {isExpanded ? "Ocultar exemplos e vídeos" : "Ver exemplos reais e vídeos"}
                    </button>
                  )}
                  {isExpanded && (
                    <div className="mt-4 space-y-4">
                      {u.examples && u.examples.length > 0 && (
                        <div className="rounded-xl border border-primary/20 bg-primary/5 p-3">
                          <div className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                            <Lightbulb className="h-3.5 w-3.5" /> Exemplos do que dá pra fazer
                          </div>
                          <ul className="space-y-1.5 text-xs text-foreground/90">
                            {u.examples.map((ex, i) => (
                              <li key={i} className="flex gap-2">
                                <span className="text-primary">›</span>
                                <span>{ex}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {u.videoQuery && <YoutubeVideos query={u.videoQuery} aiNames={u.tools} />}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
          {items.length === 0 && (
            <div className="md:col-span-2 rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
              Nenhuma área encontrada com esses filtros.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Section({ title, items, tone }: { title: string; items: string[]; tone?: "ok" | "warn" }) {
  const cls = tone === "ok" ? "border-emerald-500/20 bg-emerald-500/5" : tone === "warn" ? "border-amber-500/20 bg-amber-500/5" : "border-border/60 bg-muted/30";
  return (
    <div className={`rounded-md border ${cls} p-2`}>
      <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{title}</div>
      <ul className="mt-1 space-y-0.5 text-xs">{items.map((i) => <li key={i}>· {i}</li>)}</ul>
    </div>
  );
}
