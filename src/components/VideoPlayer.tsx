import { useEffect, useState } from "react";
import { Play, Youtube, ExternalLink } from "lucide-react";
import { embedUrl, thumbnailUrl, type AtlasVideo } from "@/lib/videos";

interface VideoPlayerProps {
  video: AtlasVideo;
  /** Começa já com o iframe carregado (usado na página /videos após clique). */
  autoStart?: boolean;
  className?: string;
}

/**
 * Player integrado: mostra a miniatura e, ao clicar, carrega o player do
 * YouTube (modo de privacidade youtube-nocookie) dentro do próprio app.
 * Funciona em Web/PWA, Electron e Capacitor (todos com acesso à internet).
 */
export function VideoPlayer({ video, autoStart = false, className }: VideoPlayerProps) {
  const [playing, setPlaying] = useState(autoStart);
  const [online, setOnline] = useState(true);

  useEffect(() => {
    setPlaying(autoStart);
  }, [video.videoId, autoStart]);

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  return (
    <div className={className}>
      <div className="overflow-hidden rounded-xl border border-border bg-black">
        <div className="relative aspect-video w-full">
          {playing ? (
            <iframe
              key={video.videoId}
              src={embedUrl(video.videoId, true)}
              title={"Vídeo: " + video.title}
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={"Reproduzir: " + video.title}
              className="group absolute inset-0 h-full w-full"
            >
              <img
                src={thumbnailUrl(video.videoId)}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover opacity-90 transition group-hover:opacity-100"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-rose-600/95 text-white shadow-lg transition group-hover:scale-105">
                  <Play className="ml-0.5 h-6 w-6 fill-current" />
                </span>
              </span>
            </button>
          )}
        </div>
      </div>
      <div className="mt-2 flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-sm font-semibold leading-snug text-foreground">{video.title}</p>
          <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
            <Youtube className="h-3 w-3 text-rose-500" /> {video.channel}
          </p>
        </div>
        <a
          href={video.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-primary"
        >
          Abrir no YouTube <ExternalLink className="h-3 w-3" />
        </a>
      </div>
      {!online && (
        <p className="mt-1 text-[11px] text-amber-600 dark:text-amber-400">
          Sem internet: o vídeo precisa de conexão para ser reproduzido.
        </p>
      )}
    </div>
  );
}

interface VideoThumbButtonProps {
  video: AtlasVideo;
  active?: boolean;
  onSelect: (video: AtlasVideo) => void;
}

export function VideoThumbButton({ video, active = false, onSelect }: VideoThumbButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(video)}
      aria-pressed={active}
      className={
        "group flex w-full gap-2 rounded-lg border p-1.5 text-left transition " +
        (active ? "border-primary bg-primary/10" : "border-border bg-background hover:border-primary/60")
      }
    >
      <span className="relative aspect-video w-24 shrink-0 overflow-hidden rounded bg-black sm:w-20">
        <img src={thumbnailUrl(video.videoId)} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
        <span className="absolute inset-0 flex items-center justify-center">
          <Play className="h-4 w-4 fill-white text-white drop-shadow" />
        </span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="line-clamp-2 block text-[11px] font-medium leading-snug text-foreground">{video.title}</span>
        <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">{video.channel}</span>
      </span>
    </button>
  );
}
