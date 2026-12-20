import { useState, useMemo } from "react";
import { Newspaper, ExternalLink, Search, CloudCheck } from "lucide-react";
import { useNewsFeedData } from "@/lib/discovered";
import { formatBrDate } from "@/lib/data-repo";

export function NewsFeed({ limit, compact, kind: _kind, query: externalQuery }: { limit?: number; compact?: boolean; kind?: string; query?: string }) {
  const { data, isLoading } = useNewsFeedData();
  const [query, setQuery] = useState(externalQuery ?? "");
  const [sourceFilter, setSourceFilter] = useState<string>("all");

  const items = data?.items ?? [];
  const sources = useMemo(
    () => Array.from(new Set(items.map((i) => i.source).filter(Boolean) as string[])).sort(),
    [items]
  );

  const filtered = useMemo(() => {
    const q = (externalQuery !== undefined ? externalQuery : query).trim().toLowerCase();
    return items
      .filter((item) => {
        if (sourceFilter !== "all" && item.source !== sourceFilter) return false;
        if (!q) return true;
        return `${item.title} ${item.summary ?? ""} ${item.source ?? ""}`.toLowerCase().includes(q);
      })
      .slice(0, limit ?? 60);
  }, [items, query, sourceFilter, limit]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <CloudCheck className="h-3.5 w-3.5 text-emerald-500" />
          <span>Feeds oficiais verificados · Atualizado em {formatBrDate(data?.updatedAt)}</span>
        </div>
        {!limit && !compact && (
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filtrar notícias..."
                className="h-8 rounded-lg border border-border bg-card pl-8 pr-3 text-xs text-foreground outline-none focus:border-primary"
              />
            </div>
            <select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              className="h-8 rounded-lg border border-border bg-card px-2.5 text-xs text-foreground outline-none focus:border-primary"
            >
              <option value="all">Todas as fontes ({items.length})</option>
              {sources.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="rounded-xl border border-border/60 bg-card/40 p-6 text-center text-sm text-muted-foreground">
          Carregando notícias...
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-border/60 bg-card/40 p-6 text-center text-sm text-muted-foreground">
          Nenhuma notícia encontrada para esse filtro.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {filtered.map((item, idx) => (
            <a
              key={`${item.link}-${idx}`}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-border/70 bg-card/70 p-4 transition-colors hover:border-primary/40 hover:bg-card"
            >
              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1 font-medium text-primary">
                    <Newspaper className="h-3 w-3" />
                    {item.source || "Fonte oficial"}
                  </span>
                  {(item.pubDate || item.publishedAt) && (
                    <span>{String(item.pubDate || item.publishedAt).slice(0, 16)}</span>
                  )}
                </div>
                <h3 className="text-sm font-semibold leading-snug text-foreground group-hover:text-primary">
                  {item.title}
                </h3>
                {item.summary && (
                  <p className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">{item.summary}</p>
                )}
              </div>
              <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground group-hover:text-primary">
                Ler na fonte oficial <ExternalLink className="h-3 w-3" />
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default NewsFeed;
