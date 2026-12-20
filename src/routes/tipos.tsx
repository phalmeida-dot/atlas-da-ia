import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { aiKinds } from "@/data/aiKinds";
import { Link } from "@tanstack/react-router";
import { Sparkles, TrendingUp, Filter, Bot, Layers, Database, Compass, Target, Eye, Mic, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useT, T } from "@/lib/i18n/context";

const iconMap = { Sparkles, TrendingUp, Filter, Bot, Layers, Database, Compass, Target, Eye, Mic };

export const Route = createFileRoute("/tipos")({
  head: () => ({
    meta: [
      { title: "Tipos de IA — Atlas da IA" },
      { name: "description", content: "Generativa, preditiva, discriminativa, agentes, multimodal, RAG, recomendação, reforço, visão e áudio." }, { property: "og:title", content: "Tipos de IA — Atlas da IA" }, { property: "og:description", content: "Generativa, preditiva, discriminativa, agentes, multimodal, RAG, recomendação, reforço, visão e áudio." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  const [q, setQ] = useState("");
  const tPh = useT("Buscar tipo, exemplo ou caso de uso...");
  const items = useMemo(() => {
    const ql = q.trim().toLowerCase();
    if (!ql) return aiKinds;
    return aiKinds.filter((k) =>
      [k.name, k.short, k.description, ...(k.examples ?? []), ...(k.useCases ?? [])]
        .join(" ").toLowerCase().includes(ql)
    );
  }, [q]);

  return (
    <div>
      <PageHeader
        eyebrow="Taxonomia"
        title="Tipos de Inteligência Artificial"
        description="As grandes famílias de IA hoje — como funcionam, exemplos, casos de uso e riscos."
      />
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-6 grid gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-border bg-card p-4 sm:col-span-1">
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground"><T>Famílias</T></div>
            <div className="font-display text-2xl">{aiKinds.length}</div>
          </div>
          <div className="relative sm:col-span-3">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={tPh} className="h-full pl-9" />
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((k) => {
            const Icon = (iconMap as any)[k.icon] ?? Sparkles;
            return (
              <article key={k.id} className="group overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-elegant">
                <div className={`h-1.5 w-full bg-gradient-to-r ${k.color}`} />
                <div className="p-5">
                  <div className="flex items-start gap-3">
                    <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${k.color} text-white shadow-glow transition group-hover:scale-105`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold"><T>{k.name}</T></h3>
                      <p className="text-sm text-muted-foreground"><T>{k.short}</T></p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm"><T>{k.description}</T></p>
                  <div className="mt-3 rounded-md border border-dashed border-border bg-muted/30 p-3 text-xs">
                    <span className="font-medium text-primary"><T>Como funciona:</T> </span><T>{k.howItWorks}</T>
                  </div>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3 text-xs">
                    <Block title="Exemplos" items={k.examples} />
                    <Block title="Casos de uso" items={k.useCases} />
                    <Block title="Riscos" items={k.risks} />
                  </div>
                </div>
              </article>
            );
          })}
          {items.length === 0 && (
            <div className="md:col-span-2 rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
              <T>Nenhum tipo encontrado para esta busca.</T>
            </div>
          )}
        </div>
        <div className="mt-8 rounded-2xl border border-primary/30 bg-primary/5 p-5 text-sm">
          <T>Todos esses tipos de IA, quando tratam dados de pessoas no Brasil, estão sujeitos à LGPD. Veja o guia completo.</T>{" "}
          <Link to="/lgpd" className="font-semibold text-primary underline">LGPD</Link>
        </div>
      </div>
    </div>
  );
}

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-md border border-border bg-card/60 p-2">
      <div className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground"><T>{title}</T></div>
      <ul className="mt-1 space-y-0.5">
        {items.map((i) => <li key={i}>· <T>{i}</T></li>)}
      </ul>
    </div>
  );
}