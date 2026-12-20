import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ExternalLink, Search, Youtube } from "lucide-react";
import {
  formatViews,
  matchVideos,
  toAtlasVideo,
  useVideos,
  useVideosByAi,
  videosForAi,
  videoYear,
  youtubeSearchUrl,
  type AiSpecificVideo,
  type AtlasVideo,
} from "@/lib/videos";
import { VideoPlayer, VideoThumbButton } from "@/components/VideoPlayer";

interface YoutubeVideosProps {
  query?: string;
  title?: string;
  limit?: number;
  /** Id (slug) da IA: quando informado, mostra SOMENTE vídeos específicos dela. */
  aiId?: string;
  /** Nome da IA (usado no título e no link de busca quando não há vídeo específico). */
  aiName?: string;
  /** Lista de ferramentas (página /uso): mostra vídeos específicos dessas IAs. */
  aiNames?: string[];
}

function metaLine(v: AiSpecificVideo): string {
  return [v.channel, v.duration ? "⏱ " + v.duration : "", videoYear(v), formatViews(v.views)].filter(Boolean).join(" · ");
}

function SpecificList({
  videos,
  heading,
  groups,
}: {
  videos: AiSpecificVideo[];
  heading: string;
  groups?: { label: string; ids: Set<string> }[];
}) {
  const [activeId, setActiveId] = useState<string | null>(null);
  useEffect(() => {
    setActiveId(null);
  }, [videos]);
  const active = videos.find((v) => v.videoId === activeId) ?? videos[0];
  if (!active) return null;
  const labelOf = (id: string) => groups?.find((g) => g.ids.has(id))?.label;
  return (
    <div className="rounded-xl border border-border bg-muted/30 p-3" data-testid="videos-especificos">
      <div className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
        <Youtube className="h-3.5 w-3.5 text-rose-500" /> {heading}
      </div>
      <div data-testid="video-ativo" data-video-id={active.videoId}>
        <VideoPlayer video={toAtlasVideo(active)} />
      </div>
      <p className="-mt-1 mb-2 text-[11px] text-muted-foreground" data-testid="video-meta">
        {metaLine(active)}
      </p>
      {videos.length > 1 && (
        <ul className="mt-2 grid gap-2 sm:grid-cols-3">
          {videos.map((v) => (
            <li key={v.videoId} data-testid="video-especifico" data-video-id={v.videoId} data-video-title={v.title}>
              <VideoThumbButton video={toAtlasVideo(v)} active={v.videoId === active.videoId} onSelect={() => setActiveId(v.videoId)} />
              <p className="mt-0.5 px-1 text-[10px] text-muted-foreground">
                {labelOf(v.videoId) ? <span className="font-medium text-primary">{labelOf(v.videoId)} · </span> : null}
                {[v.duration, videoYear(v), formatViews(v.views)].filter(Boolean).join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      )}
      {videos.length === 1 && (
        <span className="hidden" data-testid="video-especifico" data-video-id={active.videoId} data-video-title={active.title} />
      )}
    </div>
  );
}

function EmptySpecific({ name }: { name: string }) {
  return (
    <div className="rounded-xl border border-border bg-muted/30 p-3" data-testid="videos-especificos-vazio">
      <div className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
        <Youtube className="h-3.5 w-3.5 text-rose-500" /> Vídeos sobre {name}
      </div>
      <div className="rounded-lg border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
        Ainda não há vídeos específicos de <span className="font-medium text-foreground">{name}</span> no acervo.{" "}
        <a
          href={youtubeSearchUrl(name)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
        >
          <Search className="h-3 w-3" /> Buscar “{name}” no YouTube <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}

/** Vídeos específicos de uma IA (ficha /ia/$slug e modal do catálogo). */
function AiSpecificVideos({ aiId, aiName }: { aiId?: string; aiName?: string }) {
  const { data, isLoading } = useVideosByAi();
  const videos = useMemo(() => videosForAi(data, aiId, aiName).slice(0, 3), [data, aiId, aiName]);
  const name = aiName || (aiId && data?.byAi?.[aiId]?.name) || "esta IA";
  if (isLoading) {
    return <div className="flex h-24 items-center justify-center rounded-xl border border-border text-xs text-muted-foreground">Carregando vídeos…</div>;
  }
  if (videos.length === 0) return <EmptySpecific name={name} />;
  return <SpecificList videos={videos} heading={"Vídeos sobre " + name} />;
}

/** Vídeos específicos das ferramentas citadas em um caso de uso (/uso). */
function ToolsSpecificVideos({ tools, query }: { tools: string[]; query: string }) {
  const { data, isLoading } = useVideosByAi();
  const { videos, groups } = useMemo(() => {
    const out: AiSpecificVideo[] = [];
    const gs: { label: string; ids: Set<string> }[] = [];
    const seen = new Set<string>();
    for (const t of tools) {
      const list = videosForAi(data, undefined, t.replace(/\s*\([^)]*\)\s*/g, " ").trim()).slice(0, 2);
      const ids = new Set<string>();
      for (const v of list) {
        if (seen.has(v.videoId)) continue;
        seen.add(v.videoId);
        ids.add(v.videoId);
        out.push(v);
      }
      if (ids.size) gs.push({ label: t, ids });
    }
    return { videos: out.slice(0, 6), groups: gs };
  }, [data, tools]);
  if (isLoading) {
    return <div className="flex h-24 items-center justify-center rounded-xl border border-border text-xs text-muted-foreground">Carregando vídeos…</div>;
  }
  if (videos.length === 0) return <EmptySpecific name={query || tools[0] || "este tema"} />;
  return <SpecificList videos={videos} heading="Vídeos das ferramentas citadas" groups={groups} />;
}

/**
 * Sem aiId/aiNames: recomenda vídeos do acervo geral (public/data/videos.json).
 * Com aiId/aiName: mostra exclusivamente vídeos específicos daquela IA.
 */
export function YoutubeVideos({ query = "", limit = 6, aiId, aiName, aiNames }: YoutubeVideosProps) {
  if (aiId || aiName) return <AiSpecificVideos aiId={aiId} aiName={aiName} />;
  if (aiNames && aiNames.length > 0) return <ToolsSpecificVideos tools={aiNames} query={query} />;
  return <GeneralVideos query={query} limit={limit} />;
}

function GeneralVideos({ query = "", limit = 6 }: { query?: string; limit?: number }) {
  const { data, isLoading } = useVideos();
  const all = data?.items ?? [];
  const related = useMemo(() => matchVideos(all, query, limit), [all, query, limit]);
  const fallback = related.length === 0;
  const videos = fallback ? all.filter((v) => !v.curated).slice(0, Math.min(limit, 4)) : related;
  const [activeId, setActiveId] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);

  const active: AtlasVideo | undefined = videos.find((v) => v.videoId === activeId) ?? videos[0];
  const visible = expanded ? videos : videos.slice(0, 3);

  return (
    <div className="rounded-xl border border-border bg-muted/30 p-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          <Youtube className="h-3.5 w-3.5 text-rose-500" /> Vídeos recomendados
        </div>
        {videos.length > 3 && (
          <button
            type="button"
            onClick={() => setExpanded((c) => !c)}
            className="text-[10px] text-muted-foreground hover:text-primary"
          >
            {expanded ? "Mostrar menos" : "Ver mais vídeos"}
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="flex h-32 items-center justify-center text-xs text-muted-foreground">Carregando vídeos…</div>
      ) : !active ? (
        <div className="rounded-lg border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
          Nenhum vídeo disponível no acervo agora.{" "}
          <Link to="/videos" className="font-medium text-primary hover:underline">Abrir Vídeos</Link>
        </div>
      ) : (
        <>
          {fallback && query && (
            <p className="mb-2 text-[11px] text-muted-foreground">
              Sem vídeo específico para “{query}” no acervo; veja os vídeos recentes dos canais de IA.
            </p>
          )}
          <VideoPlayer video={active} />
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {visible.map((v) => (
              <VideoThumbButton key={v.videoId} video={v} active={v.videoId === active.videoId} onSelect={(x) => setActiveId(x.videoId)} />
            ))}
          </div>
          <div className="mt-2 text-right">
            <Link to="/videos" className="text-[11px] font-medium text-primary hover:underline">
              Ver todos os vídeos →
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default YoutubeVideos;
