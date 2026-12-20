import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { allFocus, type Focus } from "@/data/catalog";
import { useAppStore } from "@/lib/app-store";
import { useCatalogItems } from "@/lib/use-catalog-items";
import { Heart, GitCompare, ExternalLink, BookOpen, Search, ThumbsUp, CalendarCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { YoutubeVideos } from "@/components/YoutubeVideos";
import { useT, T } from "@/lib/i18n/context";
import { Button } from "@/components/ui/button";
import { searchCatalog, TASK_EXAMPLES } from "@/lib/task-search";
import { factsFor, matchesVerifiedFilter, type VerifiedFilter } from "@/lib/facts";

export const Route = createFileRoute("/catalogo")({
  head: () => ({ meta: [{ title: "Catálogo de IAs — Atlas da IA" }, { name: "description", content: "Catálogo navegável de IAs com filtros e links oficiais." }, { property: "og:title", content: "Catálogo de IAs — Atlas da IA" }, { property: "og:description", content: "Descubra ferramentas, agentes e modelos com links oficiais no Atlas da IA." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  validateSearch: (s: Record<string, unknown>): { focus?: string } =>
    typeof s.focus === "string" ? { focus: s.focus } : {},
  component: Page,
});

function Page() {
  const search = Route.useSearch();
  const { favorites, toggleFavorite, compare, toggleCompare, votes, toggleVote } = useAppStore();
  const [includeDiscovered, setIncludeDiscovered] = useState(false);
  const { items: allMerged } = useCatalogItems();
  const merged = useMemo(() => (includeDiscovered ? allMerged : allMerged.filter((i) => i.editorialStatus !== "descoberto")), [allMerged, includeDiscovered]);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string | null>(null);
  const [company, setCompany] = useState<string | null>(null);
  const [focus, setFocus] = useState<Focus | null>(null);
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [onlyFav, setOnlyFav] = useState(false);
  // Filtros que só usam dados conferidos na fonte oficial (src/data/facts.ts).
  const [verified, setVerified] = useState<VerifiedFilter>("any");
  const [price, setPrice] = useState<"any" | "gratuita" | "freemium" | "paga">("any");
  const [accessType, setAccessType] = useState<"any" | "web" | "api" | "open-source">("any");
  const [detail, setDetail] = useState<string | null>(null);
  const [lockedId, setLockedId] = useState<string | null>(null);
  useEffect(() => {
    if (search.focus) {
      setDetail(search.focus);
      setLockedId(search.focus);
    }
  }, [search.focus]);
  const tPh = useT("Buscar por nome ou pelo que quer fazer…");
  const tEmpty = useT("Nada encontrado com esses filtros.");
  const tDetails = useT("Ver detalhes");
  const tVerifiedAny = useT("Dados conferidos: todos");
  const tVerifiedAll = useT("Só com dados conferidos");
  const tVerifiedFree = useT("Plano gratuito conferido");
  const tVerifiedPt = useT("Site em português conferido");
  const tVerified13 = useT("Liberado a partir de 13 anos");
  const tInCompare = useT("Na comparação");
  const tCompare = useT("Comparar");
  const tAllCat = useT("Todas categorias");
  const tAllFoc = useT("Todos focos");
  const tAllCo = useT("Todas empresas");
  const tAllPrice = useT("Todos preços");
  const tAllAccess = useT("Todos acessos");

  const dynCategories = useMemo(() => Array.from(new Set(merged.map((c) => c.category))).sort(), [merged]);
  const dynCompanies = useMemo(() => Array.from(new Set(merged.map((c) => c.company))).sort(), [merged]);

  // Busca por nome e por tarefa ("resumir um texto"); a ordem coloca primeiro
  // quem casou pelo nome e depois as sugestões para a tarefa.
  const qMatch = useMemo(() => (q.trim() ? searchCatalog(merged, q) : null), [merged, q]);
  const qRank = useMemo(() => {
    const m = new Map<string, number>();
    if (qMatch) [...qMatch.byName, ...qMatch.byTask].forEach((c, i) => m.set(c.id, i));
    return m;
  }, [qMatch]);

  const items = useMemo(() => merged.filter((c) => {
    if (lockedId) return c.id === lockedId;
    if (qMatch && !qRank.has(c.id)) return false;
    if (cat && c.category !== cat) return false;
    if (company && c.company !== company) return false;
    if (focus && !c.focus.includes(focus)) return false;
    if (onlyOpen && !c.openSource) return false;
    if (onlyFav && !favorites.includes(c.id)) return false;
    if (!matchesVerifiedFilter(factsFor(c.id), verified)) return false;
    if (price !== "any" && !c.status.includes(price)) return false;
    if (accessType !== "any" && !c.access.includes(accessType as never)) return false;
    return true;
  }).sort((a, b) => (qMatch ? (qRank.get(a.id) ?? 0) - (qRank.get(b.id) ?? 0) : 0)), [merged, qMatch, qRank, cat, company, focus, onlyOpen, onlyFav, favorites, price, accessType, lockedId, verified]);

  const clearFilters = () => {
    setQ(""); setCat(null); setCompany(null); setFocus(null); setOnlyOpen(false); setOnlyFav(false); setPrice("any"); setAccessType("any"); setVerified("any");
  };

  const active = merged.find((c) => c.id === detail);

  return (
    <div>
      <PageHeader eyebrow="Ecossistema" title="Catálogo de IAs" description="Plataformas, ferramentas e modelos com links oficiais, especialidades e perfil de uso." />
      <div className="mx-auto max-w-7xl px-6 py-8">
        {lockedId && (() => {
          const it = merged.find((m) => m.id === lockedId);
          return (
            <div className="mb-4 flex flex-wrap items-center gap-3 rounded-xl border border-primary/40 bg-primary/5 px-4 py-2 text-sm">
              <span className="text-xs uppercase tracking-[0.18em] text-primary"><T>Filtro fixado</T></span>
              <span className="font-medium">{it?.name ?? lockedId}</span>
              <button
                onClick={() => setLockedId(null)}
                className="ml-auto rounded-full border border-primary/40 px-3 py-1 text-[11px] text-primary hover:bg-primary/10"
              >
                <T>Ver todas as IAs</T>
              </button>
            </div>
          );
        })()}
        <div className="mb-6 rounded-2xl border border-border bg-card/60 p-4 backdrop-blur">
          <div className="relative mb-3">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input type="search" aria-label={tPh} placeholder={tPh} value={q} onChange={(e) => setQ(e.target.value)} className="pl-9" />
          </div>
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-muted-foreground"><T>Ou busque pelo que quer fazer:</T></span>
            {TASK_EXAMPLES.map((ex) => (
              <button key={ex} type="button" onClick={() => setQ(ex)} className={`min-h-[32px] rounded-full border px-3 py-1 transition hover:border-primary/60 ${q === ex ? "border-primary bg-primary/10 text-primary" : "border-border"}`}>
                <T>{ex}</T>
              </button>
            ))}
          </div>
          {qMatch && qMatch.tasks.length > 0 && (
            <p className="mb-3 text-xs text-muted-foreground" role="status">
              <T>Mostrando IAs para:</T> <span className="font-medium text-foreground"><T>{qMatch.tasks.map((t) => t.label).join(" · ")}</T></span>
            </p>
          )}
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            <Select value={cat ?? "__all"} onValueChange={(v) => setCat(v === "__all" ? null : v)}>
              <SelectTrigger className="h-9 text-xs" aria-label="Filtrar por categoria"><SelectValue placeholder={tAllCat} /></SelectTrigger>
              <SelectContent className="max-h-72">
                <SelectItem value="__all">{tAllCat}</SelectItem>
                {dynCategories.map((c) => <SelectItem key={c} value={c}><T>{c}</T></SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={focus ?? "__all"} onValueChange={(v) => setFocus(v === "__all" ? null : (v as Focus))}>
              <SelectTrigger className="h-9 text-xs" aria-label="Filtrar por foco"><SelectValue placeholder={tAllFoc} /></SelectTrigger>
              <SelectContent className="max-h-72">
                <SelectItem value="__all">{tAllFoc}</SelectItem>
                {allFocus.map((f) => <SelectItem key={f} value={f}><T>{f}</T></SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={company ?? "__all"} onValueChange={(v) => setCompany(v === "__all" ? null : v)}>
              <SelectTrigger className="h-9 text-xs" aria-label="Filtrar por empresa"><SelectValue placeholder={tAllCo} /></SelectTrigger>
              <SelectContent className="max-h-72">
                <SelectItem value="__all">{tAllCo}</SelectItem>
                {dynCompanies.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={price} onValueChange={(v) => setPrice(v as typeof price)}>
              <SelectTrigger className="h-9 text-xs" aria-label="Filtrar por preço"><SelectValue placeholder={tAllPrice} /></SelectTrigger>
              <SelectContent>
                <SelectItem value="any">{tAllPrice}</SelectItem>
                <SelectItem value="gratuita"><T>Gratuita</T></SelectItem>
                <SelectItem value="freemium"><T>Freemium</T></SelectItem>
                <SelectItem value="paga"><T>Paga</T></SelectItem>
              </SelectContent>
            </Select>
            <Select value={accessType} onValueChange={(v) => setAccessType(v as typeof accessType)}>
              <SelectTrigger className="h-9 text-xs" aria-label="Filtrar por acesso"><SelectValue placeholder={tAllAccess} /></SelectTrigger>
              <SelectContent>
                <SelectItem value="any">{tAllAccess}</SelectItem>
                <SelectItem value="web"><T>Site</T></SelectItem>
                <SelectItem value="api">API</SelectItem>
                <SelectItem value="open-source"><T>Código aberto</T></SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-4 text-xs">
            <label className="flex items-center gap-2">
              <span className="sr-only"><T>Dados conferidos na fonte oficial</T></span>
              <select value={verified} onChange={(e) => setVerified(e.target.value as VerifiedFilter)} className="rounded-md border border-border bg-background px-2 py-1 text-xs">
                <option value="any">{tVerifiedAny}</option>
                <option value="conferido">{tVerifiedAll}</option>
                <option value="gratuito">{tVerifiedFree}</option>
                <option value="portugues">{tVerifiedPt}</option>
                <option value="13anos">{tVerified13}</option>
              </select>
            </label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={onlyOpen} onChange={(e) => setOnlyOpen(e.target.checked)} /> <T>Open-source</T></label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={onlyFav} onChange={(e) => setOnlyFav(e.target.checked)} /> <T>Favoritos</T></label>
            <button type="button" data-testid="toggle-curado" aria-pressed={includeDiscovered} onClick={() => setIncludeDiscovered(!includeDiscovered)} className={includeDiscovered ? "inline-flex items-center gap-1.5 rounded-lg border border-primary bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary transition-colors" : "inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"}>{includeDiscovered ? "Curado + Descobertas" : "Só Curado (verificado)"}</button>
            {(cat || focus || company || price !== "any" || accessType !== "any" || onlyOpen || onlyFav || q || verified !== "any") && (
              <button
                onClick={() => { setCat(null); setFocus(null); setCompany(null); setPrice("any"); setAccessType("any"); setOnlyOpen(false); setOnlyFav(false); setQ(""); setVerified("any"); }}
                className="ml-auto rounded-full border border-border px-3 py-1 text-[11px] hover:border-primary/60"
              >
                <T>Limpar filtros</T>
              </button>
            )}
          </div>
        </div>

        {items.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground" role="status">
            <p>{tEmpty}</p>
            <p className="mt-2"><T>Tente uma destas buscas:</T></p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {TASK_EXAMPLES.slice(0, 3).map((ex) => (
                <button key={ex} type="button" onClick={() => { clearFilters(); setQ(ex); }} className="rounded-full border border-border px-3 py-1 text-xs text-foreground hover:border-primary/60">
                  <T>{ex}</T>
                </button>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs">
              <button type="button" onClick={clearFilters} className="text-primary hover:underline"><T>Limpar filtros</T></button>
              <Link to="/explorador" className="text-primary hover:underline"><T>Qual IA é ideal pra mim?</T> →</Link>
              <Link to="/explorar" className="text-primary hover:underline"><T>Explorar tudo</T> →</Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {items.map((c) => {
              const isFav = favorites.includes(c.id);
              const isCmp = compare.includes(c.id);
              const voted = !!votes[c.id];
              return (
                <article key={c.id} className="group relative flex flex-col rounded-2xl border border-border bg-card p-5 transition hover:border-primary/60 hover:shadow-elegant">
                  <div className="flex min-w-0 items-start justify-between gap-2">
                    <div className="flex items-start gap-3">
                      <AILogo url={c.officialUrl} name={c.name} />
                      <div>
                        <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{c.company}</div>
                        <h3 data-no-translate className="font-display text-lg font-semibold">{c.name}</h3>
                      </div>
                    </div>
                    <button aria-label="Favoritar" onClick={() => toggleFavorite(c.id)} className={`rounded-md p-1.5 transition ${isFav ? "text-primary" : "text-muted-foreground hover:text-primary"}`}><Heart className="h-4 w-4" fill={isFav ? "currentColor" : "none"} /></button>
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground"><T>{c.category}</T> · <T>{c.specialty}</T></div>
                  <p className="mt-3 text-sm text-muted-foreground"><T>{c.description}</T></p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {c.status.map((s) => <span key={s} className="rounded bg-accent px-1.5 py-0.5 text-[10px] text-accent-foreground"><T>{s}</T></span>)}
                    {factsFor(c.id) && (
                      <span className="inline-flex items-center gap-1 rounded border border-emerald-500/40 px-1.5 py-0.5 text-[10px] text-emerald-700 dark:text-emerald-400">
                        <CalendarCheck className="h-3 w-3" aria-hidden="true" /> <T>Dados conferidos</T>
                      </span>
                    )}
                  </div>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => setDetail(c.id)} className="text-xs font-medium text-primary hover:underline">{tDetails}</button>
                      <button
                        onClick={() => toggleVote(c.id)}
                        aria-pressed={voted}
                        aria-label={voted ? "Remover voto" : "Marcar como útil"}
                        className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] transition ${voted ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"}`}
                      >
                        <ThumbsUp className="h-3 w-3" /> <T>{voted ? "Útil" : "Útil?"}</T>
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      <button onClick={() => toggleCompare(c.id)} className={`rounded-md border px-2 py-1 text-[11px] transition ${isCmp ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary/60"}`}>
                        <GitCompare className="mr-1 inline h-3 w-3" />{isCmp ? tInCompare : tCompare}
                      </button>
                      <a href={c.officialUrl} target="_blank" rel="noreferrer" className="rounded-md border border-border px-2 py-1 text-[11px] hover:border-primary/60"><ExternalLink className="mr-1 inline h-3 w-3" /><T>Site</T></a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <Dialog open={!!active} onOpenChange={(o) => !o && setDetail(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {active && (
            <div>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <AILogo url={active.officialUrl} name={active.name} size={44} />
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{active.company}</div>
                    <DialogTitle data-no-translate className="font-display text-2xl">{active.name}</DialogTitle>
                  </div>
                </div>
              </DialogHeader>
              <div className="mt-2 text-sm text-muted-foreground"><T>{active.category}</T> · <T>{active.specialty}</T></div>
              <p className="mt-3 text-sm"><T>{active.description}</T></p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 text-sm">
                <Block title="Funcionalidades" items={active.features} />
                <Block title="Pontos fortes" items={active.strengths} />
                <Block title="Limitações" items={active.limitations} />
                <Block title="Top casos de uso" items={active.useCases} highlight />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg border border-border bg-muted/40 p-3"><div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground"><T>Perfil ideal</T></div><div className="mt-1"><T>{active.idealUser}</T></div></div>
                <div className="rounded-lg border border-border bg-muted/40 p-3"><div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground"><T>Acesso</T></div><div className="mt-1"><T>{active.access.join(", ")}</T></div></div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {active.id === "hermes-agent" && <Button asChild size="sm"><Link to="/hermes"><BookOpen className="h-4 w-4" /><T>Guia de instalação e uso</T></Link></Button>}
                <a href={active.officialUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-md bg-gradient-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"><ExternalLink className="h-3 w-3" /><T>Site oficial</T></a>
                {active.docsUrl && <a href={active.docsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-xs"><BookOpen className="h-3 w-3" /><T>Documentação</T></a>}
              </div>
              <div className="mt-5">
                <YoutubeVideos query={`${active.name} ${active.company}`} />
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Block({ title, items, highlight }: { title: string; items: string[]; highlight?: boolean }) {
  return (
    <div className={`rounded-lg border p-3 ${highlight ? "border-primary/40 bg-primary/5" : "border-border"}`}>
      <div className={`text-[10px] uppercase tracking-[0.18em] ${highlight ? "text-primary" : "text-muted-foreground"}`}><T>{title}</T></div>
      <ul className="mt-1 space-y-0.5 text-xs">{items.map((i) => <li key={i}>· <T>{i}</T></li>)}</ul>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className={`rounded-full border px-3 py-1 text-xs transition ${active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary/40"}`}>{children}</button>
  );
}

function AILogo({ name, size = 36 }: { url?: string; name: string; size?: number }) {
  const initial = name.trim().charAt(0).toUpperCase() || "?";
  return (
    <div
      className="grid shrink-0 place-items-center rounded-lg bg-gradient-primary font-semibold text-primary-foreground"
      style={{ width: size, height: size, fontSize: size * 0.45 }}
      aria-hidden
    >
      {initial}
    </div>
  );
}
