import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Youtube } from "lucide-react";
import { matchVideos, useVideos, type AtlasVideo } from "@/lib/videos";
import { VideoPlayer, VideoThumbButton } from "@/components/VideoPlayer";

interface YoutubeVideosProps {
  query?: string;
  title?: string;
  limit?: number;
}

/**
 * Player de vídeos integrado (restaurado): recomenda vídeos do acervo local
 * (public/data/videos.json, canais de IA + linha do tempo) e reproduz dentro
 * do app com youtube-nocookie. Sem servidor, sem chave de API.
 */
export function YoutubeVideos({ query = "", limit = 6 }: YoutubeVideosProps) {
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
