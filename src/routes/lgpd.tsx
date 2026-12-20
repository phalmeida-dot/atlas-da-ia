import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import {
  lgpdOverview,
  lgpdPrinciples,
  lgpdRights,
  lgpdLegalBases,
  lgpdAiRisks,
  lgpdChecklist,
  lgpdSanctions,
  lgpdSensitiveData,
  lgpdComparison,
} from "@/data/lgpd";
import { ShieldCheck, Scale, FileWarning, BookCheck, AlertTriangle, Landmark, Lock, Users, Globe2, Info } from "lucide-react";
import { T } from "@/lib/i18n/context";

/** Data da última revisão do conteúdo deste guia. Atualize ao revisar o texto. */
const LGPD_REVIEWED_AT = "11 de novembro de 2026";

export const Route = createFileRoute("/lgpd")({
  head: () => ({
    meta: [
      { title: "LGPD e Inteligência Artificial — Atlas da IA" },
      { name: "description", content: "Guia completo da LGPD aplicada à IA: princípios, bases legais, direitos, riscos, checklist e sanções." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
      { property: "og:title", content: "LGPD e IA — Guia completo" },
      { property: "og:description", content: "Como a Lei Geral de Proteção de Dados se aplica a sistemas de inteligência artificial no Brasil." },
    ],
  }),
  component: Page,
});

const severityColors = {
  baixo: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  médio: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  alto: "bg-orange-500/15 text-orange-300 border-orange-500/30",
  crítico: "bg-red-500/15 text-red-300 border-red-500/30",
} as const;

function Page() {
  return (
    <div>
      <PageHeader
        eyebrow="Proteção de dados"
        title="LGPD e Inteligência Artificial"
        description="Guia prático e profundo da Lei Geral de Proteção de Dados aplicada a sistemas, produtos e usos de IA no Brasil."
      />
      <div className="mx-auto max-w-6xl px-6 pt-6">
        <aside role="note" className="flex gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm leading-relaxed">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          <p>
            <T>Material informativo e educacional. Não constitui parecer ou aconselhamento jurídico e não substitui a consulta a um profissional habilitado nem o texto oficial da Lei nº 13.709/2018 e das normas da ANPD.</T>{" "}
            <strong><T>Última revisão:</T> {LGPD_REVIEWED_AT}.</strong>
          </p>
        </aside>
      </div>
      <div className="mx-auto max-w-6xl px-6 py-8 space-y-12">
        {/* Visão geral */}
        <section className="rounded-2xl border border-primary/30 bg-gradient-surface p-6 md:p-8">
          <div className="flex items-start gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-primary shadow-glow">
              <ShieldCheck className="h-6 w-6 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{lgpdOverview.number}</div>
              <h2 className="font-display text-2xl font-semibold"><T>{lgpdOverview.fullName}</T></h2>
              <p className="mt-2 text-sm text-muted-foreground"><T>{lgpdOverview.scope}</T></p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <Stat label="Em vigor desde" value={lgpdOverview.inForceSince} />
                <Stat label="Regulador" value={lgpdOverview.regulator} />
                <Stat label="Multa máxima" value="2% do faturamento (até R$ 50 mi por infração)" />
              </div>
            </div>
          </div>
          <div className="mt-6 rounded-xl border border-primary/20 bg-primary/5 p-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-primary">
              <AlertTriangle className="h-4 w-4" /> <T>Por que isso importa para IA</T>
            </div>
            <p className="mt-2 text-sm"><T>{lgpdOverview.whyAi}</T></p>
          </div>
        </section>

        {/* Princípios */}
        <Section title="10 Princípios da LGPD (Art. 6º)" icon={<BookCheck className="h-5 w-5" />}>
          <div className="grid gap-3 md:grid-cols-2">
            {lgpdPrinciples.map((p, idx) => (
              <article key={p.id} className="rounded-2xl border border-border bg-card p-5">
                <div className="flex items-start gap-3">
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-primary text-xs font-semibold text-primary-foreground">{idx + 1}</div>
                  <div>
                    <h3 className="font-display font-semibold"><T>{p.title}</T></h3>
                    <p className="mt-1 text-sm text-muted-foreground"><T>{p.description}</T></p>
                    <div className="mt-2 rounded-md border border-dashed border-border bg-muted/30 p-2 text-xs">
                      <span className="font-medium text-primary"><T>Em IA:</T> </span><T>{p.example}</T>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* Bases legais */}
        <Section title="10 Bases Legais (Art. 7º e 11)" icon={<Scale className="h-5 w-5" />}>
          <p className="mb-4 text-sm text-muted-foreground"><T>Todo tratamento de dados pessoais precisa de pelo menos uma base legal. Em IA, é o ponto de partida do projeto.</T></p>
          <div className="grid gap-3 md:grid-cols-2">
            {lgpdLegalBases.map((b) => (
              <article key={b.id} className="rounded-2xl border border-border bg-card p-5">
                <h3 className="font-display font-semibold"><T>{b.title}</T></h3>
                <p className="mt-1 text-sm text-muted-foreground"><T>{b.description}</T></p>
                <div className="mt-2 text-xs"><span className="text-primary"><T>Quando usar:</T> </span><T>{b.whenToUse}</T></div>
              </article>
            ))}
          </div>
        </Section>

        {/* Direitos do titular */}
        <Section title="Direitos do titular (Art. 18 e 20)" icon={<Users className="h-5 w-5" />}>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {lgpdRights.map((r) => (
              <article key={r.id} className="rounded-2xl border border-border bg-card p-4">
                <div className="text-[10px] uppercase tracking-[0.18em] text-primary">{r.article}</div>
                <h3 className="mt-1 font-display text-sm font-semibold"><T>{r.title}</T></h3>
                <p className="mt-1 text-xs text-muted-foreground"><T>{r.description}</T></p>
              </article>
            ))}
          </div>
        </Section>

        {/* Dados sensíveis */}
        <Section title="Dados pessoais sensíveis (Art. 5º, II e Art. 11)" icon={<Lock className="h-5 w-5" />}>
          <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5">
            <p className="text-sm">
              <T>Recebem proteção reforçada. Em IA, modelos de visão (rosto), voz (clonagem) e saúde (diagnóstico) operam quase sempre com dados sensíveis.</T>
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {lgpdSensitiveData.map((d) => (
                <li key={d} className="flex items-center gap-2 text-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  <T>{d}</T>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {/* Riscos em IA */}
        <Section title="Principais riscos da IA sob a LGPD" icon={<FileWarning className="h-5 w-5" />}>
          <div className="grid gap-3 md:grid-cols-2">
            {lgpdAiRisks.map((r) => (
              <article key={r.id} className="rounded-2xl border border-border bg-card p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display font-semibold"><T>{r.risk}</T></h3>
                  <span className={`shrink-0 rounded border px-2 py-0.5 text-[10px] uppercase tracking-wider ${severityColors[r.severity]}`}><T>{r.severity}</T></span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground"><T>{r.description}</T></p>
                <div className="mt-3">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground"><T>Mitigações</T></div>
                  <ul className="mt-1 space-y-0.5 text-xs">
                    {r.mitigation.map((m) => <li key={m}>· <T>{m}</T></li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* Checklist */}
        <Section title="Checklist de conformidade para projetos de IA" icon={<BookCheck className="h-5 w-5" />}>
          <div className="grid gap-3 md:grid-cols-2">
            {lgpdChecklist.map((c) => (
              <article key={c.id} className="rounded-2xl border border-border bg-card p-5">
                <h3 className="font-display font-semibold"><T>{c.area}</T></h3>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {c.items.map((it) => (
                    <li key={it} className="flex items-start gap-2">
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-sm border border-primary/60 bg-primary/20" />
                      <span><T>{it}</T></span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        {/* Sanções */}
        <Section title="Sanções administrativas (Art. 52)" icon={<Landmark className="h-5 w-5" />}>
          <div className="rounded-2xl border border-red-500/30 bg-red-500/5 p-5">
            <ul className="grid gap-2 sm:grid-cols-2">
              {lgpdSanctions.map((s, i) => (
                <li key={s} className="flex items-start gap-2 text-sm">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-red-500/20 text-[10px] font-semibold text-red-300">{i + 1}</span>
                  <T>{s}</T>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {/* Comparação */}
        <Section title="LGPD × GDPR × EU AI Act" icon={<Globe2 className="h-5 w-5" />}>
          <div className="overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full text-sm">
              <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 text-left"><T>Tema</T></th>
                  <th className="px-4 py-3 text-left"><T>LGPD (BR)</T></th>
                  <th className="px-4 py-3 text-left"><T>GDPR (UE)</T></th>
                  <th className="px-4 py-3 text-left"><T>EU AI Act</T></th>
                </tr>
              </thead>
              <tbody>
                {lgpdComparison.map((row) => (
                  <tr key={row.topic} className="border-t border-border">
                    <td className="px-4 py-3 font-medium"><T>{row.topic}</T></td>
                    <td className="px-4 py-3 text-muted-foreground"><T>{row.lgpd}</T></td>
                    <td className="px-4 py-3 text-muted-foreground"><T>{row.gdpr}</T></td>
                    <td className="px-4 py-3 text-muted-foreground"><T>{row.aiAct}</T></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* Recursos */}
        <Section title="Recursos oficiais" icon={<Globe2 className="h-5 w-5" />}>
          <div className="grid gap-3 md:grid-cols-2">
            <ExtLink href="https://www.gov.br/anpd" title="ANPD" desc="Site oficial da Autoridade Nacional de Proteção de Dados." />
            <ExtLink href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" title="Texto da Lei 13.709/2018" desc="Versão consolidada no Planalto." />
            <ExtLink href="https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-publica-estudo-sobre-ia-generativa" title="Estudos da ANPD sobre IA" desc="Publicações e estudos da ANPD sobre IA generativa e dados pessoais." />
            <ExtLink href="https://www.in.gov.br" title="Marco Legal da IA (PL 2.338/2023)" desc="Projeto em tramitação no Congresso brasileiro." />
          </div>
        </Section>
      </div>
    </div>
  );
}

function Section({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section>
      <div className="mb-4 flex items-center gap-2">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-accent-foreground">{icon}</div>
        <h2 className="font-display text-xl font-semibold"><T>{title}</T></h2>
      </div>
      {children}
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-card/60 p-3">
      <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground"><T>{label}</T></div>
      <div className="mt-1 text-sm font-medium"><T>{value}</T></div>
    </div>
  );
}

function ExtLink({ href, title, desc }: { href: string; title: string; desc: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="rounded-2xl border border-border bg-card p-4 transition hover:border-primary/60">
      <div className="font-display font-semibold"><T>{title}</T></div>
      <div className="mt-1 text-sm text-muted-foreground"><T>{desc}</T></div>
    </a>
  );
}