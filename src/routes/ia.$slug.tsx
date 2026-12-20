import { createFileRoute, Link } from "@tanstack/react-router";
import { useCatalogItems } from "@/lib/use-catalog-items";
import { useAppStore } from "@/lib/app-store";
import { Heart, GitCompare, ExternalLink, BookOpen, ArrowLeft, Bell, BellOff } from "lucide-react";
import { catalog } from "@/data/catalog";
import { statusMeta } from "@/lib/verification";
import { fetchDataset } from "@/lib/data-repo";
import { mapDiscoveredAi } from "@/lib/discovered";
import { isFamilyFriendly } from "@/lib/content-policy";
import { withCanonicalCategory } from "@/data/categories";
import type { AICatalogItem } from "@/data/catalog";
import { T } from "@/lib/i18n/context";
import { YoutubeVideos } from "@/components/YoutubeVideos";
import { FactsPanel } from "@/components/FactsPanel";
import { factPriceLabel, factsFor, factsScopeFor } from "@/lib/facts";
import { pairSlug, relatedTools } from "@/lib/related";
import { breadcrumbJsonLd, toolJsonLd } from "@/lib/structured-data";

export const Route = createFileRoute("/ia/$slug")({
  // Fichas detectadas pela varredura não estão no catálogo estático: buscamos
  // a ficha no servidor para que o HTML inicial já traga o conteúdo (SEO-02).
  // Tempo-limite curto: se o banco não responder, a página segue como antes.
  loader: async ({ params, context }): Promise<{ discovered: AICatalogItem | null }> => {
    if (catalog.some((c) => c.id === params.slug)) return { discovered: null };
    // Navegando dentro do site, a lista da varredura normalmente já está em cache.
    const cached = context.queryClient.getQueryData<AICatalogItem[]>(["discovered_ais"]);
    const hit = cached?.find((c) => c.id === params.slug);
    if (hit) return { discovered: withCanonicalCategory(hit) };
    try {
      const rows = await fetchDataset<Record<string, unknown>[]>("discovered-ais.json", []);
      const data = rows.find((r) => String(r.id) === params.slug);
      if (!data) return { discovered: null };
      const item = mapDiscoveredAi(data);
      // Site family friendly: ficha com viés adulto não é exibida nem por link direto.
      if (!isFamilyFriendly(item)) return { discovered: null };
      return { discovered: withCanonicalCategory(item) };
    } catch {
      return { discovered: null };
    }
  },
  head: ({ params, loaderData }) => {
    // Fichas do catálogo estático ganham título, descrição e canonical próprios
    // já no HTML inicial; descobertas da varredura mantêm o texto genérico.
    const item = catalog.find((c) => c.id === params.slug) ?? loaderData?.discovered ?? undefined;
    const title = item ? `${item.name} (${item.company}) — Ficha da IA | Atlas da IA` : "Ficha da IA — Atlas da IA";
    const description = item
      ? `${item.specialty}. ${item.description}`.slice(0, 300)
      : "Ficha completa da ferramenta de IA com fontes, funcionalidades e estado de verificação.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: item ? description : "Funcionalidades, limitações e fontes gerais da ferramenta." },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
        ...(item
          ? [
              { "script:ld+json": toolJsonLd(item, factsFor(item.id)) },
              { "script:ld+json": breadcrumbJsonLd([{ name: "Catálogo", path: "/catalogo" }, { name: item.name, path: `/ia/${item.id}` }]) },
            ]
          : []),
      ],
      links: [{ rel: "canonical", href: `https://atlasdaia.com/ia/${params.slug}` }],
    };
  },
  component: Page,
});

