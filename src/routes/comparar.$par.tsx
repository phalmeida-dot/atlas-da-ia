import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { catalog, type AICatalogItem } from "@/data/catalog";
import type { AIFacts } from "@/data/facts";
import { factsFor, formatFactDate } from "@/lib/facts";
import { pairSlug, parsePair } from "@/lib/related";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import { T } from "@/lib/i18n/context";

// Comparação direta entre duas fichas do catálogo revisado, com endereço próprio
// (/comparar/chatgpt-vs-claude). Só mostra fatos das fichas e dados conferidos na fonte;
// nenhuma nota ou "vencedor" é atribuído.
function resolvePair(par: string): [AICatalogItem, AICatalogItem] | null {
  const ids = parsePair(par);
  if (!ids) return null;
  const a = catalog.find((c) => c.id === ids[0]);
  const b = catalog.find((c) => c.id === ids[1]);
  return a && b ? [a, b] : null;
}

export const Route = createFileRoute("/comparar/$par")({
  loader: ({ params }) => {
    if (!resolvePair(params.par)) throw notFound();
    return null;
  },
  head: ({ params }) => {
    const pair = resolvePair(params.par);
    if (!pair) return { meta: [{ title: "Comparação de IAs — Atlas da IA" }] };
    const [a, b] = pair;
    const title = `${a.name} x ${b.name}: comparação — Atlas da IA`;
    const description = `${a.name} ou ${b.name}? Compare preço, plano gratuito, idade mínima, pontos fortes e limitações, com dados conferidos na fonte oficial quando disponíveis.`;
    const canonical = `https://atlasdaia.com/comparar/${pairSlug(a.id, b.id)}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
        {
          "script:ld+json": breadcrumbJsonLd([
            { name: "Catálogo", path: "/catalogo" },
            { name: `${a.name} x ${b.name}`, path: `/comparar/${pairSlug(a.id, b.id)}` },
          ]),
        },
      ],
      links: [{ rel: "canonical", href: canonical }],
    };
  },
  component: Page,
  notFoundComponent: () => (
    <div className="mx-auto max-w-4xl px-6 py-16 text-center">
      <h1 className="font-display text-2xl font-semibold"><T>Comparação não encontrada</T></h1>
      <p className="mt-2 text-sm text-muted-foreground"><T>Uma das ferramentas não está no catálogo ou o endereço está errado.</T></p>
      <Link to="/catalogo" className="mt-4 inline-flex items-center gap-1 text-sm text-primary hover:underline">
        <ArrowLeft className="h-4 w-4" /> <T>Voltar ao catálogo</T>
      </Link>
    </div>
  ),
});

const UNKNOWN = "Não conferido";
const yesNo = (value: boolean | undefined) => (value === undefined ? UNKNOWN : value ? "Sim" : "Não");

function factRows(facts: AIFacts | undefined): Record<string, string> {
  return {
    price: facts?.price ?? UNKNOWN,
    free: yesNo(facts?.freePlan),
    portuguese: yesNo(facts?.portuguese),
    age: facts?.minAge === undefined ? UNKNOWN : `${facts.minAge} anos`,
    verified: facts ? formatFactDate(facts.verifiedAt) : "Ainda não conferido",
  };
}

function Page() {
  const { par } = Route.useParams();
  const pair = resolvePair(par);
  if (!pair) return null;
  const [a, b] = pair;
  const facts = [factsFor(a.id), factsFor(b.id)];
  const rows = [factRows(facts[0]), factRows(facts[1])];
  const items = [a, b];

  const lines: { label: string; values: string[] }[] = [
    { label: "Para que serve", values: items.map((c) => c.specialty) },
    { label: "Plano pago de entrada", values: rows.map((r) => r.price) },
    { label: "Plano gratuito", values: rows.map((r) => r.free) },
    { label: "Site e planos em português", values: rows.map((r) => r.portuguese) },
    { label: "Idade mínima", values: rows.map((r) => r.age) },
    { label: "Dados conferidos em", values: rows.map((r) => r.verified) },
    { label: "Perfil ideal", values: items.map((c) => c.idealUser) },
    { label: "Acesso", values: items.map((c) => c.access.join(", ")) },
    { label: "Código aberto", values: items.map((c) => (c.openSource ? "Sim" : "Não")) },
  ];

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <Link to="/catalogo" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" /> <T>Catálogo</T>
      </Link>
      <h1 className="mt-4 font-display text-3xl font-bold">
        {a.name} <span className="text-muted-foreground">x</span> {b.name}
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        <T>Comparação lado a lado, só com fatos das fichas. Preço, plano gratuito, idioma e idade mínima aparecem apenas quando foram conferidos na fonte oficial.</T>
      </p>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full min-w-[560px] text-left text-sm">
          <caption className="sr-only">
            <T>Comparação entre as duas ferramentas</T>
          </caption>
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="w-44 p-4 text-[10px] uppercase tracking-[0.18em] text-muted-foreground"><T>Critério</T></th>
              {items.map((c) => (
                <th key={c.id} scope="col" className="p-4 align-top">
                  <Link to="/ia/$slug" params={{ slug: c.id }} className="font-display text-lg font-semibold hover:underline">{c.name}</Link>
                  <div className="text-xs font-normal text-muted-foreground">{c.company} · <T>{c.category}</T></div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {lines.map((line) => (
              <tr key={line.label} className="border-b border-border/60 last:border-0">
                <th scope="row" className="p-4 align-top text-xs font-medium text-muted-foreground"><T>{line.label}</T></th>
                {line.values.map((value, index) => (
                  <td key={items[index].id} className={`p-4 align-top ${value === UNKNOWN || value === "Ainda não conferido" ? "text-muted-foreground" : ""}`}>
                    <T>{value}</T>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {items.map((c, index) => (
          <section key={c.id} aria-label={c.name} className="rounded-2xl border border-border bg-card p-5">
            <h2 className="font-display text-lg font-semibold">{c.name}</h2>
            <List title="Pontos fortes" values={c.strengths} />
            <List title="Limitações" values={c.limitations} />
            <List title="Casos de uso" values={c.useCases} />
            {facts[index] && (
              <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                <span><T>Fontes dos dados conferidos:</T></span>
                {facts[index]!.sources.map((source) => (
                  <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-foreground underline underline-offset-2">
                    <T>{source.label}</T> <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
            <Link to="/ia/$slug" params={{ slug: c.id }} className="mt-4 inline-flex text-sm text-primary hover:underline">
              <T>Ver ficha completa</T> →
            </Link>
          </section>
        ))}
      </div>

      <p className="mt-6 text-[11px] text-muted-foreground">
        <T>O Atlas não indica vencedor: a melhor escolha depende do seu uso. Preços e regras mudam sem aviso; confira no site oficial antes de contratar.</T>
      </p>
    </div>
  );
}

function List({ title, values }: { title: string; values: string[] }) {
  if (!values.length) return null;
  return (
    <div className="mt-3">
      <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground"><T>{title}</T></div>
      <ul className="mt-1 space-y-0.5 text-xs">
        {values.map((value) => (
          <li key={value}>· <T>{value}</T></li>
        ))}
      </ul>
    </div>
  );
}
