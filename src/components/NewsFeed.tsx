import { useState, useMemo } from "react";
import { Newspaper, ExternalLink, Search, CloudCheck, Youtube, Play } from "lucide-react";
import { useNewsFeedData } from "@/lib/discovered";
import { formatBrDate } from "@/lib/data-repo";
import { useVideos, type AtlasVideo } from "@/lib/videos";
import { VideoPlayer, VideoThumbButton } from "@/components/VideoPlayer";

type NewsItem = {
  title: string;
  link: string;
  source?: string;
  kind?: string;
  videoId?: string | null;
  published?: string;
  pubDate?: string;
  publishedAt?: string;
  summary?: string;
};

function VideosTab({ query, limit }: { query: string; limit: number }) {
  const { data, isLoading } = useVideos();
  const all = data?.items ?? [];
  const needle = query.trim().toLowerCase();
  const videos = all
    .filter((v) => !needle || (v.title + " " + v.channel).toLowerCase().includes(needle))
    .slice(0, limit);
  const [activeId, setActiveId] = useState<string | null>(null);
  const active: AtlasVideo | undefined = videos.find((v) => v.videoId === activeId) ?? videos[0];

  if (isLoading) {
    return <div className="rounded-xl border border-border/60 bg-card/40 p-6 text-center text-sm text-muted-foreground">Carregando vídeos…</div>;
  }
  if (!active) {
    return <div className="rounded-xl border border-border/60 bg-card/40 p-6 text-center text-sm text-muted-foreground">Nenhum vídeo encontrado.</div>;
  }
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <div className="min-w-0">
        <VideoPlayer video={active} />
      </div>
      <div className="grid max-h-[60vh] min-w-0 gap-2 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-1">
        {videos.map((v) => (
          <VideoThumbButton key={v.videoId} video={v} active={v.videoId === active.videoId} onSelect={(x) => setActiveId(x.videoId)} />
        ))}
      </div>
    </div>
  );
}

export function NewsFeed({ limit, compact, kind = "all", query: externalQuery }: { limit?: number; compact?: boolean; kind?: string; query?: string }) {
  const { data, isLoading } = useNewsFeedData();
  const [query, setQuery] = useState(externalQuery ?? "");
  const [sourceFilter, setSourceFilter] = useState<string>("all");

  const items = (data?.items ?? []) as NewsItem[];
  const sources = useMemo(
    () => Array.from(new Set(items.map((i) => i.source).filter(Boolean) as string[])).sort(),
    [items]
  );

  const effectiveQuery = externalQuery !== undefined ? externalQuery : query;

  const filtered = useMemo(() => {
    const q = effectiveQuery.trim().toLowerCase();
    return items
      .filter((item) => {
        if (kind === "article" && item.kind === "video") return false;
        if (kind === "video" && item.kind !== "video") return false;
        if (sourceFilter !== "all" && item.source !== sourceFilter) return false;
        if (!q) return true;
        return (item.title + " " + (item.summary ?? "") + " " + (item.source ?? "")).toLowerCase().includes(q);
      })
      .slice(0, limit ?? 60);
  }, [items, effectiveQuery, sourceFilter, limit, kind]);

  if (kind === "video" && !compact) {
    return <VideosTab query={effectiveQuery} limit={limit ?? 60} />;
  }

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
          {filtered.map((item, idx) => {
            const isVideo = item.kind === "video" && !!item.videoId;
            return (
              <a
                key={item.link + "-" + idx}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-border/70 bg-card/70 transition-colors hover:border-primary/40 hover:bg-card"
              >
                {isVideo && (
                  <span className="relative block aspect-video w-full overflow-hidden bg-black">
                    <img
                      src={"https://i.ytimg.com/vi/" + item.videoId + "/mqdefault.jpg"}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover opacity-90"
                    />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <Play className="h-8 w-8 fill-white text-white drop-shadow" />
                    </span>
                  </span>
                )}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1 font-medium text-primary">
                        {isVideo ? <Youtube className="h-3 w-3 text-rose-500" /> : <Newspaper className="h-3 w-3" />}
                        {item.source || "Fonte oficial"}
                      </span>
                      {(item.published || item.pubDate || item.publishedAt) && (
                        <span>{String(item.published || item.pubDate || item.publishedAt).slice(0, 10)}</span>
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
                </div>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default NewsFeed;
