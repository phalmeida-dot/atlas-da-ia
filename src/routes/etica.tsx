import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import {
  ShieldCheck,
  ArrowRight,
  Scale,
  Brain,
  Lock,
  Bug,
  Eye,
  Copyright,
  Briefcase,
  GraduationCap,
  Gavel,
  ClipboardList,
  Megaphone,
  TrendingUp,
  UserCheck,
  Fingerprint,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/etica")({
  head: () => ({ meta: [{ title: "Ética e impactos — Atlas da IA" }, { name: "description", content: "Riscos, regulação e impactos sociais da IA." }, { property: "og:title", content: "Ética e impactos — Atlas da IA" }, { property: "og:description", content: "Riscos, regulação e impactos sociais da IA." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

type Severity = "alta" | "media" | "baixa";
type Category = "Risco" | "Direito" | "Social" | "Econômico";

type Topic = {
  t: string;
  d: string;
  icon: typeof Brain;
  category: Category;
  severity: Severity;
  visual: "bias" | "halluc" | "privacy" | "security" | "responsible" | "ip" | "work" | "edu" | "law" | "gov" | "social" | "econ" | "decision" | "bio";
  cases: { title: string; body: string; source?: string }[];
  mitigations: string[];
  links?: { label: string; href: string }[];
};

const topics: Topic[] = [
  {
    t: "Vieses",
    d: "Modelos refletem e amplificam vieses dos dados. Mitigar exige curadoria, avaliação e governança.",
    icon: Scale, category: "Risco", severity: "alta", visual: "bias",
    cases: [
      { title: "COMPAS — risco criminal nos EUA", body: "Investigação da ProPublica mostrou que o algoritmo apontava risco de reincidência quase 2× maior para réus negros em relação a brancos com perfil semelhante.", source: "ProPublica, 2016" },
      { title: "Amazon — recrutamento", body: "Sistema interno de triagem de currículos foi descontinuado após penalizar candidatas mulheres em vagas de tecnologia.", source: "Reuters, 2018" },
    ],
    mitigations: ["Auditoria de dados e amostras", "Métricas de equidade por subgrupo", "Comitê de revisão humano", "Documentação (datasheets / model cards)"],
  },
  {
    t: "Alucinações",
    d: "Respostas plausíveis mas falsas. Use RAG, fontes e revisão humana em decisões críticas.",
    icon: Brain, category: "Risco", severity: "alta", visual: "halluc",
    cases: [
      { title: "Mata v. Avianca — citações inventadas", body: "Advogado nos EUA foi multado após apresentar petição com jurisprudência fabricada pelo ChatGPT.", source: "SDNY, 2023" },
      { title: "Google Bard — telescópio James Webb", body: "Demonstração inicial errou ao atribuir ao JWST a primeira foto de exoplaneta, derrubando ações da Alphabet." },
    ],
    mitigations: ["RAG com fontes verificáveis", "Citação obrigatória de trecho", "Revisão humana em decisões", "Avaliação contínua com benchmarks"],
  },
  {
    t: "Privacidade e LGPD",
    d: "Dados em prompts são dados pessoais quando identificáveis. A LGPD exige base legal, transparência e direito de revisão.",
    icon: Lock, category: "Direito", severity: "alta", visual: "privacy",
    cases: [
      { title: "Samsung — vazamento via ChatGPT", body: "Engenheiros colaram código-fonte e atas confidenciais no chatbot; empresa proibiu uso de IA generativa pública." },
      { title: "Garante italiano — bloqueio do ChatGPT", body: "Autoridade italiana de proteção de dados suspendeu o serviço por falta de base legal e controles de idade." },
    ],
    mitigations: ["Contas enterprise com opt-out de treino", "Minimização de dados no prompt", "DPIA antes do deploy", "Política de uso assinada"],
    links: [{ label: "Guia LGPD aplicada à IA", href: "/lgpd" }],
  },
  {
    t: "Segurança",
    d: "Prompt injection, exfiltração e abuso. Implemente guardrails e isolamento de ferramentas.",
    icon: Bug, category: "Risco", severity: "alta", visual: "security",
    cases: [
      { title: "Bing Chat — vazamento do prompt 'Sydney'", body: "Usuários extraíram instruções internas via injeção indireta em páginas." },
      { title: "Plugins com escopo amplo", body: "Agentes com acesso a e-mail e arquivos foram induzidos a exfiltrar dados a partir de conteúdo malicioso em sites." },
    ],
    mitigations: ["Separação clara entre instrução e dados", "Allowlist de ferramentas", "Sandbox para execução", "Logs e detecção de anomalia"],
  },
  {
    t: "Uso responsável",
    d: "Transparência sobre uso de IA, marcação de conteúdo gerado e consentimento.",
    icon: Sparkles, category: "Social", severity: "media", visual: "responsible",
    cases: [
      { title: "Levi's — modelos sintéticos", body: "Marca recuou após anunciar uso de modelos gerados por IA para 'aumentar diversidade' sem contratar pessoas reais." },
      { title: "Sports Illustrated — autores fictícios", body: "Revista foi acusada de publicar matérias assinadas por jornalistas inexistentes gerados por IA." },
    ],
    mitigations: ["Marcação visível de conteúdo gerado", "Disclosure em produtos e marketing", "Consentimento de imagem e voz", "Política editorial pública"],
  },
  {
    t: "Propriedade intelectual",
    d: "Treino com obras protegidas e direitos sobre conteúdo gerado seguem em debate jurídico.",
    icon: Copyright, category: "Direito", severity: "media", visual: "ip",
    cases: [
      { title: "NYT v. OpenAI / Microsoft", body: "Ação alega reprodução literal de matérias em respostas do ChatGPT e uso não autorizado em treino." },
      { title: "Getty v. Stability AI", body: "Banco de imagens processa Stability por treinar Stable Diffusion com seu acervo, incluindo marca d'água." },
    ],
    mitigations: ["Preferir modelos com dataset auditado", "Licenças explícitas para uso comercial", "Não republicar saída sem revisão", "Registrar processo criativo humano"],
  },
  {
    t: "Trabalho",
    d: "Tarefas mudam mais rápido que cargos. Requalificação e novos papéis são centrais.",
    icon: Briefcase, category: "Econômico", severity: "media", visual: "work",
    cases: [
      { title: "Greve do WGA / SAG-AFTRA", body: "Roteiristas e atores em Hollywood pararam por meses exigindo limites ao uso de IA generativa em roteiros e imagem." },
      { title: "BPO e atendimento", body: "Klarna relatou que seu assistente de IA realiza trabalho equivalente a 700 atendentes em tarefas repetitivas." },
    ],
    mitigations: ["Mapear tarefas, não cargos", "Plano de requalificação", "Acordo coletivo sobre uso de IA", "Métrica de qualidade, não só produtividade"],
  },
  {
    t: "Educação",
    d: "Ferramenta poderosa de tutoria, com riscos de dependência e plágio. Foco em pensamento crítico.",
    icon: GraduationCap, category: "Social", severity: "media", visual: "edu",
    cases: [
      { title: "Khanmigo — tutor IA em escolas", body: "Khan Academy usa GPT-4 como tutor socrático que faz perguntas em vez de entregar respostas prontas." },
      { title: "Bloqueio em redes públicas", body: "NYC Public Schools chegou a bloquear o ChatGPT em 2023; reverteu meses depois com diretrizes pedagógicas." },
    ],
    mitigations: ["Avaliação por processo, não só produto", "Tarefas com defesa oral", "Letramento em IA desde o básico", "Política clara de uso permitido"],
  },
  {
    t: "Regulação",
    d: "LGPD e PL 2.338/2023 no Brasil, AI Act na UE, iniciativas nos EUA e China. Tendência: risco e transparência.",
    icon: Gavel, category: "Direito", severity: "alta", visual: "law",
    cases: [
      { title: "EU AI Act", body: "Primeira lei abrangente do mundo classifica sistemas por risco — proíbe social scoring e exige avaliação para alto risco." },
      { title: "PL 2.338/2023 (Brasil)", body: "Marco Legal da IA em tramitação no Congresso segue lógica de risco e direitos da pessoa afetada." },
    ],
    mitigations: ["Classificar sistemas por risco", "Inventário de modelos em uso", "Avaliação de impacto algorítmico", "Acompanhar normas da ANPD"],
  },
  {
    t: "Governança",
    d: "Políticas internas, comitês, registro de uso, avaliação contínua e responsabilidade clara.",
    icon: ClipboardList, category: "Direito", severity: "media", visual: "gov",
    cases: [
      { title: "NIST AI RMF", body: "Framework americano voluntário virou referência prática para empresas estruturarem governança de IA." },
      { title: "ISO/IEC 42001", body: "Primeira norma internacional de sistema de gestão de IA, certificável e auditável." },
    ],
    mitigations: ["Comitê multidisciplinar de IA", "Inventário e classificação de uso", "Política de uso aceitável", "Trilha de auditoria por modelo"],
  },
  {
    t: "Impactos sociais",
    d: "Desinformação, deepfakes, concentração de poder e desigualdade no acesso.",
    icon: Megaphone, category: "Social", severity: "alta", visual: "social",
    cases: [
      { title: "Deepfake de Biden em robocalls", body: "Áudio sintético do presidente dos EUA foi usado em ligações para suprimir votos nas primárias de NH, em 2024." },
      { title: "Deepfakes íntimos não consentidos", body: "Estudantes brasileiras e estrangeiras tiveram imagens manipuladas e divulgadas em grupos — caso virou pauta legislativa." },
    ],
    mitigations: ["Marca d'água e proveniência (C2PA)", "Educação midiática", "Resposta rápida a incidentes", "Tipificação penal específica"],
  },
  {
    t: "Impactos econômicos",
    d: "Produtividade, novos mercados, custos energéticos e dependência de infraestrutura.",
    icon: TrendingUp, category: "Econômico", severity: "media", visual: "econ",
    cases: [
      { title: "Consumo energético dos data centers", body: "IEA projeta que IA pode dobrar a demanda elétrica de data centers até 2030, pressionando rede e emissões." },
      { title: "Concentração em poucos provedores", body: "Treino de modelos de fronteira depende de chips e nuvem de um punhado de empresas globais." },
    ],
    mitigations: ["Política multi-cloud", "Modelos abertos quando possível", "Métricas de custo por tarefa", "Eficiência energética no design"],
  },
  {
    t: "Decisão automatizada",
    d: "Art. 20 da LGPD garante revisão de decisões unicamente automatizadas que afetem o titular.",
    icon: UserCheck, category: "Direito", severity: "alta", visual: "decision",
    cases: [
      { title: "SyRI (Holanda)", body: "Tribunal declarou ilegal o sistema de detecção de fraude em benefícios sociais por violar direitos humanos e transparência." },
      { title: "Crédito e seguros no Brasil", body: "Procon e ANPD têm cobrado explicação sobre negativas automáticas baseadas em score." },
    ],
    mitigations: ["Human-in-the-loop em decisões sensíveis", "Direito de explicação ao titular", "Canal de contestação", "Registro de critérios usados"],
  },
  {
    t: "Dados sensíveis e biometria",
    d: "Face, voz e saúde são dados sensíveis sob LGPD. Visão e clonagem de voz exigem base legal específica.",
    icon: Fingerprint, category: "Direito", severity: "alta", visual: "bio",
    cases: [
      { title: "Clearview AI", body: "Empresa raspou bilhões de fotos públicas para reconhecimento facial e foi multada em vários países (incluindo Itália, Reino Unido e França)." },
      { title: "Reconhecimento facial na Bahia", body: "Operações usando câmeras com IA já levaram a prisões equivocadas de pessoas inocentes, em sua maioria negras." },
    ],
    mitigations: ["Consentimento específico e destacado", "Avaliação de impacto (RIPD)", "Limitar retenção e finalidade", "Auditoria de viés racial e de gênero"],
  },
];

const categories: { key: Category | "Todos"; label: string }[] = [
  { key: "Todos", label: "Todos" },
  { key: "Risco", label: "Riscos" },
  { key: "Direito", label: "Direito" },
  { key: "Social", label: "Sociais" },
  { key: "Econômico", label: "Econômicos" },
];

const severityStyle: Record<Severity, string> = {
  alta: "border-destructive/40 bg-destructive/10 text-destructive",
  media: "border-amber-500/40 bg-amber-500/10 text-amber-500",
  baixa: "border-emerald-500/40 bg-emerald-500/10 text-emerald-500",
};

const severityLabel: Record<Severity, string> = { alta: "Risco alto", media: "Risco médio", baixa: "Risco baixo" };

function TopicVisual({ kind }: { kind: Topic["visual"] }) {
  // Compact decorative SVG per topic — uses currentColor (text-primary)
  const common = "h-full w-full text-primary";
  switch (kind) {
    case "bias":
      return (
        <svg viewBox="0 0 200 80" className={common} fill="none" stroke="currentColor" strokeWidth="1.5">
          {[12, 24, 40, 28, 60, 44, 18].map((h, i) => (
            <rect key={i} x={10 + i * 26} y={70 - h} width="18" height={h} className={i % 2 ? "fill-primary/60" : "fill-primary/20"} />
          ))}
          <line x1="0" y1="70" x2="200" y2="70" />
        </svg>
      );
    case "halluc":
      return (
        <svg viewBox="0 0 200 80" className={common} fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M10 60 Q 50 10 100 50 T 190 30" />
          <circle cx="100" cy="50" r="4" className="fill-destructive" stroke="none" />
          <text x="108" y="46" fontSize="9" fill="currentColor">fato inventado</text>
        </svg>
      );
    case "privacy":
      return (
        <svg viewBox="0 0 200 80" className={common} fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="80" y="30" width="40" height="35" rx="4" className="fill-primary/10" />
          <path d="M88 30 V22 a12 12 0 0 1 24 0 V30" />
          <circle cx="100" cy="48" r="3" className="fill-primary" stroke="none" />
          <line x1="100" y1="51" x2="100" y2="58" />
        </svg>
      );
    case "security":
      return (
        <svg viewBox="0 0 200 80" className={common} fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M100 10 L150 25 V45 Q150 65 100 75 Q50 65 50 45 V25 Z" className="fill-primary/10" />
          <path d="M82 44 l12 12 l24 -24" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case "responsible":
      return (
        <svg viewBox="0 0 200 80" className={common} fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="60" cy="40" r="22" className="fill-primary/10" />
          <circle cx="60" cy="40" r="3" className="fill-primary" stroke="none" />
          <rect x="100" y="28" width="80" height="10" className="fill-primary/20" />
          <rect x="100" y="44" width="60" height="10" className="fill-primary/10" />
        </svg>
      );
    case "ip":
      return (
        <svg viewBox="0 0 200 80" className={common} fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="100" cy="40" r="24" />
          <text x="100" y="48" textAnchor="middle" fontSize="24" fill="currentColor">©</text>
        </svg>
      );
    case "work":
      return (
        <svg viewBox="0 0 200 80" className={common} fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M10 60 L 60 40 L 110 50 L 160 20 L 190 30" />
          {[10, 60, 110, 160, 190].map((x, i) => <circle key={i} cx={x} cy={[60, 40, 50, 20, 30][i]} r="3" className="fill-primary" stroke="none" />)}
        </svg>
      );
    case "edu":
      return (
        <svg viewBox="0 0 200 80" className={common} fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M30 40 L100 20 L170 40 L100 60 Z" className="fill-primary/15" />
          <path d="M100 60 V70" />
          <circle cx="100" cy="72" r="2" className="fill-primary" stroke="none" />
        </svg>
      );
    case "law":
      return (
        <svg viewBox="0 0 200 80" className={common} fill="none" stroke="currentColor" strokeWidth="1.5">
          <line x1="100" y1="12" x2="100" y2="68" />
          <line x1="60" y1="25" x2="140" y2="25" />
          <path d="M50 25 L70 50 H50 Z" className="fill-primary/20" />
          <path d="M130 25 L150 50 H130 Z" className="fill-primary/20" />
          <rect x="80" y="62" width="40" height="6" className="fill-primary/40" />
        </svg>
      );
    case "gov":
      return (
        <svg viewBox="0 0 200 80" className={common} fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="40" y="20" width="120" height="50" rx="4" className="fill-primary/10" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <line x1={50} y1={32 + i * 12} x2={70} y2={32 + i * 12} strokeWidth="3" />
              <line x1={78} y1={32 + i * 12} x2={150} y2={32 + i * 12} />
            </g>
          ))}
        </svg>
      );
    case "social":
      return (
        <svg viewBox="0 0 200 80" className={common} fill="none" stroke="currentColor" strokeWidth="1.5">
          {[
            [40, 40], [90, 25], [90, 55], [140, 20], [140, 40], [140, 60], [175, 30], [175, 50],
          ].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r="6" className="fill-primary/30" />)}
          <line x1="40" y1="40" x2="90" y2="25" />
          <line x1="40" y1="40" x2="90" y2="55" />
          <line x1="90" y1="25" x2="140" y2="20" />
          <line x1="90" y1="25" x2="140" y2="40" />
          <line x1="90" y1="55" x2="140" y2="60" />
          <line x1="140" y1="20" x2="175" y2="30" />
          <line x1="140" y1="40" x2="175" y2="30" />
          <line x1="140" y1="60" x2="175" y2="50" />
        </svg>
      );
    case "econ":
      return (
        <svg viewBox="0 0 200 80" className={common} fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M10 70 Q 50 60 80 50 T 150 25 L 190 15" />
          <line x1="10" y1="70" x2="190" y2="70" />
          <text x="160" y="12" fontSize="9" fill="currentColor">$</text>
        </svg>
      );
    case "decision":
      return (
        <svg viewBox="0 0 200 80" className={common} fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="20" y="30" width="40" height="20" rx="3" className="fill-primary/15" />
          <path d="M60 40 H90" />
          <polygon points="100,28 120,40 100,52 80,40" className="fill-primary/15" />
          <path d="M120 40 H150" />
          <circle cx="165" cy="40" r="10" className="fill-primary/30" />
        </svg>
      );
    case "bio":
      return (
        <svg viewBox="0 0 200 80" className={common} fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="100" cy="40" r="22" />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${88 + i * 3} 30 Q 100 ${20 + i * 4} ${112 - i * 3} 30`} />)}
        </svg>
      );
  }
}

function Page() {
  const [filter, setFilter] = useState<Category | "Todos">("Todos");
  const [selected, setSelected] = useState<Topic | null>(null);

  const filtered = useMemo(
    () => (filter === "Todos" ? topics : topics.filter((t) => t.category === filter)),
    [filter],
  );

  const stats = useMemo(() => ({
    total: topics.length,
    alta: topics.filter((t) => t.severity === "alta").length,
    direito: topics.filter((t) => t.category === "Direito").length,
    casos: topics.reduce((a, t) => a + t.cases.length, 0),
  }), []);

  return (
    <div>
      <PageHeader eyebrow="Contexto" title="Ética, direito e impactos" description="Visão equilibrada dos riscos, deveres e oportunidades em torno da IA — com casos reais e o que fazer." />
      <div className="mx-auto max-w-6xl px-6 py-8">
        <Link to="/lgpd" className="mb-6 flex items-center justify-between rounded-2xl border border-primary/30 bg-gradient-surface p-5 transition hover:border-primary/60">
          <div className="flex items-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary shadow-glow">
              <ShieldCheck className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Guia completo</div>
              <div className="font-display text-lg font-semibold">LGPD aplicada à IA no Brasil</div>
              <div className="text-sm text-muted-foreground">Princípios, bases legais, direitos, riscos, checklist e sanções.</div>
            </div>
          </div>
          <ArrowRight className="h-5 w-5 text-primary" />
        </Link>

        <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { l: "Temas", v: stats.total, i: ClipboardList },
            { l: "Alto risco", v: stats.alta, i: AlertTriangle },
            { l: "Jurídicos", v: stats.direito, i: Gavel },
            { l: "Casos reais", v: stats.casos, i: Eye },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl border border-border bg-card/60 p-4 backdrop-blur">
              <div className="flex items-center justify-between">
                <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{s.l}</div>
                <s.i className="h-4 w-4 text-primary" />
              </div>
              <div className="mt-2 font-display text-2xl">{s.v}</div>
            </div>
          ))}
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map((c) => {
            const active = filter === c.key;
            return (
              <button
                key={c.key}
                onClick={() => setFilter(c.key)}
                className={`rounded-full border px-4 py-1.5 text-sm transition ${
                  active
                    ? "border-primary bg-primary text-primary-foreground shadow-glow"
                    : "border-border bg-card/60 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.t}
                onClick={() => setSelected(t)}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 text-left transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-elegant"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition group-hover:opacity-100" />
                <div className="mb-3 h-20 w-full overflow-hidden rounded-lg border border-border bg-gradient-surface p-2">
                  <TopicVisual kind={t.visual} />
                </div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-display text-base font-semibold">{t.t}</h3>
                  </div>
                  <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-wider ${severityStyle[t.severity]}`}>
                    {severityLabel[t.severity]}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{t.d}</p>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <Badge variant="outline" className="border-border/60">{t.category}</Badge>
                  <span className="flex items-center gap-1 text-primary opacity-0 transition group-hover:opacity-100">
                    Ver casos e como mitigar <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-2xl">
          {selected && (
            <>
              <DialogHeader>
                <div className="mb-2 flex items-center gap-2">
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                    <selected.icon className="h-5 w-5" />
                  </div>
                  <span className={`rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-wider ${severityStyle[selected.severity]}`}>
                    {severityLabel[selected.severity]}
                  </span>
                  <Badge variant="outline">{selected.category}</Badge>
                </div>
                <DialogTitle className="font-display text-2xl">{selected.t}</DialogTitle>
                <DialogDescription>{selected.d}</DialogDescription>
              </DialogHeader>

              <div className="mt-2 overflow-hidden rounded-lg border border-border bg-gradient-surface p-3">
                <div className="h-24"><TopicVisual kind={selected.visual} /></div>
              </div>

              <div className="mt-4">
                <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  <XCircle className="h-3.5 w-3.5 text-destructive" /> Casos reais
                </div>
                <div className="space-y-2">
                  {selected.cases.map((c) => (
                    <div key={c.title} className="rounded-lg border border-border/60 bg-card/40 p-3">
                      <div className="text-sm font-semibold">{c.title}</div>
                      <div className="mt-1 text-sm text-muted-foreground">{c.body}</div>
                      {c.source && <div className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">Fonte: {c.source}</div>}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> Como mitigar
                </div>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {selected.mitigations.map((m) => (
                    <li key={m} className="flex items-start gap-2 rounded-lg border border-border/60 bg-card/40 p-2 text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selected.links && selected.links.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {selected.links.map((l) => (
                    <Button key={l.href} asChild variant="outline" size="sm">
                      <Link to={l.href}>
                        {l.label} <ExternalLink className="ml-1 h-3 w-3" />
                      </Link>
                    </Button>
                  ))}
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

