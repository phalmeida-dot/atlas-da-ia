import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import {
  Terminal,
  Download,
  KeyRound,
  Settings2,
  Play,
  ShieldAlert,
  ShieldCheck,
  Cpu,
  GitBranch,
  Sparkles,
  Copy,
  Check,
  AlertTriangle,
  Lock,
  Eye,
  Zap,
  Package,
  BookOpen,
  ExternalLink,
  Code2,
  FileSearch,
  Bug,
  TestTube,
  FileText,
  Rocket,
  Database,
  Wrench,
  TrendingUp,
  Users,
  DollarSign,
  Timer,
  Building2,
  Briefcase,
  Layers,
} from "lucide-react";

export const Route = createFileRoute("/opencode")({
  head: () => ({
    meta: [
      { title: "OpenCode — instalação, uso e riscos | Atlas da IA" },
      {
        name: "description",
        content:
          "Guia visual passo a passo para instalar e usar o OpenCode, agente de código open-source. Provedores, configuração e riscos.",
      },
      { property: "og:title", content: "OpenCode — guia prático | Atlas da IA" },
      { property: "og:description", content: "Instalação, configuração e cuidados do agente de código OpenCode." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

type Step = {
  n: number;
  t: string;
  icon: typeof Terminal;
  desc: string;
  code?: string;
  note?: string;
  tip?: string;
};

const installSteps: Step[] = [
  {
    n: 1,
    t: "Pré-requisitos",
    icon: Cpu,
    desc: "macOS, Linux ou Windows (WSL recomendado). Terminal moderno (iTerm2, Windows Terminal, Ghostty). Git instalado.",
    tip: "Se ainda não tem, instale Node.js 20+ — usado por muitas integrações e MCPs.",
  },
  {
    n: 2,
    t: "Instalar OpenCode",
    icon: Download,
    desc: "Um liner instala o binário no seu PATH. Roda em qualquer shell.",
    code: "# macOS / Linux\ncurl -fsSL https://opencode.ai/install | bash\n\n# Homebrew\nbrew install sst/tap/opencode\n\n# npm (multiplataforma)\nnpm i -g opencode-ai",
    note: "Em Windows, prefira WSL2 para evitar problemas de PTY.",
  },
  {
    n: 3,
    t: "Escolher o provedor de IA",
    icon: KeyRound,
    desc: "OpenCode é agnóstico. Você decide quem fornece o modelo — e paga por conta própria (BYOK).",
    code: "# Anthropic (Claude)\nexport ANTHROPIC_API_KEY=sk-ant-...\n\n# OpenAI (GPT)\nexport OPENAI_API_KEY=sk-...\n\n# Google (Gemini)\nexport GOOGLE_GENERATIVE_AI_API_KEY=...\n\n# Local com Ollama (privacidade total)\nollama pull qwen2.5-coder:14b",
    tip: "Coloque os exports no ~/.zshrc ou ~/.bashrc para persistir.",
  },
  {
    n: 4,
    t: "Configurar opencode.json",
    icon: Settings2,
    desc: "Arquivo opcional na raiz do projeto define modelo padrão, regras, MCPs e modo de permissão.",
    code: '{\n  "$schema": "https://opencode.ai/config.json",\n  "model": "anthropic/claude-sonnet-4-5",\n  "autoshare": false,\n  "instructions": [\n    "Sempre rode os testes após mudanças",\n    "Não toque em arquivos .env"\n  ]\n}',
  },
  {
    n: 5,
    t: "Abrir no seu projeto",
    icon: Play,
    desc: "Entre na pasta e rode opencode. A TUI abre, indexa o repositório e fica esperando seu comando.",
    code: "cd meu-projeto\nopencode",
    tip: "Use /help dentro da TUI para ver todos os comandos disponíveis.",
  },
  {
    n: 6,
    t: "Conversar e iterar",
    icon: Sparkles,
    desc: "Descreva a tarefa em PT-BR ou EN. O agente lê arquivos, propõe diffs e pede aprovação para mudanças e comandos.",
    code: '> Adicione autenticação por e-mail/senha no app,\n  crie a página /login e proteja /dashboard.\n  Use o Supabase já configurado em .env.',
    tip: "Aceite diffs um a um no início — depois ative auto quando confiar.",
  },
];

const permModes = [
  {
    k: "ask",
    t: "Ask (padrão)",
    icon: ShieldCheck,
    color: "border-emerald-500/40 bg-emerald-500/10 text-emerald-500",
    desc: "Pede confirmação antes de cada edição de arquivo e antes de cada comando shell. Seguro para começar.",
    risk: "Baixo",
  },
  {
    k: "auto",
    t: "Auto",
    icon: Eye,
    color: "border-amber-500/40 bg-amber-500/10 text-amber-500",
    desc: "Aplica edições de arquivo sem perguntar, mas ainda pede para rodar comandos sensíveis (git push, rm, deploy).",
    risk: "Médio",
  },
  {
    k: "yolo",
    t: "YOLO",
    icon: Zap,
    color: "border-destructive/40 bg-destructive/10 text-destructive",
    desc: "Executa tudo sem perguntar — incluindo comandos destrutivos. Só use em sandbox, container ou VM descartável.",
    risk: "Alto",
  },
];

const risks = [
  {
    t: "Execução de comandos perigosos",
    icon: AlertTriangle,
    d: "Em modo auto/yolo o agente pode rodar rm -rf, git push --force, drop database. Sempre revise propostas críticas.",
  },
  {
    t: "Vazamento de segredos",
    icon: Lock,
    d: "Arquivos .env, chaves SSH e tokens podem ser enviados ao provedor de IA junto do contexto. Configure .opencodeignore.",
  },
  {
    t: "Dependência do provedor",
    icon: GitBranch,
    d: "Mudança de preço, latência ou política do fornecedor afeta diretamente seu fluxo. Tenha plano B (Ollama local).",
  },
  {
    t: "Prompt injection via código",
    icon: ShieldAlert,
    d: "Issues, READMEs ou comentários maliciosos podem reprogramar o agente. Não dê yolo em repositório que aceita PRs externos.",
  },
  {
    t: "Custo descontrolado",
    icon: Package,
    d: "Sessões longas com contexto grande queimam tokens rápido. Monitore o uso pelo painel do provedor.",
  },
  {
    t: "Código sem revisão humana",
    icon: Eye,
    d: "Vibe coding sem leitura gera dívida técnica e bugs sutis. Sempre rode testes e revise o diff final.",
  },
];

const commands = [
  { c: "/help", d: "Lista todos os comandos da TUI" },
  { c: "/model", d: "Troca o modelo em uso na hora" },
  { c: "/init", d: "Cria opencode.json e indexa o projeto" },
  { c: "/sessions", d: "Lista e retoma sessões antigas" },
  { c: "/clear", d: "Limpa o contexto atual" },
  { c: "/share", d: "Gera link público da sessão (cuidado!)" },
  { c: "/undo", d: "Desfaz a última mudança aplicada" },
  { c: "/exit", d: "Sai da TUI" },
];

const capabilities = [
  {
    t: "Gerar features ponta-a-ponta",
    icon: Sparkles,
    d: "Cria rotas, componentes, schema de banco, migration e testes a partir de uma descrição em linguagem natural.",
    tags: ["frontend", "backend", "tests"],
  },
  {
    t: "Refatorar com segurança",
    icon: Code2,
    d: "Move, renomeia e extrai módulos atualizando todos os call sites via LSP. Sugere diffs revisáveis antes de aplicar.",
    tags: ["refactor", "LSP"],
  },
  {
    t: "Explorar repositórios desconhecidos",
    icon: FileSearch,
    d: "Indexa o projeto, responde 'onde mora X?', desenha o fluxo de uma feature e gera onboarding técnico em minutos.",
    tags: ["onboarding", "navegação"],
  },
  {
    t: "Caçar e corrigir bugs",
    icon: Bug,
    d: "Você cola o stack trace ou o log; ele localiza a causa raiz, propõe o fix, roda os testes e mostra o diff.",
    tags: ["debug", "stack trace"],
  },
  {
    t: "Escrever e rodar testes",
    icon: TestTube,
    d: "Cria suíte de testes unitários e de integração, executa, lê a saída vermelha e itera até passar.",
    tags: ["vitest", "jest", "pytest"],
  },
  {
    t: "Migrar de stack",
    icon: GitBranch,
    d: "JS→TS, REST→tRPC, Express→Fastify, Pages Router→App Router. Faz por arquivo com checkpoints.",
    tags: ["migração"],
  },
  {
    t: "Documentação e README",
    icon: FileText,
    d: "Gera README, ADRs, JSDoc/TSDoc e changelog a partir do histórico do git e do código atual.",
    tags: ["docs", "ADR"],
  },
  {
    t: "DevOps e infra-as-code",
    icon: Rocket,
    d: "Escreve Dockerfile, GitHub Actions, Terraform/CDK. Lê erros de CI e abre PR de correção.",
    tags: ["CI/CD", "Docker", "IaC"],
  },
  {
    t: "Banco de dados e queries",
    icon: Database,
    d: "Modela schema, gera migrations, otimiza queries SQL lentas e cria seeds com dados realistas.",
    tags: ["SQL", "Prisma", "Drizzle"],
  },
  {
    t: "Manutenção e upgrades",
    icon: Wrench,
    d: "Sobe versões de dependências, resolve breaking changes, lê CHANGELOGs e adapta o código.",
    tags: ["dependências"],
  },
  {
    t: "Code review automatizado",
    icon: Eye,
    d: "Roda contra um PR local apontando smells, riscos de segurança, cobertura faltante e sugestões.",
    tags: ["review", "qualidade"],
  },
  {
    t: "Integração com MCP",
    icon: Layers,
    d: "Conecta a servidores MCP (Linear, Jira, Notion, Postgres, Playwright) e usa ferramentas reais durante a sessão.",
    tags: ["MCP", "tools"],
  },
];

const examples = [
  {
    tag: "Feature",
    t: "Adicionar autenticação",
    time: "8–15 min",
    prompt:
      "Adicione login por e-mail/senha usando Supabase. Crie /login, /signup, proteja /dashboard e mostre o e-mail no header.",
    does: [
      "Lê o package.json e detecta o stack (Next, Vite, etc.)",
      "Instala @supabase/supabase-js e cria o client",
      "Gera as páginas, o middleware de proteção e o componente de header",
      "Roda o lint e mostra o diff para você aprovar",
    ],
    result: "Auth funcional em uma sessão, com formulário validado e rotas protegidas.",
  },
  {
    tag: "Bug",
    t: "Caçar erro de produção",
    time: "3–10 min",
    prompt:
      "Tô recebendo 'TypeError: Cannot read properties of undefined (reading map)' em /api/orders. Aqui está o stack: …",
    does: [
      "Busca o handler /api/orders no repositório",
      "Identifica que o retorno do Supabase pode vir null",
      "Adiciona guarda e teste de regressão",
      "Roda os testes — passa — e propõe o commit",
    ],
    result: "Bug reproduzido, corrigido e blindado com teste, sem abrir o navegador.",
  },
  {
    tag: "Refactor",
    t: "Extrair lógica duplicada",
    time: "5–12 min",
    prompt:
      "Tem lógica de formatar moeda repetida em 6 componentes. Extraia para um hook useCurrency e atualize todos.",
    does: [
      "Faz grep semântico pelos 6 usos",
      "Cria hooks/useCurrency.ts com opções pt-BR/USD",
      "Atualiza cada componente substituindo a função inline",
      "Roda typecheck e testes",
    ],
    result: "Código DRY, 6 arquivos limpos, 1 fonte única de verdade.",
  },
  {
    tag: "DevOps",
    t: "Pipeline de CI quebrada",
    time: "4–8 min",
    prompt: "A GitHub Action 'deploy' falhou. Aqui o log: … Conserta.",
    does: [
      "Lê o YAML em .github/workflows/deploy.yml",
      "Identifica que o Node 18 não suporta o pacote novo",
      "Sobe para Node 20 e ajusta cache",
      "Sugere abrir PR com a correção",
    ],
    result: "CI verde sem você abrir o YAML manualmente.",
  },
  {
    tag: "Docs",
    t: "Gerar README profissional",
    time: "2–5 min",
    prompt:
      "Esse repo não tem README. Gera um com instalação, scripts, stack, estrutura de pastas e exemplos.",
    does: [
      "Lê package.json, tsconfig, estrutura de src/",
      "Detecta scripts npm e variáveis de ambiente",
      "Escreve README.md em PT-BR com seções padronizadas",
      "Cria também um .env.example",
    ],
    result: "Repositório apresentável para clientes e novos devs no mesmo dia.",
  },
  {
    tag: "Migração",
    t: "JavaScript para TypeScript",
    time: "30 min – várias horas",
    prompt:
      "Converta progressivamente o diretório src/lib de JS para TS, mantendo tudo funcionando entre commits.",
    does: [
      "Configura tsconfig com allowJs",
      "Converte arquivo a arquivo inferindo tipos",
      "Roda os testes a cada conversão",
      "Para se algo quebrar e pede orientação",
    ],
    result: "Migração incremental, sem big-bang, segura para deploy contínuo.",
  },
];

const painPoints = [
  {
    problem: "Onboarding técnico demorado",
    context: "Novo dev leva 2 semanas para se localizar num monólito de 500k linhas.",
    solution: "Pergunte ao OpenCode 'como funciona o fluxo de checkout?' e tenha um mapa pronto.",
    saving: "2 semanas → 2 dias",
  },
  {
    problem: "Backlog de bugs pequenos sem dono",
    context: "Issues 'fáceis' acumulam porque ninguém quer parar feature para resolver.",
    solution: "Mutirão de 1 hora com o OpenCode no modo ask resolve 5–10 issues por sessão.",
    saving: "Reduz dívida visível em 60%",
  },
  {
    problem: "Cobertura de testes baixa",
    context: "Time não escreve testes porque já está atrasado em entregas.",
    solution: "Aponte para um módulo crítico e peça suíte de testes; o agente escreve, roda e ajusta.",
    saving: "Cobertura sobe de 20% para 70%+ em dias",
  },
  {
    problem: "Documentação eternamente desatualizada",
    context: "README e ADRs nunca acompanham o código real.",
    solution: "Skill 'docs-sync' regenera README, diagramas e changelog a cada release.",
    saving: "Docs sempre atuais, sem esforço humano",
  },
  {
    problem: "Code review virou gargalo",
    context: "Seniores ficam horas por dia revisando PRs com problemas óbvios.",
    solution: "OpenCode roda um pré-review automático apontando smells antes do PR chegar ao humano.",
    saving: "Tempo de review cai 40–60%",
  },
  {
    problem: "Upgrades de dependência adiados",
    context: "Pular várias versões major vira projeto de mês, então ninguém faz.",
    solution: "Agente lê CHANGELOGs, adapta breaking changes e abre PR atômico por dependência.",
    saving: "Dias de trabalho em vez de semanas",
  },
];

const metrics = [
  {
    label: "Velocidade de entrega",
    icon: Timer,
    value: "+30 a 55%",
    desc: "Tarefas de código rotineiras concluídas mais rápido (estudos GitHub Copilot e McKinsey).",
  },
  {
    label: "Time-to-market",
    icon: Rocket,
    value: "−40%",
    desc: "MVPs e features médias chegam à produção em menos da metade do tempo típico.",
  },
  {
    label: "Custo por feature",
    icon: DollarSign,
    value: "−25 a 45%",
    desc: "Mesma entrega com menos horas-dev, descontando o custo de tokens do provedor.",
  },
  {
    label: "Retenção de devs",
    icon: Users,
    value: "+15 a 25%",
    desc: "Devs reportam mais satisfação ao delegar tarefas repetitivas ao agente.",
  },
];

const businessImpacts = [
  {
    t: "Mais experimentos por trimestre",
    icon: TrendingUp,
    d: "Custo de testar uma hipótese cai; o time roda 2–3× mais experimentos no mesmo orçamento, acelerando aprendizado de produto.",
  },
  {
    t: "Menos dívida técnica acumulada",
    icon: Wrench,
    d: "Refatorações e upgrades que ficavam parados saem porque o esforço marginal é baixo. Base de código envelhece menos.",
  },
  {
    t: "Onboarding 5–10× mais rápido",
    icon: Users,
    d: "Novo contratado conversa com o agente sobre o repositório no primeiro dia. Tempo para primeira PR cai de semanas para dias.",
  },
  {
    t: "Menos lock-in com fornecedor",
    icon: ShieldCheck,
    d: "Por ser open-source e multi-provedor, a empresa troca de modelo conforme preço e qualidade — não fica refém de um único contrato.",
  },
  {
    t: "Conformidade e privacidade",
    icon: Lock,
    d: "Rodando com Ollama on-prem, código sensível nunca sai da rede da empresa — viabiliza uso em bancos, saúde e setor público.",
  },
  {
    t: "Padronização de qualidade",
    icon: ShieldCheck,
    d: "Regras em opencode.json e skills compartilhadas garantem que todo dev receba as mesmas convenções, testes e checks.",
  },
];

const personas = [
  {
    t: "Dev solo / freelancer",
    icon: Briefcase,
    d: "Entrega projetos completos para clientes em prazos antes inviáveis. Cobra por valor, não por hora.",
    gain: "2–3× mais projetos por mês",
  },
  {
    t: "Startup early-stage",
    icon: Rocket,
    d: "Time enxuto valida múltiplas hipóteses por sprint. Reduz necessidade de contratar para crescer.",
    gain: "Runway estendido 30–50%",
  },
  {
    t: "Squad em empresa média",
    icon: Users,
    d: "Cada dev vira mais autônomo em áreas fora da sua especialidade (front entende back e vice-versa).",
    gain: "Menos gargalo entre squads",
  },
  {
    t: "Engenharia de plataforma",
    icon: Layers,
    d: "Cria skills internas com padrões da empresa (logging, auth, observabilidade) e distribui para todos os times.",
    gain: "Qualidade uniforme em escala",
  },
  {
    t: "Setor regulado (banco, saúde, gov)",
    icon: ShieldCheck,
    d: "Roda 100% on-prem com Ollama, mantendo código e dados dentro do perímetro de compliance.",
    gain: "IA assistida sem expor dados",
  },
  {
    t: "Educação e pesquisa",
    icon: BookOpen,
    d: "Alunos aprendem programação conversando, professores criam exercícios automatizados, pesquisadores prototipam scripts.",
    gain: "Curva de aprendizado encurtada",
  },
];

function Page() {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);
  const copy = (txt: string, key: string) => {
    navigator.clipboard?.writeText(txt);
    setCopied(key);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Guia prático"
        title="OpenCode"
        description="Como instalar, configurar e usar com segurança a alternativa open-source ao Claude Code — passo a passo, com riscos explicados."
      />
      <div className="mx-auto max-w-6xl space-y-12 px-6 py-8">
        {/* Hero / TL;DR */}
        <section className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="h-1 bg-gradient-primary" />
          <div className="grid gap-6 p-6 md:grid-cols-3">
            <div className="md:col-span-2">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                O que é
              </div>
              <h2 className="mt-1 font-display text-2xl font-semibold">
                Agente de código no terminal, sem lock-in
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                OpenCode é um projeto distinto de OpenClaw e Hermes Agent. É um agente de IA open-source para programação que roda direto no seu
                terminal. Diferente do Claude Code, é agnóstico de provedor — você escolhe entre
                Anthropic, OpenAI, Google, Groq, OpenRouter ou modelos locais via Ollama — e o
                código é 100% auditável (MIT).
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Open-source", "Multi-provedor", "TUI bonita", "Local com Ollama", "MCP-ready"].map(
                  (t) => (
                    <span
                      key={t}
                      className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-[11px] text-primary"
                    >
                      {t}
                    </span>
                  )
                )}
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href="https://opencode.ai"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90"
                >
                  Site oficial <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href="https://opencode.ai/docs"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs hover:border-primary/40"
                >
                  <BookOpen className="h-3 w-3" /> Docs
                </a>
                <Link
                  to="/catalogo"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs hover:border-primary/40"
                >
                  Ver no catálogo
                </Link>
              </div>
              <Link to="/hermes" className="mt-4 inline-flex items-center gap-2 text-sm text-primary hover:underline">Hermes Agent — memória, skills e automação →</Link>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Instalação rápida
              </div>
              <pre className="mt-2 overflow-x-auto rounded-lg bg-background/80 p-3 font-mono text-[11px] leading-relaxed">
{`curl -fsSL https://opencode.ai/install | bash
export ANTHROPIC_API_KEY=sk-ant-...
cd meu-projeto && opencode`}
              </pre>
              <button
                onClick={() =>
                  copy(
                    "curl -fsSL https://opencode.ai/install | bash",
                    "quick"
                  )
                }
                className="mt-2 inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[11px] hover:border-primary/40"
              >
                {copied === "quick" ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-500" /> Copiado
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" /> Copiar
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* O que ele pode fazer — capacidades */}
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold">O que o OpenCode pode fazer</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Não é só autocomplete. É um agente que lê o repositório, planeja, edita arquivos, roda
            comandos, valida o resultado e te entrega o diff.
          </p>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.t}
                  className="group rounded-2xl border border-border bg-card p-4 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-elegant"
                >
                  <div className="flex items-center gap-2">
                    <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="font-display text-sm font-semibold">{c.t}</div>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{c.d}</p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {c.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border bg-muted/40 px-2 py-0.5 text-[10px] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Exemplos práticos / prompts reais */}
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold">Exemplos práticos do dia a dia</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Prompts reais que você pode digitar dentro da TUI — e o que o agente faz a partir deles.
          </p>
          <div className="grid gap-3 md:grid-cols-2">
            {examples.map((ex, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div className="flex items-center justify-between border-b border-border bg-muted/30 px-4 py-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-primary">
                      {ex.tag}
                    </span>
                    <span className="font-display text-sm font-semibold">{ex.t}</span>
                  </div>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    ⏱ {ex.time}
                  </span>
                </div>
                <div className="space-y-3 p-4">
                  <div>
                    <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Você digita
                    </div>
                    <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg bg-background/80 p-3 font-mono text-[11px] leading-relaxed text-primary">
                      {`> ${ex.prompt}`}
                    </pre>
                  </div>
                  <div>
                    <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      O agente faz
                    </div>
                    <ul className="space-y-1 text-xs text-muted-foreground">
                      {ex.does.map((step, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-emerald-500/15 font-mono text-[9px] text-emerald-500">
                            {j + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-2.5 text-[11px]">
                    <span className="font-medium text-emerald-500">Resultado: </span>
                    <span className="text-muted-foreground">{ex.result}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Soluções para problemas comuns */}
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold">Problemas do dia a dia que ele resolve</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Situações reais em que o OpenCode encurta horas de trabalho braçal.
          </p>
          <div className="grid gap-3 md:grid-cols-2">
            {painPoints.map((p, i) => (
              <div key={i} className="rounded-2xl border border-border bg-card p-4">
                <div className="flex items-start gap-3">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-destructive/10 text-destructive">
                    <AlertTriangle className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="font-display text-sm font-semibold">{p.problem}</div>
                    <p className="mt-1 text-xs text-muted-foreground">{p.context}</p>
                  </div>
                </div>
                <div className="mt-3 flex items-start gap-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3">
                  <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-emerald-500/15 text-emerald-500">
                    <Check className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-medium text-emerald-500">{p.solution}</div>
                    <div className="mt-1 font-mono text-[10px] text-muted-foreground">
                      ↓ {p.saving}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Impacto em empresas */}
        <section className="overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary/10 via-card to-transparent p-6">
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-primary" />
            <h2 className="font-display text-xl font-semibold">Impacto no desempenho das empresas</h2>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Por que times de engenharia estão adotando agentes como OpenCode — e o que muda nos
            números do negócio.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.label}
                  className="rounded-xl border border-border bg-card p-4"
                >
                  <div className="flex items-center gap-2">
                    <div className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {m.label}
                    </div>
                  </div>
                  <div className="mt-3 font-display text-2xl font-semibold text-primary">
                    {m.value}
                  </div>
                  <div className="mt-1 text-[11px] text-muted-foreground">{m.desc}</div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {businessImpacts.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.t}
                  className="rounded-xl border border-border bg-card/80 p-4 backdrop-blur"
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-primary" />
                    <div className="font-display text-sm font-semibold">{b.t}</div>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{b.d}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl border border-amber-500/30 bg-amber-500/5 p-3 text-xs">
            <div className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
              <p className="text-muted-foreground">
                <strong className="text-foreground">Números são referências de mercado</strong>{" "}
                (DORA 2024, GitHub Copilot studies, McKinsey AI 2024). O ganho real depende da
                maturidade do time, qualidade da base de código e disciplina de revisão. Sem
                guardrails, o efeito pode ser inverso.
              </p>
            </div>
          </div>
        </section>

        {/* Casos por perfil */}
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold">Quem ganha mais com o OpenCode</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Diferentes perfis extraem valor diferente — veja onde encaixa no seu time.
          </p>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {personas.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.t}
                  className="rounded-2xl border border-border bg-card p-4 transition hover:-translate-y-0.5 hover:border-primary/40"
                >
                  <div className="flex items-center gap-2">
                    <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="font-display text-sm font-semibold">{p.t}</div>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{p.d}</p>
                  <div className="mt-3 rounded-lg border border-primary/20 bg-primary/5 p-2 text-[11px] text-primary">
                    Ganho típico: {p.gain}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Passo a passo */}
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold">Passo a passo de instalação e uso</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Clique em uma etapa para ver os detalhes e copiar os comandos.
          </p>

          <div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {installSteps.map((s, i) => {
              const Icon = s.icon;
              const isActive = i === active;
              return (
                <button
                  key={s.t}
                  onClick={() => setActive(i)}
                  className={`group relative flex flex-col items-center gap-1.5 rounded-xl border p-3 text-center transition ${
                    isActive
                      ? "border-primary bg-primary/10 shadow-glow"
                      : "border-border bg-card hover:-translate-y-0.5 hover:border-primary/40"
                  }`}
                >
                  <div className="absolute left-1 top-1 font-mono text-[9px] text-muted-foreground">
                    {String(s.n).padStart(2, "0")}
                  </div>
                  <div
                    className={`grid h-10 w-10 place-items-center rounded-lg ${
                      isActive
                        ? "bg-gradient-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground group-hover:text-primary"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="text-[11px] font-semibold leading-tight">{s.t}</div>
                </button>
              );
            })}
          </div>

          {(() => {
            const s = installSteps[active];
            const Icon = s.icon;
            return (
              <div className="overflow-hidden rounded-2xl border border-border bg-card">
                <div className="h-1 bg-gradient-primary" />
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                        Etapa {s.n} de {installSteps.length}
                      </div>
                      <h3 className="font-display text-2xl font-semibold">{s.t}</h3>
                      <p className="text-sm text-muted-foreground">{s.desc}</p>
                    </div>
                  </div>

                  {s.code && (
                    <div className="relative mt-4">
                      <pre className="overflow-x-auto rounded-xl border border-border bg-background/80 p-4 font-mono text-[12px] leading-relaxed">
                        {s.code}
                      </pre>
                      <button
                        onClick={() => { if (s.code) copy(s.code, `step-${s.n}`); }}
                        className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md border border-border bg-card px-2 py-1 text-[11px] hover:border-primary/40"
                      >
                        {copied === `step-${s.n}` ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-500" /> Copiado
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" /> Copiar
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  {s.note && (
                    <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/5 p-3 text-xs">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                      <span>{s.note}</span>
                    </div>
                  )}
                  {s.tip && (
                    <div className="mt-2 flex items-start gap-2 rounded-lg border border-primary/30 bg-primary/5 p-3 text-xs">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{s.tip}</span>
                    </div>
                  )}

                  <div className="mt-5 flex items-center justify-between">
                    <button
                      onClick={() => setActive((a) => Math.max(0, a - 1))}
                      disabled={active === 0}
                      className="rounded-full border border-border px-3 py-1 text-xs transition hover:border-primary/40 disabled:opacity-40"
                    >
                      ← Anterior
                    </button>
                    <div className="mx-4 h-1 flex-1 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full bg-gradient-primary transition-all"
                        style={{ width: `${((active + 1) / installSteps.length) * 100}%` }}
                      />
                    </div>
                    <button
                      onClick={() => setActive((a) => Math.min(installSteps.length - 1, a + 1))}
                      disabled={active === installSteps.length - 1}
                      className="rounded-full border border-primary bg-primary px-3 py-1 text-xs text-primary-foreground transition disabled:opacity-40"
                    >
                      Próxima →
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}
        </section>

        {/* Modos de permissão */}
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold">Modos de permissão</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            O que o agente pode fazer sem te perguntar. Comece em <strong>ask</strong>, suba o nível
            só quando confiar.
          </p>
          <div className="grid gap-3 md:grid-cols-3">
            {permModes.map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.k}
                  className="rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:shadow-elegant"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`grid h-9 w-9 place-items-center rounded-lg border ${m.color}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="font-display text-base font-semibold">{m.t}</div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          --mode {m.k}
                        </div>
                      </div>
                    </div>
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] ${m.color}`}>
                      Risco {m.risk}
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{m.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Riscos */}
        <section>
          <div className="mb-3 flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-destructive" />
            <h2 className="font-display text-xl font-semibold">Riscos e cuidados</h2>
          </div>
          <p className="mb-4 text-sm text-muted-foreground">
            Um agente que edita arquivos e roda comandos no seu computador exige higiene. Os 6 pontos
            abaixo cobrem 90% dos incidentes reais relatados.
          </p>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {risks.map((r) => {
              const Icon = r.icon;
              return (
                <div
                  key={r.t}
                  className="rounded-xl border border-destructive/20 bg-destructive/5 p-4 transition hover:border-destructive/40"
                >
                  <div className="flex items-center gap-2">
                    <div className="grid h-8 w-8 place-items-center rounded-lg bg-destructive/10 text-destructive">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="font-display text-sm font-semibold">{r.t}</div>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{r.d}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Comandos úteis */}
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold">Comandos úteis da TUI</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Atalhos digitados dentro do prompt do OpenCode.
          </p>
          <div className="grid gap-2 md:grid-cols-2">
            {commands.map((c) => (
              <div
                key={c.c}
                className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-3 py-2"
              >
                <code className="rounded-md bg-muted px-2 py-0.5 font-mono text-[12px] text-primary">
                  {c.c}
                </code>
                <span className="text-xs text-muted-foreground">{c.d}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Boas práticas */}
        <section className="overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary/5 to-transparent p-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-emerald-500" />
            <h2 className="font-display text-xl font-semibold">Checklist de uso seguro</h2>
          </div>
          <ul className="mt-3 grid gap-2 text-sm md:grid-cols-2">
            {[
              "Adicione .env, *.pem, .ssh/ ao .opencodeignore",
              "Comece sempre em modo ask",
              "Rode em um worktree ou branch separado",
              "Habilite testes automáticos antes de aceitar diffs grandes",
              "Defina um teto de gasto no painel do provedor",
              "Não use yolo em máquina pessoal — use container/VM",
              "Audite skills/MCPs de terceiros antes de instalar",
              "Faça commits pequenos para reverter fácil",
            ].map((i) => (
              <li key={i} className="flex items-start gap-2 rounded-lg border border-border bg-card p-3 text-xs">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                <span>{i}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Comparativo curto */}
        <section>
          <h2 className="mb-4 font-display text-xl font-semibold">OpenCode vs Claude Code vs Cursor</h2>
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full text-xs">
              <thead className="bg-muted/40 text-muted-foreground">
                <tr>
                  <th className="p-3 text-left font-medium">Critério</th>
                  <th className="p-3 text-left font-medium">OpenCode</th>
                  <th className="p-3 text-left font-medium">Claude Code</th>
                  <th className="p-3 text-left font-medium">Cursor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Open-source", "Sim (MIT)", "Não", "Não"],
                  ["Multi-provedor", "Sim", "Só Anthropic", "Sim"],
                  ["Interface", "Terminal (TUI)", "Terminal", "IDE (fork VS Code)"],
                  ["Roda local (Ollama)", "Sim", "Não", "Limitado"],
                  ["Custo da ferramenta", "Grátis (paga só o modelo)", "Plano Anthropic", "Assinatura"],
                  ["MCP", "Sim", "Sim", "Sim"],
                ].map((row) => (
                  <tr key={row[0]} className="bg-card">
                    <td className="p-3 font-medium">{row[0]}</td>
                    <td className="p-3 text-muted-foreground">{row[1]}</td>
                    <td className="p-3 text-muted-foreground">{row[2]}</td>
                    <td className="p-3 text-muted-foreground">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}