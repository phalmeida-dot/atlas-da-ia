import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { catalog, categories, type AICatalogItem } from "@/data/catalog";
import { useMemo, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  Search, ExternalLink, BookOpen, Sparkles, Building2, Target, Check, X,
  Users, Layers, Tag, ArrowRight, Filter,
} from "lucide-react";

export const Route = createFileRoute("/ecossistema")({
  head: () => ({
    meta: [
      { title: "Mapa do ecossistema — Atlas da IA" },
      { name: "description", content: "Mapa interativo do ecossistema de IA: clique em qualquer ferramenta para ver detalhes completos." }, { property: "og:title", content: "Mapa do ecossistema — Atlas da IA" }, { property: "og:description", content: "Mapa interativo do ecossistema de IA: clique em qualquer ferramenta para ver detalhes completos." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

const categoryIcons: Record<string, string> = {
  "Assistente conversacional": "💬",
  "Geração de imagem": "🎨",
  "Geração de vídeo": "🎬",
  "Geração de áudio": "🎙️",
  "Código": "⌨️",
  "Busca": "🔍",
  "Pesquisa": "📚",
  "Agentes": "🤖",
  "Automação": "⚙️",
  "Dados": "📊",
  "Apresentações": "📽️",
  "Multimodal": "✨",
  "Open source": "🧪",
  "Modelos de fundação": "🏛️",
  "Plataforma": "☁️",
  "Edição": "✂️",
  "Tradução": "🌐",
};

function Page() {
  const [active, setActive] = useState<string | "todos">("todos");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<AICatalogItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return catalog.filter((c) => {
      if (active !== "todos" && c.category !== active) return false;
      if (!q) return true;
      return `${c.name} ${c.company} ${c.tags.join(" ")} ${c.specialty}`.toLowerCase().includes(q);
    });
  }, [active, query]);

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    catalog.forEach((c) => { map[c.category] = (map[c.category] ?? 0) + 1; });
    return map;
  }, []);

  const grouped = useMemo(() => {
    const visibleCats = active === "todos" ? categories : [active];
    return visibleCats.map((cat) => ({
      cat,
      items: filtered.filter((c) => c.category === cat),
    })).filter((g) => g.items.length > 0);
  }, [filtered, active]);

  return (
    <div>
      <PageHeader
        eyebrow="Visão geral"
        title="Mapa do ecossistema"
        description="Clique em qualquer categoria ou IA para explorar — empresas, APIs, casos de uso e força/limitação de cada ferramenta."
      />

      <div className="mx-auto max-w-7xl space-y-6 px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { label: "IAs catalogadas", value: catalog.length, icon: Layers },
            { label: "Categorias", value: categories.length, icon: Tag },
            { label: "Empresas", value: new Set(catalog.map((c) => c.company)).size, icon: Building2 },
            { label: "Open source", value: catalog.filter((c) => c.openSource).length, icon: Sparkles },
          ].map((s) => (
            <div key={s.label} className="glass flex items-center gap-3 rounded-2xl border border-border p-4">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-primary text-primary-foreground shadow-glow">
                <s.icon className="h-4 w-4" />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{s.label}</div>
                <div className="font-display text-xl font-semibold">{s.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="glass rounded-2xl border border-border p-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground"><Filter className="h-3.5 w-3.5" /> Filtros</div>
            <div className="relative flex-1 min-w-[200px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por nome, empresa ou tag…"
                className="w-full rounded-md border border-border bg-background py-1.5 pl-9 pr-3 text-sm outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            <button
              onClick={() => setActive("todos")}
              className={`rounded-full border px-3 py-1 text-xs transition ${active === "todos" ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:border-primary/60"}`}
            >
              Todas <span className="opacity-70">({catalog.length})</span>
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`rounded-full border px-3 py-1 text-xs transition ${active === cat ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:border-primary/60"}`}
              >
                <span className="mr-1">{categoryIcons[cat] ?? "•"}</span>
                {cat} <span className="opacity-70">({counts[cat] ?? 0})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Grouped grid */}
        <div className="space-y-6">
          {grouped.map(({ cat, items }) => (
            <section key={cat} className="glass rounded-2xl border border-border p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-aurora text-xl shadow-glow">
                    {categoryIcons[cat] ?? "•"}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{cat}</h3>
                    <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{items.length} ferramentas</div>
                  </div>
                </div>
                <Link
                  to="/catalogo"
                  className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1 text-xs text-muted-foreground transition hover:border-primary hover:text-foreground"
                >
                  Ver no catálogo <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {items.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSelected(c)}
                    className="group relative flex flex-col items-start gap-1 overflow-hidden rounded-xl border border-border bg-background/60 p-3 text-left transition hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-elegant"
                  >
                    <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition group-hover:opacity-100" />
                    <div className="flex w-full items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="truncate font-display text-sm font-semibold">{c.name}</div>
                        <div className="truncate text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{c.company}</div>
                      </div>
                      {c.openSource && (
                        <span className="shrink-0 rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-600 dark:text-emerald-400">OSS</span>
                      )}
                    </div>
                    <p className="line-clamp-2 text-[11px] text-muted-foreground">{c.specialty}</p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {c.status.slice(0, 2).map((s) => (
                        <span key={s} className="rounded bg-muted px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-muted-foreground">{s}</span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </section>
          ))}

          {grouped.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center text-sm text-muted-foreground">
              Nenhuma IA encontrada com esses filtros.
            </div>
          )}
        </div>
      </div>

      {/* Detail dialog */}
      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto">
          {selected && (
            <>
              <DialogHeader>
                <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  {selected.company} · {selected.category}
                </div>
                <DialogTitle className="font-display text-2xl">{selected.name}</DialogTitle>
                <DialogDescription className="text-sm">{selected.specialty}</DialogDescription>
              </DialogHeader>

              <div className="flex flex-wrap gap-1.5">
                {selected.status.map((s) => (
                  <span key={s} className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">{s}</span>
                ))}
                {selected.access.map((a) => (
                  <span key={a} className="rounded-full border border-border bg-muted/40 px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">{a}</span>
                ))}
              </div>

              <p className="text-sm text-muted-foreground">{selected.description}</p>

              <div className="grid gap-4 md:grid-cols-2">
                <Block icon={Sparkles} title="Recursos" items={selected.features} />
                <Block icon={Target} title="Casos de uso" items={selected.useCases} />
                <Block icon={Check} title="Pontos fortes" items={selected.strengths} tone="ok" />
                <Block icon={X} title="Limitações" items={selected.limitations} tone="warn" />
              </div>

              <div className="rounded-lg border border-border bg-muted/40 p-3 text-xs">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  <Users className="h-3 w-3" /> Ideal para
                </div>
                <p className="mt-1">{selected.idealUser}</p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {selected.tags.map((t) => (
                  <span key={t} className="rounded-md border border-border bg-background px-2 py-0.5 text-[10px] text-muted-foreground">#{t}</span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <a
                  href={selected.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                >
                  Site oficial <ExternalLink className="h-3.5 w-3.5" />
                </a>
                {selected.docsUrl && (
                  <a
                    href={selected.docsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium hover:border-primary"
                  >
                    <BookOpen className="h-3.5 w-3.5" /> Documentação
                  </a>
                )}
                <Link
                  to="/comparador"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium hover:border-primary"
                >
                  Comparar com outras <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Block({
  icon: Icon, title, items, tone,
}: { icon: typeof Sparkles; title: string; items: string[]; tone?: "ok" | "warn" }) {
  const color = tone === "ok" ? "text-emerald-600 dark:text-emerald-400" : tone === "warn" ? "text-rose-500" : "text-muted-foreground";
  return (
    <div className="rounded-lg border border-border bg-background/60 p-3">
      <div className={`flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider ${color}`}>
        <Icon className="h-3 w-3" /> {title}
      </div>
      <ul className="mt-1.5 space-y-0.5 text-xs">
        {items.map((i) => <li key={i} className="leading-snug">• {i}</li>)}
      </ul>
    </div>
  );
}
