import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { timeline, timelineCategories } from "@/data/timeline";
import { useT, T } from "@/lib/i18n/context";
import { useDiscoveredEvents, useDiscoveredAis } from "@/lib/discovered";
import { catalog } from "@/data/catalog";
import { aiDates } from "@/data/aiDates";
import { Link } from "@tanstack/react-router";

/** Caminhos locais começam em "/"; no GitHub Pages o app fica em /atlas-da-ia/. */
function assetUrl(src: string): string {
  if (!src.startsWith("/") || src.startsWith("//")) return src;
  const base = import.meta.env.BASE_URL || "/";
  return (base.endsWith("/") ? base : base + "/") + src.slice(1);
}

export const Route = createFileRoute("/timeline")({
  head: () => ({
    meta: [
      { title: "Linha do tempo da IA | Atlas da IA" },
      { name: "description", content: "Marcos históricos, lançamentos, regulações e modelos recentes da inteligência artificial." },
      { property: "og:title", content: "Linha do tempo da IA | Atlas da IA" },
      { property: "og:description", content: "Marcos históricos, lançamentos, regulações e modelos recentes da inteligência artificial." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { data: discovered = [] } = useDiscoveredEvents();
  const { data: discoveredAis = [] } = useDiscoveredAis();
  const [decade, setDecade] = useState<string | null>(null);
  const [cat, setCat] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [highlight, setHighlight] = useState<string | null>(null);
  const [novExpanded, setNovExpanded] = useState(false);
  const [novOpen, setNovOpen] = useState(false);
  const tAllDec = useT("Todas décadas");
  const tAllCat = useT("Todas categorias");
  const tRel = useT("Relevância");
  const tImpact = useT("Impacto");
  const tEmpty = useT("Nenhum marco encontrado com esses filtros.");
  const tLaunches = useT("Lançamentos de IA");
  const tDiscontinued = useT("IAs descontinuadas");
  const tOpenCatalog = useT("Ver no catálogo");

  const merged = useMemo(() => {
    const seen = new Set(timeline.map((t) => t.id));
    return [...timeline, ...discovered.filter((d) => !seen.has(d.id))];
  }, [discovered]);

  // Coleta lançamentos e descontinuações das IAs (catálogo + descobertas)
  type AIRef = { id: string; name: string; company: string; note?: string };
  const aiGroups = useMemo(() => {
    const launches = new Map<number, AIRef[]>();
    const ends = new Map<number, AIRef[]>();
    for (const c of catalog) {
      const d = aiDates[c.id];
      if (d?.launch) {
        const arr = launches.get(d.launch) ?? [];
        arr.push({ id: c.id, name: c.name, company: c.company, note: d.note });
        launches.set(d.launch, arr);
      }
      if (d?.discontinued) {
        const arr = ends.get(d.discontinued) ?? [];
        arr.push({ id: c.id, name: c.name, company: c.company });
        ends.set(d.discontinued, arr);
      }
    }
    for (const r of discoveredAis as Array<{ id: string; name: string; company: string }>) {
      const launch = (r as unknown as { launchYear?: number; launch_year?: number }).launchYear
        ?? (r as unknown as { launch_year?: number }).launch_year;
      if (launch) {
        const arr = launches.get(launch) ?? [];
        if (!arr.find((x) => x.id === r.id)) arr.push({ id: r.id, name: r.name, company: r.company });
        launches.set(launch, arr);
      }
    }
    return { launches, ends };
  }, [discoveredAis]);

  type Row =
    | { kind: "event"; ev: (typeof merged)[number] }
    | { kind: "launch" | "end"; yearNum: number; year: string; decade: string; ais: AIRef[] };

  const rows = useMemo<Row[]>(() => {
    const out: Row[] = merged.map((ev) => ({ kind: "event" as const, ev }));
    if (!cat || cat === "comercial") {
      for (const [yearNum, ais] of aiGroups.launches) {
        out.push({ kind: "launch", yearNum, year: String(yearNum), decade: String(Math.floor(yearNum / 10) * 10), ais });
      }
      for (const [yearNum, ais] of aiGroups.ends) {
        out.push({ kind: "end", yearNum, year: String(yearNum), decade: String(Math.floor(yearNum / 10) * 10), ais });
      }
    }
    return out
      .filter((r) => {
        if (decade) {
          const d = r.kind === "event" ? r.ev.decade : r.decade;
          if (d !== decade) return false;
        }
        if (cat && r.kind === "event" && r.ev.category !== cat) return false;
        return true;
      })
      .sort((a, b) => {
        const ya = a.kind === "event" ? a.ev.yearNum : a.yearNum;
        const yb = b.kind === "event" ? b.ev.yearNum : b.yearNum;
        if (ya !== yb) return ya - yb;
        // events first, then launches, then ends in the same year
        const order = (r: Row) => (r.kind === "event" ? 0 : r.kind === "launch" ? 1 : 2);
        return order(a) - order(b);
      });
  }, [merged, aiGroups, decade, cat]);

  const dynDecades = useMemo(() => {
    const set = new Set<string>(merged.map((t) => t.decade));
    for (const y of aiGroups.launches.keys()) set.add(String(Math.floor(y / 10) * 10));
    for (const y of aiGroups.ends.keys()) set.add(String(Math.floor(y / 10) * 10));
    return Array.from(set).sort();
  }, [merged, aiGroups]);

  return (
    <div>
      <PageHeader eyebrow="História" title="Linha do tempo da IA" description="Dos fundamentos lógicos aos agentes e modelos de raciocínio." />
      <div className="mx-auto max-w-6xl px-6 py-8">
        {(discovered.length > 0 || discoveredAis.length > 0) && (
          <div className="mb-6 rounded-2xl border border-emerald-500/40 bg-emerald-500/5 p-4">
            <button
              onClick={() => setNovOpen((v) => !v)}
              className="flex w-full items-center justify-between gap-2 text-left"
              aria-expanded={novOpen}
            >
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-[0.22em] text-emerald-700 dark:text-emerald-300">
                  <T>Novidades detectadas pela varredura</T>
                </div>
                <h3 className="font-display text-base font-semibold">
                  <T>O que foi adicionado recentemente</T>
                </h3>
              </div>
              <span className="flex shrink-0 items-center gap-2">
                <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                  {discovered.length + discoveredAis.length} <T>itens</T>
                </span>
                <span className="text-emerald-700 dark:text-emerald-300 text-lg leading-none">{novOpen ? "▾" : "▸"}</span>
              </span>
            </button>
            {novOpen && (<div className="mt-4">
            {discovered.length > 0 && (
              <div className="mb-3">
                <div className="mb-1.5 text-[11px] font-medium text-muted-foreground">
                  <T>Fatos históricos</T>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(novExpanded ? discovered : discovered.slice(0, 5)).map((e) => (
                    <button
                      key={e.id}
                      onClick={() => {
                        setOpen(e.id);
                        setHighlight(e.id);
                        setTimeout(() => {
                          document.getElementById(`tl-${e.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
                        }, 30);
                      }}
                      className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-background px-2.5 py-1 text-[11px] transition hover:border-emerald-500 hover:bg-emerald-500/10"
                    >
                      <span className="font-mono text-emerald-600 dark:text-emerald-400">{e.year}</span>
                      <span className="truncate max-w-[260px]">{e.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {discoveredAis.length > 0 && (
              <div>
                <div className="mb-1.5 text-[11px] font-medium text-muted-foreground">
                  <T>IAs descobertas</T>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(novExpanded ? discoveredAis : discoveredAis.slice(0, 5)).map((a) => (
                    <Link
                      key={a.id}
                      to="/catalogo"
                      search={{ focus: a.id } as never}
                      className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-background px-2.5 py-1 text-[11px] text-primary transition hover:border-primary hover:bg-primary/10"
                    >
                      {a.launchYear && <span className="font-mono">{a.launchYear}</span>}
                      <span>{a.name}</span>
                      <span className="text-muted-foreground">· {a.company}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {(discovered.length > 5 || discoveredAis.length > 5) && (
              <button
                onClick={() => setNovExpanded((v) => !v)}
                className="mt-3 rounded-full border border-emerald-500/40 px-3 py-1 text-[11px] text-emerald-700 dark:text-emerald-300 transition hover:bg-emerald-500/10"
              >
                {novExpanded ? <T>Mostrar menos</T> : <T>Ver todas</T>}
              </button>
            )}
            </div>)}
          </div>
        )}
        <div className="mb-6 flex flex-wrap gap-2">
          <Chip active={!decade} onClick={() => setDecade(null)}>{tAllDec}</Chip>
          {dynDecades.map((d) => <Chip key={d} active={decade === d} onClick={() => setDecade(d)}>{d}s</Chip>)}
        </div>
        <div className="mb-8 flex flex-wrap gap-2">
          <Chip active={!cat} onClick={() => setCat(null)}>{tAllCat}</Chip>
          {timelineCategories.map((c) => <Chip key={c} active={cat === c} onClick={() => setCat(c)}><T>{c}</T></Chip>)}
        </div>
        <div className="relative pl-6">
          <div className="absolute bottom-0 left-2 top-0 w-px bg-gradient-to-b from-primary/60 via-border to-transparent" />
          {rows.map((row, idx) => {
            if (row.kind !== "event") {
              const key = `${row.kind}-${row.yearNum}`;
              const label = row.kind === "launch" ? tLaunches : tDiscontinued;
              const dot = row.kind === "launch" ? "bg-emerald-500" : "bg-rose-500";
              return (
                <div key={key} className="relative mb-6">
                  <div className={`absolute -left-[18px] top-2 h-3 w-3 rounded-full ${dot} shadow-glow`} />
                  <div className="rounded-xl border border-border bg-card/60 p-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span className="font-mono text-primary">{row.year}</span>
                      <span className="rounded-md border border-border bg-muted px-1.5 py-0.5">{label}</span>
                      <span>{row.ais.length}</span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {row.ais.map((a) => (
                        <Link
                          key={a.id}
                          to="/catalogo"
                          search={{ focus: a.id } as never}
                          className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/5 px-2.5 py-1 text-[11px] text-primary transition hover:border-primary hover:bg-primary/10"
                          title={`${a.company} — ${tOpenCatalog}`}
                        >
                          {a.name}
                          {a.note && <span className="text-[10px] text-muted-foreground">· {a.note}</span>}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }
            const t = row.ev;
            return (
            <div
              key={t.id}
              id={`tl-${t.id}`}
              className={`relative mb-6 transition ${highlight === t.id ? "ring-2 ring-emerald-500 ring-offset-2 ring-offset-background rounded-xl" : ""}`}
            >
              <div className="absolute -left-[18px] top-2 h-3 w-3 rounded-full bg-primary shadow-glow" />
              <button
                onClick={() => setOpen(open === t.id ? null : t.id)}
                className="w-full rounded-xl border border-border bg-card p-4 text-left transition hover:border-primary/60 hover:shadow-elegant"
              >
                <div className="flex flex-col gap-4 sm:flex-row">
                  {t.image && (
                    <figure className="flex w-full shrink-0 flex-col gap-1 sm:w-52">
                      <div className="relative flex h-40 w-full items-center justify-center overflow-hidden rounded-lg border border-border bg-gradient-to-br from-muted/60 to-muted/20 sm:h-32">
                        <img
                          src={assetUrl(t.image)}
                          alt={t.imageAlt ?? t.title}
                          loading="lazy"
                          className="max-h-full max-w-full object-contain p-2"
                          onError={(e) => {
                            const el = e.currentTarget as HTMLImageElement;
                            const fig = el.closest("figure");
                            if (fig) fig.style.display = "none";
                          }}
                        />
                      </div>
                      {t.imageAlt && (
                        <figcaption className="text-[10px] leading-snug text-muted-foreground">
                          {t.imageAlt}
                        </figcaption>
                      )}
                    </figure>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span className="font-mono text-primary">{t.year}</span>
                      <span className="rounded-md border border-border bg-muted px-1.5 py-0.5"><T>{t.category}</T></span>
                      <span>{tRel} {t.relevance}/5</span>
                    </div>
                    <div className="mt-1 font-display text-lg font-semibold"><T>{t.title}</T></div>
                    <div className="mt-1 text-sm text-muted-foreground"><T>{t.description}</T></div>
                    {open === t.id && (
                      <div className="mt-3 space-y-3">
                        <div className="rounded-lg bg-muted/50 p-3 text-sm">
                          <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{tImpact}</div>
                          <div className="mt-1"><T>{t.impact}</T></div>
                        </div>
                        {t.links && t.links.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {t.links.map((l) => (
                              <a
                                key={l.href}
                                href={l.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/5 px-3 py-1 text-xs text-primary transition hover:border-primary hover:bg-primary/10"
                              >
                                <T>{l.label}</T> ↗
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </button>
            </div>
            );
          })}
          {rows.length === 0 && <div className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">{tEmpty}</div>}
        </div>
      </div>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className={`rounded-full border px-3 py-1 text-xs transition ${active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary/40"}`}>
      {children}
    </button>
  );
}
