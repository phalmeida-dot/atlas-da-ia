import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Youtube } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { VideoPlayer, VideoThumbButton } from "@/components/VideoPlayer";
import { formatVideoDate, useVideos, type AtlasVideo } from "@/lib/videos";

export const Route = createFileRoute("/videos")({
  head: () => ({
    meta: [
      { title: "Vídeos de IA — Atlas da IA" },
      { name: "description", content: "Player integrado com vídeos de canais de IA: Two Minute Papers, AI Explained, Yannic Kilcher e Matt Wolfe." },
    ],
  }),
  component: Page,
});

function Page() {
  const { data, isLoading } = useVideos();
  const items = data?.items ?? [];
  const [channel, setChannel] = useState<string>("all");
  const [q, setQ] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [started, setStarted] = useState(false);

  const channels = useMemo(() => Array.from(new Set(items.map((v) => v.channel))), [items]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return items.filter((v) => {
      if (channel !== "all" && v.channel !== channel) return false;
      if (!needle) return true;
      return (v.title + " " + v.channel).toLowerCase().includes(needle);
    });
  }, [items, channel, q]);

  const active: AtlasVideo | undefined = items.find((v) => v.videoId === activeId) ?? filtered[0] ?? items[0];

  const select = (v: AtlasVideo) => {
    setActiveId(v.videoId);
    setStarted(true);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      <PageHeader
        eyebrow="Assistir"
        title="Vídeos de IA"
        description="Player integrado com os vídeos recentes de canais de IA. A reprodução acontece dentro do próprio app e precisa de internet."
      />

      {isLoading ? (
        <div className="rounded-xl border border-border/60 bg-card/40 p-6 text-center text-sm text-muted-foreground">Carregando vídeos…</div>
      ) : !active ? (
        <div className="rounded-xl border border-border/60 bg-card/40 p-6 text-center text-sm text-muted-foreground">Nenhum vídeo no acervo.</div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <VideoPlayer key={active.videoId + String(started)} video={active} autoStart={started} />
          </div>

          <div className="min-w-0 space-y-3">
            <div className="flex items-center gap-2 rounded-lg border border-border bg-card/70 px-3 py-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Buscar vídeo…"
                aria-label="Buscar vídeo"
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["all", ...channels].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setChannel(c)}
                  className={
                    "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition " +
                    (channel === c ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:text-foreground")
                  }
                >
                  {c !== "all" && <Youtube className="h-3 w-3" />}
                  {c === "all" ? "Todos (" + items.length + ")" : c}
                </button>
              ))}
            </div>
            <div className="grid max-h-[70vh] gap-2 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-1">
              {filtered.map((v) => (
                <div key={v.videoId} className="min-w-0">
                  <VideoThumbButton video={v} active={v.videoId === active.videoId} onSelect={select} />
                  {v.published && <p className="mt-0.5 pl-1 text-[10px] text-muted-foreground">{formatVideoDate(v.published)}</p>}
                </div>
              ))}
              {filtered.length === 0 && (
                <p className="text-xs text-muted-foreground">Nenhum vídeo encontrado para esse filtro.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
