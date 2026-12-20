import { createFileRoute, Link } from "@tanstack/react-router";
import { Bot, ExternalLink, ShieldCheck, Newspaper, ArrowRight, AlertTriangle, HelpCircle } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { T } from "@/lib/i18n/context";
import { statusMeta } from "@/lib/verification";
import {
  agentProfiles, nameChecks, agentGlossary, VERIFICATION_META, AGENTS_CHECKED_AT,
  type AgentProfile, type AgentVerification,
} from "@/data/agents";

export const Route = createFileRoute("/agentes")({
  head: () => ({
    meta: [
      { title: "Agentes sempre ativos — Grok Bot, ChatGPT dots, Claude Duet, Hermes, OpenClaw | Atlas da IA" },
      { name: "description", content: "Capítulo especial do Atlas da IA sobre agentes que trabalham por você: Grok Bot, ChatGPT dots, Claude Duet, Meta Muse, Hermes Agent, OpenClaw, Open Dot e OpenDots — com estado de verificação e fontes." },
      { property: "og:title", content: "Agentes sempre ativos — capítulo especial | Atlas da IA" },
      { property: "og:description", content: "O que cada agente faz, onde roda, quem pode usar, cuidados e fontes verificadas." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://atlasdaia.com/agentes" }],
  }),
  component: AgentesPage,
});

function VerificationBadge({ level, small }: { level: AgentVerification; small?: boolean }) {
  const v = VERIFICATION_META[level];
  const meta = statusMeta(v.status);
  const Icon = meta.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border ${small ? "px-2 py-0.5 text-[11px]" : "px-3 py-1 text-xs"} ${meta.cls}`}>
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden /> <T>{v.label}</T>
    </span>
  );
}

function AgentesPage() {
  const commercial = agentProfiles.filter((a) => a.kind === "comercial");
  const open = agentProfiles.filter((a) => a.kind === "open-source");
  return (
    <div>
      <PageHeader
        eyebrow="Capítulo especial · Agentes e automação"
        title="Agentes sempre ativos"
        description="IAs que continuam trabalhando depois que você fecha a conversa. Veja o que cada uma faz, onde roda, quem pode usar, os cuidados necessários — e o que foi verificado."
      />
      <div className="mx-auto max-w-6xl space-y-12 px-6 py-8">
        {/* Introdução */}
        <section className="space-y-4" aria-labelledby="o-que-e">
          <div className="flex items-start gap-3">
            <div className="cat-teal cat-tile grid h-12 w-12 shrink-0 place-items-center rounded-lg"><Bot className="h-6 w-6" aria-hidden /></div>
            <div>
              <h2 id="o-que-e" className="font-display text-xl font-semibold"><T>O que é um agente sempre ativo?</T></h2>
              <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                <T>É um assistente de IA a quem você entrega uma tarefa, e não só uma pergunta. Ele usa um computador próprio (na nuvem ou no seu aparelho), entra nos aplicativos que você autorizar, trabalha em segundo plano e volta quando precisa da sua aprovação. Em 2026, xAI, OpenAI, Anthropic e Meta lançaram produtos desse tipo, e projetos open-source oferecem versões que você instala.</T>
              </p>
              <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                <T>Exemplo do dia a dia: "Acompanhe meus e-mails desta semana e me avise se algum fornecedor pedir resposta; prepare o rascunho, mas não envie sem eu aprovar."</T>
              </p>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 text-sm leading-relaxed">
            <div className="mb-2 font-medium"><T>Como verificamos</T></div>
            <p className="text-muted-foreground">
              <T>{`Cada ficha mostra um selo. Consultamos as fontes em ${AGENTS_CHECKED_AT}. Quando a página oficial não pôde ser lida, os dados vêm da imprensa e o selo indica isso. Afirmações encontradas só na imprensa aparecem separadas, como "Segundo a imprensa". Preços não são fixados aqui porque mudam com frequência — confira no site de cada empresa.`}</T>
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <VerificationBadge level="oficial" small />
              <VerificationBadge level="imprensa" small />
              <VerificationBadge level="nao_confirmado" small />
            </div>
          </div>
        </section>

        {/* Nomes ouvidos */}
        <section className="space-y-4" aria-labelledby="nomes">
          <div className="flex items-center gap-2"><HelpCircle className="h-5 w-5 text-primary" aria-hidden /><h2 id="nomes" className="font-display text-xl font-semibold"><T>Nomes que você pode ter ouvido</T></h2></div>
          <p className="max-w-3xl text-sm text-muted-foreground"><T>Alguns nomes circulam com grafias diferentes. Veja o que encontramos para cada um.</T></p>
          <ul className="grid gap-3 md:grid-cols-2">
            {nameChecks.map((n) => (
              <li key={n.asked} className="rounded-xl border border-border bg-card p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold" data-no-translate>"{n.asked}"</span>
                  <VerificationBadge level={n.verification} small />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground"><T>{n.finding}</T></p>
                {n.target && <a href={`#${n.target}`} className="mt-2 inline-flex items-center gap-1 text-sm text-primary hover:underline"><T>Ver ficha</T> <ArrowRight className="h-3.5 w-3.5" aria-hidden /></a>}
              </li>
            ))}
          </ul>
        </section>

        {/* Comparativo */}
        <section className="space-y-4" aria-labelledby="comparativo">
          <h2 id="comparativo" className="font-display text-xl font-semibold"><T>Comparativo rápido</T></h2>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[760px] text-left text-sm">
              <caption className="sr-only"><T>Comparativo dos agentes: quem faz, onde roda, código aberto, quem pode usar e verificação</T></caption>
              <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th scope="col" className="p-3"><T>Agente</T></th>
                  <th scope="col" className="p-3"><T>Quem faz</T></th>
                  <th scope="col" className="p-3"><T>Onde roda</T></th>
                  <th scope="col" className="p-3"><T>Código aberto</T></th>
                  <th scope="col" className="p-3"><T>Lançamento</T></th>
                  <th scope="col" className="p-3"><T>Verificação</T></th>
                </tr>
              </thead>
              <tbody>
                {agentProfiles.map((a) => (
                  <tr key={a.id} className="border-t border-border align-top">
                    <th scope="row" className="p-3 font-semibold"><a href={`#${a.id}`} className="hover:underline" data-no-translate>{a.name}</a></th>
                    <td className="p-3" data-no-translate>{a.maker}</td>
                    <td className="p-3 text-muted-foreground"><T>{a.whereItRuns}</T></td>
                    <td className="p-3"><T>{a.kind === "open-source" ? "Sim" : "Não"}</T></td>
                    <td className="p-3 text-muted-foreground"><T>{a.announced}</T></td>
                    <td className="p-3"><VerificationBadge level={a.verification} small /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <AgentGroup id="comerciais" title="Agentes das grandes empresas" intro="Rodam na nuvem da empresa, exigem conta e, em geral, um plano pago. Você não instala nada além do app." items={commercial} />
        <AgentGroup id="abertos" title="Agentes open-source" intro="Você instala no seu computador ou servidor e escolhe o modelo. Mais controle, mais responsabilidade com configuração, custos de API e segurança." items={open} />

        {/* Como escolher */}
        <section className="grid gap-8 md:grid-cols-2" aria-label="Como escolher e cuidados">
          <div>
            <h2 className="font-display text-xl font-semibold"><T>Como escolher</T></h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
              {[
                "Onde você já trabalha? Se vive no WhatsApp, Muse e OpenClaw atendem por lá; se usa ChatGPT, Claude ou Grok, comece pelo agente da mesma empresa.",
                "Está disponível para você? Vários lançamentos começaram só nos EUA, com lista de espera ou planos específicos.",
                "Prefere instalar ou usar pronto? Open-source dá controle e exige configuração; os comerciais são prontos e rodam na nuvem da empresa.",
                "O que o agente pode fazer sem perguntar? Prefira os que mostram a ação e esperam aprovação antes de enviar, pagar ou apagar.",
                "Quanto vai custar? Some assinatura, uso de API e serviços conectados. Defina um limite antes de agendar tarefas.",
              ].map((t) => <li key={t}><T>{t}</T></li>)}
            </ol>
          </div>
          <div>
            <h2 className="flex items-center gap-2 font-display text-xl font-semibold"><ShieldCheck className="h-5 w-5 text-primary" aria-hidden /><T>Cuidados antes de delegar</T></h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
              {[
                "Conecte só os aplicativos necessários e revise as permissões de cada um.",
                "Exija aprovação humana para enviar mensagens, pagar, assinar ou apagar.",
                "Sites, e-mails e arquivos podem esconder instruções maliciosas (injeção de prompt). Desconfie de ações inesperadas.",
                "Agentes guardam memória e histórico: evite dados pessoais sensíveis e saiba como apagar.",
                "No trabalho, confirme com a sua organização antes de conectar contas corporativas.",
              ].map((t) => <li key={t} className="flex gap-2"><span aria-hidden>•</span><T>{t}</T></li>)}
            </ul>
            <Link to="/lgpd" className="mt-3 inline-flex items-center gap-1 text-sm text-primary hover:underline"><T>LGPD e IA: seus dados com agentes</T> <ArrowRight className="h-3.5 w-3.5" aria-hidden /></Link>
          </div>
        </section>

        {/* Glossário */}
        <section className="space-y-4" aria-labelledby="termos">
          <h2 id="termos" className="font-display text-xl font-semibold"><T>Termos em uma frase</T></h2>
          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {agentGlossary.map((g) => (
              <div key={g.term} className="rounded-xl border border-border bg-card p-4">
                <dt className="font-semibold"><T>{g.term}</T></dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted-foreground"><T>{g.text}</T></dd>
              </div>
            ))}
          </dl>
          <Link to="/glossario" className="inline-flex items-center gap-1 text-sm text-primary hover:underline"><T>Ver o glossário completo</T> <ArrowRight className="h-3.5 w-3.5" aria-hidden /></Link>
        </section>

        <section className="space-y-3 border-t border-border pt-6">
          <h2 className="font-display text-lg font-semibold"><T>Continue explorando</T></h2>
          <div className="flex flex-wrap gap-4 text-sm text-primary">
            <Link to="/hermes"><T>Guia do Hermes Agent</T> →</Link>
            <Link to="/opencode"><T>Guia do OpenCode (agente de programação)</T> →</Link>
            <Link to="/catalogo"><T>Catálogo de IAs</T> →</Link>
            <Link to="/etica"><T>Ética e impactos</T> →</Link>
            <Link to="/fundamentos"><T>Conceitos de agentes</T> →</Link>
          </div>
        </section>
      </div>
    </div>
  );
}

function AgentGroup({ id, title, intro, items }: { id: string; title: string; intro: string; items: AgentProfile[] }) {
  return (
    <section className="space-y-4" aria-labelledby={id}>
      <div>
        <h2 id={id} className="font-display text-2xl font-semibold"><T>{title}</T></h2>
        <p className="mt-1 max-w-3xl text-sm text-muted-foreground"><T>{intro}</T></p>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {items.map((a) => <AgentCard key={a.id} agent={a} />)}
      </div>
    </section>
  );
}

function AgentCard({ agent: a }: { agent: AgentProfile }) {
  return (
    <article id={a.id} className="scroll-mt-20 rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground" data-no-translate>{a.maker}</div>
          <h3 className="font-display text-xl font-bold" data-no-translate>{a.name}</h3>
          {a.aka && a.aka.length > 0 && <div className="text-xs text-muted-foreground"><T>Também citado como</T>: <span data-no-translate>{a.aka.join(", ")}</span></div>}
        </div>
        <span className="rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground"><T>{a.announced}</T></span>
      </div>
      <div className="mt-3"><VerificationBadge level={a.verification} /></div>

      {/* Camada 1: resumo */}
      <p className="mt-3 leading-relaxed"><T>{a.oneLiner}</T></p>

      <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
        <Fact label="Onde roda" value={a.whereItRuns} />
        <Fact label="Quem pode usar" value={a.whoCanUse} />
        <Fact label="Modelos" value={a.models} />
        <Fact label="Aprovação e controle" value={a.approvals} />
      </dl>

      {/* Camada 2: detalhes */}
      <details className="group mt-4 rounded-lg border border-border p-3">
        <summary className="cursor-pointer select-none text-sm font-medium"><T>O que faz e cuidados</T></summary>
        <div className="mt-3 space-y-3 text-sm">
          <div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground"><T>O que faz</T></div>
            <ul className="mt-1 space-y-1">{a.whatItDoes.map((t) => <li key={t}>· <T>{t}</T></li>)}</ul>
          </div>
          <div>
            <div className="flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400"><AlertTriangle className="h-3 w-3" aria-hidden /><T>Cuidados e limitações</T></div>
            <ul className="mt-1 space-y-1">{a.cautions.map((t) => <li key={t}>· <T>{t}</T></li>)}</ul>
          </div>
          {a.pressOnly && a.pressOnly.length > 0 && (
            <div className="rounded-md border border-sky-500/30 bg-sky-500/5 p-2">
              <div className="flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-sky-600 dark:text-sky-400"><Newspaper className="h-3 w-3" aria-hidden /><T>Segundo a imprensa (não confirmado em fonte oficial)</T></div>
              <ul className="mt-1 space-y-1">{a.pressOnly.map((t) => <li key={t}>· <T>{t}</T></li>)}</ul>
            </div>
          )}
        </div>
      </details>

      <div className="mt-4">
        <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground"><T>Fontes</T></div>
        <ul className="mt-1 space-y-1 text-sm">
          {a.sources.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">
                <span data-no-translate>{s.label}</span> <ExternalLink className="h-3 w-3" aria-hidden />
              </a>{" "}
              <span className="text-xs text-muted-foreground">(<T>{s.kind === "oficial" ? "oficial" : "imprensa"}</T>)</span>
            </li>
          ))}
        </ul>
      </div>

      {(a.guide || a.catalogId) && (
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          {a.guide && <Link to={a.guide} className="inline-flex items-center gap-1 rounded-md bg-gradient-primary px-3 py-1.5 font-medium text-primary-foreground"><T>Abrir guia completo</T> <ArrowRight className="h-3.5 w-3.5" aria-hidden /></Link>}
          {a.catalogId && <Link to="/ia/$slug" params={{ slug: a.catalogId }} className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5"><T>Ver ficha no catálogo</T></Link>}
        </div>
      )}
    </article>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-muted/40 p-3">
      <dt className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground"><T>{label}</T></dt>
      <dd className="mt-1 leading-relaxed"><T>{value}</T></dd>
    </div>
  );
}
