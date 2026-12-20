import { useMemo, useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Input } from "@/components/ui/input";
import { glossary } from "@/data/glossary";
import { fundamentals } from "@/data/fundamentals";
import { timeline } from "@/data/timeline";
import { useCatalogItems } from "@/lib/use-catalog-items";
import { useT, T } from "@/lib/i18n/context";
import { searchCatalog, normalize, TASK_EXAMPLES, type Task } from "@/lib/task-search";

interface Result {
  title: string;
  subtitle: string;
  to: string;
  params?: Record<string, string>;
  kind: string;
}

export function GlobalSearch() {
  const [q, setQ] = useState("");
  const [focused, setFocused] = useState(false);
  const { items: catalogItems } = useCatalogItems();
  const tPh = useT("Busque uma IA ou o que você quer fazer (ex.: resumir um texto)");
  const tLabel = useT("Buscar no Atlas");

  const { results, tasks } = useMemo(() => {
    if (!q.trim()) return { results: [] as Result[], tasks: [] as Task[] };
    const needle = normalize(q.trim());
    const r: Result[] = [];
    const { byName, tasks, byTask } = searchCatalog(catalogItems, q);
    // Busca abre a ficha exata do item
    for (const c of byName.slice(0, 5))
      r.push({ title: c.name, subtitle: `${c.category} · ${c.company}`, to: `/ia/$slug`, params: { slug: c.id }, kind: "IA" });
    const taskLabel = tasks.map((t) => t.label).join(" · ");
    for (const c of byTask.slice(0, byName.length ? 3 : 5))
      r.push({ title: c.name, subtitle: `Indicada para: ${taskLabel} · ${c.company}`, to: `/ia/$slug`, params: { slug: c.id }, kind: "Sugestão" });
    for (const g of glossary) {
      if (normalize(g.term).includes(needle) || normalize(g.short).includes(needle))
        r.push({ title: g.term, subtitle: g.short, to: `/glossario`, kind: "Termo" });
    }
    for (const f of fundamentals) {
      if (normalize(f.title).includes(needle) || normalize(f.short).includes(needle))
        r.push({ title: f.title, subtitle: f.short, to: `/fundamentos`, kind: "Fundamento" });
    }
    for (const t of timeline) {
      if (normalize(t.title).includes(needle))
        r.push({ title: t.title, subtitle: `Linha do tempo · ${t.year}`, to: `/timeline`, kind: "Marco" });
    }
    return { results: r.slice(0, 9), tasks };
  }, [q, catalogItems]);

  const showPanel = q.trim().length > 0 && focused;

  return (
    <div
      className="relative w-full max-w-md"
      role="search"
      onFocus={() => setFocused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false); }}
      onKeyDown={(e) => { if (e.key === "Escape") { setQ(""); } }}
    >
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
      <Input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={tPh}
        aria-label={tLabel}
        className="pl-9"
      />
      <div className="sr-only" role="status" aria-live="polite">
        {q.trim() ? (results.length ? `${results.length} resultados` : "Nenhum resultado") : ""}
      </div>
      {showPanel && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-border bg-popover shadow-elegant">
          {tasks.length > 0 && (
            <div className="border-b border-border/60 px-3 py-2 text-xs text-muted-foreground">
              <T>Entendi que você quer:</T> <span className="font-medium text-foreground"><T>{tasks.map((t) => t.label).join(" · ")}</T></span>
            </div>
          )}
          {results.map((r, i) => (
            <Link
              key={i}
              to={r.to}
              params={r.params}
              onClick={() => setQ("")}
              className="flex items-center justify-between gap-3 border-b border-border/60 px-3 py-2 text-sm last:border-0 hover:bg-accent focus-visible:bg-accent focus-visible:outline-none"
            >
              <div className="min-w-0">
                <div className="font-medium"><T>{r.title}</T></div>
                <div className="truncate text-xs text-muted-foreground"><T>{r.subtitle}</T></div>
              </div>
              <div className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
                <span className="rounded-md border border-border bg-muted px-1.5 py-0.5"><T>{r.kind}</T></span>
                <ArrowRight className="h-3 w-3" aria-hidden />
              </div>
            </Link>
          ))}
          {results.length === 0 && (
            <div className="space-y-2 px-3 py-3 text-sm">
              <p className="text-muted-foreground"><T>Não encontramos nada com essas palavras. Tente descrever o que quer fazer:</T></p>
              <div className="flex flex-wrap gap-2">
                {TASK_EXAMPLES.slice(0, 3).map((ex) => (
                  <button key={ex} type="button" onClick={() => setQ(ex)} className="rounded-full border border-border px-2.5 py-1 text-xs hover:border-primary/60">
                    <T>{ex}</T>
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-4 pt-1 text-xs">
                <Link to="/explorador" onClick={() => setQ("")} className="text-primary hover:underline"><T>Qual IA é ideal pra mim?</T> →</Link>
                <Link to="/explorar" onClick={() => setQ("")} className="text-primary hover:underline"><T>Explorar tudo</T> →</Link>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
