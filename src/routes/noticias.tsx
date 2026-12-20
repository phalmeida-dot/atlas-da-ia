import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { NewsFeed } from "@/components/NewsFeed";
import { Search, Newspaper, Youtube, Globe2 } from "lucide-react";

export const Route = createFileRoute("/noticias")({
  head: () => ({
    meta: [
      { title: "Notícias de IA em tempo real — Atlas da IA" },
      { name: "description", content: "Feed ao vivo com as últimas notícias e vídeos sobre inteligência artificial, agregados de MIT Tech Review, The Verge, TechCrunch, VentureBeat, YouTube e mais." },
      { property: "og:title", content: "Notícias de IA — Atlas da IA" },
      { property: "og:description", content: "As últimas notícias de IA em um só lugar, atualizadas ao vivo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

type Tab = "all" | "article" | "video";

function Page() {
  const [tab, setTab] = useState<Tab>("all");
  const [q, setQ] = useState("");
  const tabs: { id: Tab; label: string; icon: typeof Newspaper }[] = [
    { id: "all", label: "Tudo", icon: Globe2 },
    { id: "article", label: "Artigos", icon: Newspaper },
    { id: "video", label: "Vídeos", icon: Youtube },
  ];

  return (
    <div className="min-h-screen">
      <PageHeader
        eyebrow="Ao vivo"
        title="Notícias de IA"
        description="Agregamos as fontes mais relevantes de notícias e vídeos sobre inteligência artificial — atualizado a cada 15 minutos."
      />
      <section className="mx-auto max-w-6xl px-4 pb-16 md:px-6">
        <div className="mb-5 flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-card/60 p-2 backdrop-blur">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm transition ${active ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-muted"}`}
              >
                <Icon className="h-4 w-4" /> {t.label}
              </button>
            );
          })}
          <div className="ml-auto flex flex-1 items-center gap-2 rounded-xl border border-border bg-background/60 px-3 py-2 sm:max-w-sm">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="Buscar por tópico, empresa, modelo…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              aria-label="Buscar notícias"
            />
          </div>
        </div>

        <NewsFeed kind={tab} query={q} limit={60} />

        <p className="mt-6 text-xs text-muted-foreground">
          Fontes: MIT Technology Review, The Verge, TechCrunch, VentureBeat, Ars Technica, Wired, Google AI Blog, OpenAI, canais do YouTube (Two Minute Papers, AI Explained, Yannic Kilcher, Matt Wolfe). Conteúdo pertence às respectivas fontes; links levam para o original.
        </p>
      </section>
    </div>
  );
}