function Page() {
  const { slug } = Route.useParams();
  const { items, isLoading } = useCatalogItems();
  const { favorites, toggleFavorite, compare, toggleCompare, follows, toggleFollow } = useAppStore();
  const { discovered } = Route.useLoaderData();
  const item = items.find((c) => c.id === slug) ?? discovered ?? undefined;

  if (isLoading && !item) {
    return <div role="status" aria-live="polite" className="mx-auto max-w-4xl px-6 py-16 text-center text-sm text-muted-foreground"><T>Carregando…</T></div>;
  }
  if (!item) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-16 text-center">
        <h1 className="font-display text-2xl font-semibold"><T>IA não encontrada</T></h1>
        <p className="mt-2 text-sm text-muted-foreground"><T>Ela pode ter sido removida ou o endereço está errado.</T></p>
        <Link to="/catalogo" className="mt-4 inline-flex items-center gap-1 text-sm text-primary hover:underline">
          <ArrowLeft className="h-4 w-4" /> <T>Voltar ao catálogo</T>
        </Link>
        <div className="mt-2">
          <Link to="/explorar" className="text-sm text-primary hover:underline"><T>Explorar todas as páginas</T> →</Link>
        </div>
      </div>
    );
  }

  const status = statusMeta(item.editorialStatus);
  const facts = factsFor(item.id);
  // Parecidas e comparações usam só o catálogo revisado, que é o que tem página de comparação.
  const related = relatedTools(item, catalog);
  const isStatic = catalog.some((c) => c.id === item.id);
  const StatusIcon = status.icon;
  const isFav = favorites.includes(item.id);
  const isCmp = compare.includes(item.id);
  const isFollowing = follows.includes(item.id);

  return (
    <div className="mx-auto max-w-4xl px-6 py-8">
      <Link to="/catalogo" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" /> <T>Catálogo</T>
      </Link>

      <div className="mt-4 rounded-2xl border border-border bg-card p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{item.company}</div>
            <h1 className="font-display text-3xl font-bold">{item.name}</h1>
            <div className="mt-1 text-sm text-muted-foreground"><T>{item.category}</T> · <T>{item.specialty}</T></div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => toggleFavorite(item.id)} className={`inline-flex items-center gap-1 rounded-md border px-3 py-1.5 text-xs ${isFav ? "border-primary bg-primary/10 text-primary" : "border-border"}`}>
              <Heart className="h-3.5 w-3.5" fill={isFav ? "currentColor" : "none"} /> <T>Favorito</T>
            </button>
            <button onClick={() => toggleCompare(item.id)} className={`inline-flex items-center gap-1 rounded-md border px-3 py-1.5 text-xs ${isCmp ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>
              <GitCompare className="h-3.5 w-3.5" /> <T>Comparar</T>
            </button>
            <button onClick={() => toggleFollow(item.id)} className={`inline-flex items-center gap-1 rounded-md border px-3 py-1.5 text-xs ${isFollowing ? "border-amber-500/60 bg-amber-500/10 text-amber-600 dark:text-amber-400" : "border-border"}`}>
              {isFollowing ? <BellOff className="h-3.5 w-3.5" /> : <Bell className="h-3.5 w-3.5" />} <T>{isFollowing ? "Seguindo" : "Seguir"}</T>
            </button>
          </div>
        </div>

        <div className={`mt-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs ${status.cls}`}>
          <StatusIcon className="h-3.5 w-3.5" /> <T>{status.label}</T>
        </div>

        {/* Leitura em camadas: resumo rápido antes da ficha técnica */}
        <div className="mt-4 grid gap-3 rounded-xl border border-primary/30 bg-primary/5 p-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-primary"><T>Para que serve</T></div>
            <div className="mt-1"><T>{item.specialty}</T></div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-primary"><T>Exemplo de uso</T></div>
            <div className="mt-1"><T>{item.useCases.slice(0, 2).join(" · ") || "Veja os casos de uso abaixo"}</T></div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-primary"><T>Custo</T></div>
            <div className="mt-1"><T>{factPriceLabel(facts) ?? priceLabel(item.status, item.openSource)}</T></div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-primary"><T>Principal limitação</T></div>
            <div className="mt-1"><T>{item.limitations[0] ?? "Não informada"}</T></div>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed"><T>{item.description}</T></p>

        <FactsPanel facts={facts} scope={factsScopeFor(item)} />

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Block title="Funcionalidades" items={item.features} />
          <Block title="Pontos fortes" items={item.strengths} />
          <Block title="Limitações" items={item.limitations} />
          <Block title="Top casos de uso" items={item.useCases} highlight />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
          <Mini label="Perfil ideal" value={item.idealUser} />
          <Mini label="Acesso" value={item.access.join(", ")} />
          <Mini label="Multimodal" value={item.multimodal ? "Sim" : "Não"} />
          <Mini label="Open-source" value={item.openSource ? "Sim" : "Não"} />
        </div>

        <div className="mt-6">
          <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground"><T>Fontes</T></div>
          <div className="mt-2 flex flex-wrap gap-2">
            <a href={item.officialUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-md bg-gradient-primary px-3 py-1.5 text-xs font-medium text-primary-foreground">
              <ExternalLink className="h-3 w-3" /> <T>Site oficial</T>
            </a>
            {item.docsUrl && (
              <a href={item.docsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-xs">
                <BookOpen className="h-3 w-3" /> <T>Documentação</T>
              </a>
            )}
          </div>
          <p className="mt-2 text-[11px] text-muted-foreground">
            <T>Fontes gerais do produto, não citações de cada afirmação. Só os itens de "Dados práticos" foram conferidos um a um, com data e link.</T>
          </p>
        </div>

        {related.length > 0 && (
          <section aria-labelledby="parecidas" className="mt-6">
            <h2 id="parecidas" className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground"><T>Parecidas com esta</T></h2>
            <ul className="mt-2 grid gap-2 sm:grid-cols-2">
              {related.map((other) => (
                <li key={other.id} className="rounded-lg border border-border p-3">
                  <Link to="/ia/$slug" params={{ slug: other.id }} className="text-sm font-medium hover:underline">{other.name}</Link>
                  <div className="text-xs text-muted-foreground"><T>{other.specialty}</T></div>
                  {isStatic && (
                    <Link to="/comparar/$par" params={{ par: pairSlug(item.id, other.id) }} className="mt-1 inline-flex items-center gap-1 text-xs text-primary hover:underline">
                      <GitCompare className="h-3 w-3" aria-hidden="true" /> <T>Comparar com</T> {item.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-6">
          <YoutubeVideos query={`${item.name} ${item.company}`} />
        </div>
      </div>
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

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-muted/40 p-3">
      <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground"><T>{label}</T></div>
      <div className="mt-1 text-xs"><T>{value}</T></div>
    </div>
  );
}

function priceLabel(status: string[], openSource: boolean): string {
  if (status.includes("gratuita")) return "Gratuita";
  if (status.includes("freemium")) return "Tem versão gratuita e planos pagos";
  if (status.includes("paga")) return "Paga";
  if (openSource) return "Código aberto; modelos e hospedagem podem custar";
  return "Consulte o site oficial";
}
