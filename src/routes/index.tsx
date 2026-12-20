import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { catalog } from "@/data/catalog";
import { timeline } from "@/data/timeline";
import { useCases } from "@/data/useCases";
import { glossary } from "@/data/glossary";
import { GlobalSearch } from "@/components/GlobalSearch";
import { BadgesCard } from "@/components/BadgesCard";
import { NewsFeed } from "@/components/NewsFeed";
import { useAppStore } from "@/lib/app-store";
import {
  Clock, BookOpen, Cpu, Library, GitCompare, GraduationCap, Scale, Compass,
  Sparkles, ArrowRight, ShieldCheck, Layers, Brain, FlaskConical, Network,
  BarChart3, Award, BookMarked, Trophy, TrendingUp, Terminal, Zap, Code2, Bot, Map as MapIcon, SlidersHorizontal,
} from "lucide-react";
import { openOnboarding } from "@/lib/onboarding";
import { LazyHomeCharts } from "@/components/LazyHomeCharts";
import { aiKinds } from "@/data/aiKinds";
import { fundamentals } from "@/data/fundamentals";
import { quiz } from "@/data/quiz";
import { certifications } from "@/data/certifications";
import { useEffect, useMemo, useState } from "react";
import { T } from "@/lib/i18n/context";
import { useDiscoveredAis, useDiscoveredEvents } from "@/lib/discovered";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Atlas da IA — Hub de conhecimento sobre IA" },
      { name: "description", content: "Explore a história, o uso, o ecossistema e a evolução da inteligência artificial em um hub interativo." },
      { property: "og:title", content: "Atlas da IA" },
      { property: "og:description", content: "Hub interativo sobre inteligência artificial." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const pillars = [
  { title: "Fundamentos da IA", desc: "Conceitos essenciais com exemplos visuais.", to: "/fundamentos", icon: Brain, cat: "cat-violet" },
  { title: "História da IA", desc: "Linha do tempo ilustrada, com fontes e materiais.", to: "/timeline", icon: Clock, cat: "cat-amber" },
  { title: "Tipos de IA", desc: "Generativa, preditiva, agente, multimodal e mais.", to: "/tipos", icon: Layers, cat: "cat-fuchsia" },
  { title: "Como a IA é desenvolvida", desc: "Pipeline visual do dado ao deploy.", to: "/desenvolvimento", icon: Cpu, cat: "cat-teal" },
  { title: "OpenCode", desc: "Guia do agente de código open-source no terminal.", to: "/opencode", icon: Terminal, cat: "cat-indigo" },
  { title: "Hermes Agent", desc: "Instalação, memória, skills e automação com segurança.", to: "/hermes", icon: Brain, cat: "cat-teal" },
  { title: "Agentes sempre ativos", desc: "Grok Bot, ChatGPT dots, Claude Duet, Muse, OpenClaw e mais.", to: "/agentes", icon: Bot, cat: "cat-violet" },
  { title: "Como usar IA", desc: "Workflows e casos de uso por área.", to: "/uso", icon: BookOpen, cat: "cat-emerald" },
  { title: "Catálogo de IAs", desc: "Plataformas, ferramentas e links oficiais.", to: "/catalogo", icon: Library, cat: "cat-sky" },
  { title: "Mapa do ecossistema", desc: "Mapa interativo com detalhes por ferramenta.", to: "/ecossistema", icon: Network, cat: "cat-violet" },
  { title: "Comparador", desc: "Compare IAs lado a lado.", to: "/comparador", icon: GitCompare, cat: "cat-orange" },
  { title: "Benchmarks & preços", desc: "MMLU, HumanEval, GPQA e custos por token.", to: "/benchmarks", icon: BarChart3, cat: "cat-rose" },
  { title: "Trilhas de estudo", desc: "Do básico ao especialista.", to: "/trilhas", icon: GraduationCap, cat: "cat-emerald" },
  { title: "Certificações", desc: "Cursos e certificados curados, grátis e pagos.", to: "/certificacoes", icon: Award, cat: "cat-amber" },
  { title: "Laboratório", desc: "Quizzes, mitos e perguntas frequentes.", to: "/laboratorio", icon: FlaskConical, cat: "cat-fuchsia" },
  { title: "Glossário", desc: "Termos de IA explicados em PT-BR.", to: "/glossario", icon: BookMarked, cat: "cat-teal" },
  { title: "Ética e impactos", desc: "Riscos, regulação e sociedade com exemplos.", to: "/etica", icon: Scale, cat: "cat-rose" },
  { title: "LGPD e IA", desc: "Proteção de dados aplicada à IA no Brasil.", to: "/lgpd", icon: ShieldCheck, cat: "cat-indigo" },
  { title: "Explorador por objetivo", desc: "Qual IA é ideal para o que você quer fazer.", to: "/explorador", icon: Compass, cat: "cat-sky" },
] as const;

/** Atalhos grandes para qualquer idade — "Comece por aqui". */
const quickStarts = [
  { title: "Qual IA é ideal pra mim?", desc: "Responda 3 perguntas e descubra.", to: "/explorador", icon: Compass, cat: "cat-sky", emoji: "🧭" },
  { title: "Ver todas as IAs", desc: "Catálogo completo, em português.", to: "/catalogo", icon: Library, cat: "cat-emerald", emoji: "📚" },
  { title: "Aprender do zero", desc: "Trilha guiada do básico ao avançado.", to: "/trilhas", icon: GraduationCap, cat: "cat-amber", emoji: "🎓" },
  { title: "História da IA", desc: "Linha do tempo de 1950 até hoje.", to: "/timeline", icon: Clock, cat: "cat-fuchsia", emoji: "⏳" },
] as const;

function Index() {
  const { data: discoveredAis = [], isLoading: aisLoading } = useDiscoveredAis();
  const { data: discoveredEvents = [], isLoading: eventsLoading } = useDiscoveredEvents();
  // Se o banco demorar demais (ex.: fora do ar), paramos de esperar e
  // mostramos o total do catálogo revisado em vez de um esqueleto infinito.
  const waitedTooLong = useTimeoutFlag(aisLoading || eventsLoading, 8000);
  const { interests, goal, level } = useAppStore();

  const totalAis = useMemo(() => {
    const ids = new Set(catalog.map((c) => c.id));
    for (const d of discoveredAis) ids.add(d.id);
    return ids.size;
  }, [discoveredAis]);
  const totalEvents = useMemo(() => {
    const ids = new Set(timeline.map((t) => t.id));
    for (const d of discoveredEvents) ids.add(d.id);
    return ids.size;
  }, [discoveredEvents]);

  // Novidades recentes: últimas IAs descobertas (ordem do hook = created_at desc)
  const recentAis = discoveredAis.slice(0, 6);

  // Personalização — recomendações por área de interesse
  const interestMap: Record<string, { to: string; title: string; desc: string; emoji: string; cat: string }[]> = {
    design: [
      { to: "/catalogo", title: "Imagem e vídeo", desc: "Veja IAs de design no catálogo.", emoji: "🎨", cat: "cat-fuchsia" },
      { to: "/laboratorio", title: "Pratique prompts visuais", desc: "Quizzes e desafios.", emoji: "✨", cat: "cat-violet" },
    ],
    código: [
      { to: "/opencode", title: "OpenCode", desc: "Agente de código open-source.", emoji: "💻", cat: "cat-indigo" },
      { to: "/desenvolvimento", title: "Pipeline de IA", desc: "Como IAs são feitas.", emoji: "🛠️", cat: "cat-teal" },
    ],
    negócios: [
      { to: "/benchmarks", title: "Custos e ROI", desc: "Quanto custa e quando paga.", emoji: "💰", cat: "cat-amber" },
      { to: "/uso", title: "Casos de uso", desc: "IA aplicada por área.", emoji: "📈", cat: "cat-emerald" },
    ],
    ética: [
      { to: "/etica", title: "Ética e impactos", desc: "Riscos e regulação.", emoji: "⚖️", cat: "cat-rose" },
      { to: "/lgpd", title: "LGPD e IA", desc: "Proteção de dados.", emoji: "🛡️", cat: "cat-indigo" },
    ],
  };
  const goalMap: Record<string, { to: string; title: string; desc: string; emoji: string; cat: string }> = {
    aprender: { to: "/trilhas", title: "Comece sua trilha", desc: "Estude de forma guiada.", emoji: "🎓", cat: "cat-emerald" },
    comparar: { to: "/comparador", title: "Compare IAs", desc: "Lado a lado.", emoji: "⚖️", cat: "cat-orange" },
    atualizar: { to: "/timeline", title: "Novidades e marcos", desc: "Linha do tempo viva.", emoji: "📡", cat: "cat-fuchsia" },
  };
  const personalized = [
    ...(goal ? [goalMap[goal]] : []),
    ...interests.flatMap((i) => interestMap[i] ?? []),
  ].slice(0, 6);

  const stats = [
    // Totais que dependem da varredura: enquanto a consulta não termina,
    // mostramos um esqueleto em vez do número parcial do catálogo estático
    // (evita exibir um valor e trocá-lo logo depois).
    { label: "IAs catalogadas", value: totalAis, loading: aisLoading && !waitedTooLong },
    { label: "Marcos históricos", value: totalEvents, loading: eventsLoading && !waitedTooLong },
    { label: "Tipos de IA", value: aiKinds.length },
    { label: "Áreas de aplicação", value: useCases.length },
    { label: "Seções", value: pillars.length },
  ];

  return (
    <div>
      {/* HERO em BENTO GRID — Neon Mint */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-aurora opacity-15" />
        <div className="absolute -top-40 -left-20 h-96 w-[42rem] rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-20 right-0 h-72 w-[32rem] rounded-full bg-primary-glow/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-4">
            {/* HERO grande */}
            <div className="cat-tile cat-emerald relative col-span-1 overflow-hidden rounded-3xl border p-6 md:col-span-8 md:row-span-2 md:p-10">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <span className="text-muted-foreground"><T>Museu interativo · Enciclopédia · Laboratório · Catálogo</T></span>
              </div>
              <h1 className="font-display text-4xl font-bold leading-[1.02] tracking-tight md:text-6xl lg:text-7xl">
                <T>Atlas</T> <span className="text-gradient drop-shadow-[0_0_18px_rgba(115,255,184,0.4)]"><T>da IA</T></span>
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-muted-foreground md:text-base lg:text-lg">
                <T>História, uso, ecossistema e evolução da inteligência artificial. Um hub vivo e navegável para entender, comparar e dominar IA.</T>
              </p>
              {/* No desktop a busca fica só no topo; no celular, onde o topo não
                  mostra a busca, ela aparece aqui. Uma busca visível por vez. */}
              <div className="mt-5 max-w-xl md:hidden">
                <GlobalSearch />
              </div>
              <p className="mt-4 hidden text-sm text-muted-foreground md:block">
                <T>Use a busca no topo: digite o nome de uma IA ou o que você quer fazer — por exemplo, "resumir um texto" ou "criar imagem".</T>
              </p>
            </div>

            {/* Stats — 5 tiles pequenos + status varredura ocupando coluna direita */}
            <div className="col-span-1 grid grid-cols-2 gap-3 md:col-span-4 md:grid-cols-2">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`cat-tile ${["cat-emerald","cat-teal","cat-sky","cat-fuchsia","cat-amber"][i % 5]} flex flex-col justify-between rounded-2xl border p-4`}
                  aria-busy={s.loading || undefined}
                >
                  {s.loading ? (
                    <div className="h-8 w-20 animate-pulse rounded-md bg-muted md:h-9" role="status">
                      <span className="sr-only"><T>Carregando total</T></span>
                    </div>
                  ) : (
                    <div className="font-display text-2xl font-bold text-gradient md:text-3xl" data-no-translate>{s.value}</div>
                  )}
                  <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground"><T>{s.label}</T></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Comece por aqui — atalhos grandes, alegres e claros */}
      <section className="mx-auto max-w-7xl px-4 py-10 md:px-6">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground"><T>Comece por aqui</T></div>
            <h2 className="font-display text-2xl font-semibold md:text-3xl"><T>Escolha um caminho — é simples</T></h2>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickStarts.map((q) => (
            <Link
              key={q.to}
              to={q.to}
              className={`cat-tile ${q.cat} group relative overflow-hidden rounded-3xl border p-5`}
            >
              <div className="cat-icon mb-4 grid h-14 w-14 place-items-center rounded-2xl text-2xl">
                <span aria-hidden>{q.emoji}</span>
              </div>
              <div className="font-display text-lg font-semibold leading-tight">
                <T>{q.title}</T>
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                <T>{q.desc}</T>
              </div>
              <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium" style={{ color: "var(--cat-color)" }}>
                <T>Abrir</T>
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <button
            type="button"
            onClick={openOnboarding}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 font-medium transition hover:border-primary/60"
          >
            <SlidersHorizontal className="h-4 w-4 text-primary" aria-hidden />
            <T>Personalizar minha experiência</T>
          </button>
          <Link to="/explorar" className="inline-flex items-center gap-1 font-medium text-primary hover:underline">
            <T>Ver todas as páginas do Atlas</T> <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        {personalized.length > 0 && (
          <div className="mt-6 rounded-2xl border border-primary/30 bg-primary/5 p-5">
            <div className="mb-3 flex items-end justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-primary"><T>Recomendado pra você</T></div>
                <h3 className="font-display text-lg font-semibold">
                  <T>Com base em suas escolhas</T>
                  {level && <span className="text-muted-foreground"> ({level})</span>}
                </h3>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {personalized.map((p) => (
                <Link
                  key={p.to + p.title}
                  to={p.to}
                  className={`cat-tile ${p.cat} group relative overflow-hidden rounded-2xl border p-4`}
                >
                  <div className="text-2xl" aria-hidden>{p.emoji}</div>
                  <div className="mt-2 font-display font-semibold"><T>{p.title}</T></div>
                  <div className="mt-1 text-xs text-muted-foreground"><T>{p.desc}</T></div>
                  <ArrowRight className="absolute right-3 top-3 h-4 w-4 opacity-0 transition group-hover:opacity-100" style={{ color: "var(--cat-color)" }} />
                </Link>
              ))}
            </div>
          </div>
        )}
        {recentAis.length > 0 && (
          <div className="mt-6 rounded-2xl border border-border bg-card/70 p-5 backdrop-blur">
            <div className="mb-3 flex items-end justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground"><T>Novidades recentes</T></div>
                <h3 className="font-display text-lg font-semibold"><T>Últimas IAs detectadas pela varredura</T></h3>
              </div>
              <Link to="/catalogo" className="text-xs font-medium text-primary hover:underline"><T>Ver no catálogo</T> →</Link>
            </div>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {recentAis.map((a) => (
                <Link
                  key={a.id}
                  to="/catalogo"
                  search={{ focus: a.id } as never}
                  className="group flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-3 py-2 transition hover:border-emerald-500/60 hover:bg-emerald-500/10"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium">{a.name}</div>
                    <div className="truncate text-[11px] text-muted-foreground">{a.company} · <T>{a.category}</T></div>
                  </div>
                  <span className="ml-2 shrink-0 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-700 dark:text-emerald-300"><T>Novo</T></span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Notícias ao vivo */}
      <section className="mx-auto max-w-7xl px-4 py-10 md:px-6">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-fuchsia-500"><T>Ao vivo</T></div>
            <h2 className="font-display text-2xl font-semibold md:text-3xl"><T>Notícias de IA em tempo real</T></h2>
            <p className="mt-1 text-sm text-muted-foreground"><T>Últimas manchetes e vídeos de fontes globais. Atualizado a cada 15 minutos.</T></p>
          </div>
          <Link to="/noticias" className="hidden text-xs font-medium text-primary hover:underline sm:inline">
            <T>Ver todas</T> →
          </Link>
        </div>
        <NewsFeed limit={6} compact />
        <div className="mt-4 text-right sm:hidden">
          <Link to="/noticias" className="text-xs font-medium text-primary hover:underline"><T>Ver todas as notícias</T> →</Link>
        </div>
      </section>

      {/* Para quem quer ir além: varredura e conquistas saem da primeira dobra
          (UX-09), mas continuam funcionando aqui, logo antes do índice. */}
      <section className="mx-auto max-w-6xl px-6 pt-4" aria-labelledby="ir-alem">
        <div className="mb-4">
          <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground"><T>Para quem quer ir além</T></div>
          <h2 id="ir-alem" className="font-display text-2xl font-semibold md:text-3xl"><T>Varredura automática e suas conquistas</T></h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            
          </div>
          <div>
            <BadgesCard />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground"><T>Pilares</T></div>
            <h2 className="font-display text-2xl font-semibold md:text-3xl"><T>Tudo do Atlas, num só lugar</T></h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden text-xs text-muted-foreground md:block">{pillars.length} <T>seções navegáveis</T></div>
            <Link to="/explorar" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              <MapIcon className="h-4 w-4" aria-hidden /> <T>Explorar tudo</T>
            </Link>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {pillars.map((p) => (
            <Link
              key={p.to}
              to={p.to}
              className={`cat-tile ${p.cat} group relative overflow-hidden rounded-2xl border p-5`}
            >
              <div className="cat-icon mb-3 grid h-11 w-11 place-items-center rounded-xl">
                <p.icon className="h-5 w-5" />
              </div>
              <div className="font-display font-semibold"><T>{p.title}</T></div>
              <div className="mt-1 text-sm text-muted-foreground"><T>{p.desc}</T></div>
              <ArrowRight className="absolute right-4 top-4 h-4 w-4 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" style={{ color: "var(--cat-color)" }} />
            </Link>
          ))}
        </div>
      </section>

      {/* Gráficos: carregados só no navegador e quando a seção se aproxima
          da tela, para não pesar a primeira carga (recharts é grande). */}
      <LazyHomeCharts />

      {/* LGPD highlight */}
      <section className="mx-auto max-w-6xl px-6 py-8">
        <Link to="/lgpd" className="group relative block overflow-hidden rounded-2xl border border-primary/30 bg-gradient-surface p-6 transition hover:border-primary/60">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
            <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary shadow-glow">
                <ShieldCheck className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="mt-4 text-[10px] uppercase tracking-[0.22em] text-primary">Brasil · ANPD</div>
              <h3 className="mt-1 font-display text-2xl font-semibold">LGPD aplicada à IA</h3>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                Princípios, bases legais, direitos do titular, riscos específicos de IA, checklist de conformidade, sanções e comparativo com GDPR/AI Act.
              </p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-primary/40 bg-background/60 px-4 py-2 text-sm font-medium text-primary backdrop-blur">
                Abrir guia completo <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
      </section>

      {/* Novidades 2025 */}
      <section className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground"><T>Agentes, skills e programação</T></div>
            <h2 className="font-display text-2xl font-semibold md:text-3xl">Novidades que mudaram o jogo</h2>
          </div>
          <Link to="/timeline" className="text-sm font-medium text-primary hover:underline">Linha do tempo →</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <Link
            to="/opencode"
            className="group relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card to-transparent p-5 transition hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-elegant"
          >
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/20 opacity-50 blur-3xl transition group-hover:opacity-100" />
            <div className="relative">
              <div className="mb-3 grid h-10 w-10 place-items-center rounded-lg bg-gradient-primary text-primary-foreground shadow-glow">
                <Terminal className="h-5 w-5" />
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">Guia prático</div>
              <div className="mt-1 font-display text-lg font-semibold" data-no-translate>OpenCode</div>
              <p className="mt-1 text-sm text-muted-foreground">
                Agente de código no terminal, open-source e multi-provedor. Instalação, capacidades, riscos e impacto nas empresas.
              </p>
              <ArrowRight className="absolute right-0 top-0 h-4 w-4 text-primary opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
            </div>
          </Link>

          <Link to="/agentes" className="cat-violet cat-tile rounded-lg border border-border p-5 transition hover:border-primary/60">
            <Bot className="mb-3 h-6 w-6" aria-hidden />
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground"><T>Capítulo especial</T></div>
            <h3 className="mt-1 font-display text-lg font-semibold"><T>Agentes sempre ativos</T></h3>
            <p className="mt-2 text-sm text-muted-foreground"><T>Grok Bot, ChatGPT dots, Claude Duet, Muse, Hermes, OpenClaw, Open Dot e OpenDots: o que fazem, quem pode usar e o que foi verificado.</T></p>
          </Link>

          <Link to="/hermes" className="cat-teal cat-tile rounded-lg border border-border p-5 transition hover:border-primary/60">
            <Brain className="mb-3 h-6 w-6" />
            <h3 className="font-display text-lg font-semibold" data-no-translate>Hermes Agent</h3>
            <p className="mt-2 text-sm text-muted-foreground"><T>Assistente da Nous Research com memória, skills e automações. Instalação oficial, funcionalidades, custos e cuidados.</T></p>
          </Link>

          <Link
            to="/catalogo"
            className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-elegant"
          >
            <div className="mb-3 grid h-10 w-10 place-items-center rounded-lg bg-accent text-accent-foreground transition group-hover:bg-gradient-primary group-hover:text-primary-foreground group-hover:shadow-glow">
              <Zap className="h-5 w-5" />
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Movimento</div>
            <div className="mt-1 font-display text-lg font-semibold">Vibe Coding</div>
            <p className="mt-1 text-sm text-muted-foreground">
              Cunhado por Andrej Karpathy em 2025: programar conversando com a IA, aceitar diffs e iterar. Novo estilo de trabalho dev.
            </p>
            <ArrowRight className="absolute right-4 top-4 h-4 w-4 text-primary opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
          </Link>

          <Link
            to="/catalogo"
            className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-elegant"
          >
            <div className="mb-3 grid h-10 w-10 place-items-center rounded-lg bg-accent text-accent-foreground transition group-hover:bg-gradient-primary group-hover:text-primary-foreground group-hover:shadow-glow">
              <Code2 className="h-5 w-5" />
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Anthropic</div>
            <div className="mt-1 font-display text-lg font-semibold">Claude Skills</div>
            <p className="mt-1 text-sm text-muted-foreground">
              Pacotes reutilizáveis de conhecimento procedural que o Claude carrega sob demanda — viram capacidades versionáveis entre times.
            </p>
            <ArrowRight className="absolute right-4 top-4 h-4 w-4 text-primary opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Taxonomia</div>
            <h2 className="font-display text-2xl font-semibold md:text-3xl">Famílias de IA</h2>
          </div>
          <Link to="/tipos" className="text-sm font-medium text-primary hover:underline">Ver todos →</Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {aiKinds.slice(0, 10).map((k) => (
            <Link key={k.id} to="/tipos" className="group overflow-hidden rounded-xl border border-border bg-card transition hover:border-primary/60 hover:shadow-elegant">
              <div className={`h-1 w-full bg-gradient-to-r ${k.color}`} />
              <div className="p-3">
                <div className="font-display text-sm font-semibold">{k.name}</div>
                <div className="mt-1 text-xs text-muted-foreground line-clamp-2">{k.short}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="rounded-2xl border border-border bg-gradient-surface p-6 md:p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Diferencial</div>
              <h3 className="mt-1 font-display text-2xl font-semibold">Como escolher a IA certa</h3>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                Responda algumas perguntas e descubra quais IAs combinam com o seu objetivo, nível técnico e perfil.
              </p>
            </div>
            <Link to="/explorador" className="inline-flex items-center gap-2 rounded-lg bg-gradient-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-elegant transition hover:opacity-90">
              Abrir explorador <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/** Fica `true` quando `active` permanece verdadeiro por mais de `ms` milissegundos. */
function useTimeoutFlag(active: boolean, ms: number) {
  const [expired, setExpired] = useState(false);
  useEffect(() => {
    if (!active) return;
    const id = window.setTimeout(() => setExpired(true), ms);
    return () => window.clearTimeout(id);
  }, [active, ms]);
  return expired;
}
