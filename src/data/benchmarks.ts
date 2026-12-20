export interface BenchmarkRow {
  model: string;
  company: string;
  mmlu: number; // % geral
  humanEval: number; // % código
  gpqa: number; // raciocínio científico
  math: number;
  context: number; // mil tokens
  releaseYear: number;
}

/**
 * Estado desta tabela. Os números abaixo são valores de referência arredondados, compilados de
 * leaderboards públicos, e NÃO foram conferidos linha a linha na fonte. Ao conferir uma linha,
 * registre a fonte e a data; nunca inclua modelo ou número não confirmado.
 */
export const BENCHMARKS_STATUS = {
  conferidoLinhaALinha: false,
  ultimaEdicao: "2026-11-11",
} as const;

export const benchmarks: BenchmarkRow[] = [
  { model: "GPT-5", company: "OpenAI", mmlu: 92, humanEval: 96, gpqa: 75, math: 94, context: 400, releaseYear: 2025 },
  { model: "Claude 4.5 Sonnet", company: "Anthropic", mmlu: 91, humanEval: 93, gpqa: 72, math: 90, context: 200, releaseYear: 2025 },
  { model: "Gemini 2.5 Pro", company: "Google", mmlu: 90, humanEval: 89, gpqa: 70, math: 92, context: 2000, releaseYear: 2025 },
  { model: "GPT-4o", company: "OpenAI", mmlu: 88, humanEval: 90, gpqa: 53, math: 76, context: 128, releaseYear: 2024 },
  { model: "Llama 3.1 405B", company: "Meta", mmlu: 87, humanEval: 89, gpqa: 51, math: 73, context: 128, releaseYear: 2024 },
  { model: "DeepSeek R1", company: "DeepSeek", mmlu: 89, humanEval: 91, gpqa: 71, math: 95, context: 128, releaseYear: 2025 },
  { model: "Grok 4", company: "xAI", mmlu: 87, humanEval: 86, gpqa: 65, math: 88, context: 256, releaseYear: 2025 },
  { model: "Mistral Large 2", company: "Mistral", mmlu: 84, humanEval: 84, gpqa: 48, math: 71, context: 128, releaseYear: 2024 },
];

export interface PriceRow {
  model: string;
  company: string;
  inputPer1M: number; // USD por 1M tokens entrada
  outputPer1M: number; // USD por 1M tokens saída
  tier: "premium" | "balanceado" | "econômico";
  /** Condição do preço publicado (faixa de contexto, promoção com data, horário). */
  note?: string;
}

/**
 * Preços por token lidos nas páginas oficiais dos fornecedores na data abaixo
 * (preço padrão, sem cache, lote ou contexto longo). Ao atualizar, releia cada fonte
 * e troque a data; nunca inclua modelo ou valor que não esteja na página oficial.
 */
export const PRICING_VERIFIED_AT = "2026-11-11";

export const pricingSources: { company: string; url: string }[] = [
  { company: "OpenAI", url: "https://developers.openai.com/api/docs/pricing" },
  { company: "Anthropic", url: "https://platform.claude.com/docs/en/about-claude/pricing" },
  { company: "Google", url: "https://aistudio.google.com/docs/pricing" },
  { company: "xAI", url: "https://docs.x.ai/docs/models" },
  { company: "DeepSeek", url: "https://api-docs.deepseek.com/quick_start/pricing" },
  { company: "Mistral", url: "https://mistral.ai/pricing" },
];

export const pricing: PriceRow[] = [
  { model: "GPT-6.1 Sol", company: "OpenAI", inputPer1M: 2, outputPer1M: 10, tier: "balanceado" },
  { model: "GPT-6 Astra", company: "OpenAI", inputPer1M: 10, outputPer1M: 50, tier: "premium" },
  { model: "GPT-6.1 Terra", company: "OpenAI", inputPer1M: 1, outputPer1M: 5, tier: "balanceado" },
  { model: "GPT-6 Luna", company: "OpenAI", inputPer1M: 0.1, outputPer1M: 0.5, tier: "econômico" },
  { model: "Claude Fable 5.2", company: "Anthropic", inputPer1M: 8, outputPer1M: 40, tier: "premium" },
  { model: "Claude Opus 5.5", company: "Anthropic", inputPer1M: 4, outputPer1M: 20, tier: "premium" },
  { model: "Claude Sonnet 5.5", company: "Anthropic", inputPer1M: 2, outputPer1M: 10, tier: "balanceado" },
  { model: "Claude Haiku 5.5", company: "Anthropic", inputPer1M: 0.1, outputPer1M: 0.5, tier: "econômico", note: "Prompts de até 100 mil tokens; acima disso, US$ 0,50 e US$ 2,50." },
  { model: "Gemini 4 Carbon", company: "Google", inputPer1M: 2, outputPer1M: 10, tier: "premium", note: "Preço até 30/11/2026; a partir de 01/12/2026, US$ 4 e US$ 20." },
  { model: "Gemini 3.8 Flash", company: "Google", inputPer1M: 0.75, outputPer1M: 3.75, tier: "balanceado", note: "Preço até 31/12/2026; a partir de 01/01/2027, US$ 1,50 e US$ 7,50." },
  { model: "Gemini 3.5 Flash-Lite", company: "Google", inputPer1M: 0.3, outputPer1M: 2.5, tier: "econômico" },
  { model: "Grok 4.7", company: "xAI", inputPer1M: 2, outputPer1M: 6, tier: "balanceado", note: "Prompts abaixo de 200 mil tokens; acima disso, o dobro." },
  { model: "DeepSeek V4 Pro", company: "DeepSeek", inputPer1M: 1.32, outputPer1M: 3.96, tier: "balanceado", note: "Preço em horário de pico; fora do pico, metade." },
  { model: "DeepSeek Flash", company: "DeepSeek", inputPer1M: 0.3, outputPer1M: 1.2, tier: "econômico", note: "Preço em horário de pico; fora do pico, metade." },
  { model: "Mistral Large", company: "Mistral", inputPer1M: 0.5, outputPer1M: 1.5, tier: "econômico" },
];

export const adoptionBySector = [
  { sector: "Tecnologia", adoption: 78 },
  { sector: "Finanças", adoption: 65 },
  { sector: "Saúde", adoption: 52 },
  { sector: "Educação", adoption: 48 },
  { sector: "Varejo", adoption: 58 },
  { sector: "Indústria", adoption: 41 },
  { sector: "Governo", adoption: 33 },
  { sector: "Jurídico", adoption: 44 },
];

export const investmentByYear = [
  { year: 2018, billions: 38 },
  { year: 2019, billions: 50 },
  { year: 2020, billions: 68 },
  { year: 2021, billions: 94 },
  { year: 2022, billions: 91 },
  { year: 2023, billions: 154 },
  { year: 2024, billions: 235 },
  { year: 2025, billions: 320 },
];

// ============================================================
// Custo Total de Propriedade (TCO) — equipes + infra + APIs
// Valores aproximados em USD/mês para um produto SaaS de médio
// porte (~100 mil chamadas/mês). Sintetizado com auxílio de IA
// a partir de faixas públicas de mercado (Glassdoor, Levels.fyi,
// AWS/GCP pricing, OpenAI/Anthropic pricing pages).
// ============================================================

export interface TcoScenario {
  name: string;
  description: string;
  team: number;          // USD/mês equipe
  infra: number;         // USD/mês infra/cloud
  apis: number;          // USD/mês APIs de LLM
  tooling: number;       // IDEs, observabilidade, etc.
  monthlyTotal: number;  // soma
  yearlyTotal: number;   // x12
  highlight?: string;
}

export const tcoScenarios: TcoScenario[] = [
  {
    name: "Equipe tradicional (sem IA assistida)",
    description: "1 PM + 2 devs full-stack + 1 designer + 1 QA. Stack convencional, sem copilots.",
    team: 38000,
    infra: 1200,
    apis: 0,
    tooling: 400,
    monthlyTotal: 39600,
    yearlyTotal: 475200,
    highlight: "Baseline",
  },
  {
    name: "Equipe com Copilot + ChatGPT Team",
    description: "Mesma equipe, mas com GitHub Copilot e ChatGPT Team em todos os assentos.",
    team: 38000,
    infra: 1200,
    apis: 350,
    tooling: 600,
    monthlyTotal: 40150,
    yearlyTotal: 481800,
    highlight: "+1% custo, ~30% ganho de velocidade",
  },
  {
    name: "Equipe enxuta com Vibe Coding (Lovable / v0 / Bolt)",
    description: "1 PM + 1 dev sênior + 1 designer. Geram interfaces e CRUDs por prompt.",
    team: 19000,
    infra: 400,
    apis: 200,
    tooling: 350,
    monthlyTotal: 19950,
    yearlyTotal: 239400,
    highlight: "−50% custo vs. baseline",
  },
  {
    name: "Solo founder com OpenCode + Claude Skills",
    description: "1 pessoa operando agente de código no terminal com skills customizadas.",
    team: 8000,
    infra: 250,
    apis: 400,
    tooling: 200,
    monthlyTotal: 8850,
    yearlyTotal: 106200,
    highlight: "−78% custo vs. baseline",
  },
  {
    name: "Time enterprise com modelo próprio (fine-tuning)",
    description: "8 engenheiros de ML + GPUs dedicadas + MLOps + LLM proprietário fine-tunado.",
    team: 145000,
    infra: 22000,
    apis: 1500,
    tooling: 2500,
    monthlyTotal: 171000,
    yearlyTotal: 2052000,
    highlight: "Para dados sensíveis ou volume massivo",
  },
];

// Faixa salarial mensal (USD) de papéis-chave em IA — Brasil e EUA
export interface RoleSalary {
  role: string;
  brMin: number; brMax: number; // R$ mil/mês
  usMin: number; usMax: number; // US$ mil/ano (total comp)
}

export const roleSalaries: RoleSalary[] = [
  { role: "ML Engineer Pleno",       brMin: 18, brMax: 32, usMin: 180, usMax: 280 },
  { role: "ML Engineer Sênior",      brMin: 28, brMax: 55, usMin: 250, usMax: 450 },
  { role: "Data Scientist Pleno",    brMin: 15, brMax: 28, usMin: 150, usMax: 240 },
  { role: "AI Product Manager",      brMin: 22, brMax: 45, usMin: 200, usMax: 380 },
  { role: "Prompt Engineer",         brMin: 12, brMax: 25, usMin: 120, usMax: 220 },
  { role: "MLOps / Infra GPU",       brMin: 20, brMax: 40, usMin: 200, usMax: 350 },
  { role: "AI Safety / Red Team",    brMin: 25, brMax: 50, usMin: 220, usMax: 400 },
  { role: "Pesquisador IA (PhD)",    brMin: 35, brMax: 90, usMin: 350, usMax: 900 },
];

// Custo de infraestrutura (GPU/TPU) — USD/hora on-demand
export interface InfraRow {
  hardware: string;
  provider: string;
  hourly: number;
  use: string;
}

export const infraCosts: InfraRow[] = [
  { hardware: "NVIDIA H100 80GB",  provider: "AWS / GCP / Azure", hourly: 4.5,  use: "Treino de LLMs até 70B" },
  { hardware: "NVIDIA A100 80GB",  provider: "AWS / GCP",         hourly: 3.0,  use: "Fine-tuning, inferência pesada" },
  { hardware: "NVIDIA L40S 48GB",  provider: "AWS / Lambda",      hourly: 1.6,  use: "Inferência multimodal" },
  { hardware: "NVIDIA T4 16GB",    provider: "GCP / AWS",         hourly: 0.35, use: "Inferência leve, embeddings" },
  { hardware: "Google TPU v5e",    provider: "GCP",               hourly: 1.2,  use: "Treino otimizado JAX/TF" },
  { hardware: "Apple M3 Ultra",    provider: "On-premise",        hourly: 0.12, use: "Dev local com LM Studio / Ollama" },
];

// Casos concretos: o que dá pra fazer com cada faixa de orçamento
export interface UseCase {
  budget: string;
  title: string;
  what: string;
  stack: string;
  outcome: string;
}

export const useCases: UseCase[] = [
  {
    budget: "Até US$ 50/mês",
    title: "Chatbot interno para FAQ",
    what: "Atende dúvidas recorrentes de RH, suporte ou vendas com base em PDFs e Notion.",
    stack: "Claude Haiku + RAG simples (Supabase pgvector) + Lovable UI",
    outcome: "Reduz 60–80% dos tickets repetitivos. ROI em < 1 mês.",
  },
  {
    budget: "US$ 200–500/mês",
    title: "Copiloto comercial (SDR automatizado)",
    what: "Lê CRM, escreve e-mails personalizados, agenda follow-ups e prepara dossiês de leads.",
    stack: "GPT-5 mini + n8n + HubSpot + Vibe Coding (Lovable) pra dashboard",
    outcome: "1 SDR humano + IA = 3 SDRs tradicionais. Payback ~2 meses.",
  },
  {
    budget: "US$ 1–3 mil/mês",
    title: "Agente de código contínuo (OpenCode)",
    what: "Roda no terminal do servidor, lê o repositório, abre PRs, escreve testes e responde issues.",
    stack: "OpenCode + Claude Sonnet + Claude Skills customizadas + GitHub Actions",
    outcome: "Squad de 4 entrega como 6–8. Bugs resolvidos durante a madrugada.",
  },
  {
    budget: "US$ 5–15 mil/mês",
    title: "Plataforma SaaS com IA generativa nativa",
    what: "Produto vertical (jurídico, médico, educacional) com geração, busca semântica e voz.",
    stack: "GPT-5 + Gemini 2.5 Pro (longo contexto) + ElevenLabs + Pinecone + Stripe",
    outcome: "MRR escalável. Margem bruta 60–75% se for bem precificado.",
  },
  {
    budget: "US$ 50–200 mil/mês",
    title: "Modelo fine-tunado proprietário",
    what: "LLM treinado nos dados internos, rodando em VPC para compliance (LGPD, HIPAA, SOX).",
    stack: "Llama 3.1 405B ou Mistral Large + cluster H100 + MLOps (Weights & Biases)",
    outcome: "Viável para bancos, hospitais e governos. ROI vem da soberania dos dados.",
  },
];

// Fontes citadas na calculadora (links externos verificáveis)
export interface CalcSource {
  name: string;
  url: string;
  what: string;
}

export const calculatorSources: CalcSource[] = [
  { name: "OpenAI Pricing",        url: "https://developers.openai.com/api/docs/pricing",     what: "Preços oficiais dos modelos GPT." },
  { name: "Anthropic Pricing",     url: "https://platform.claude.com/docs/en/about-claude/pricing", what: "Preços oficiais dos modelos Claude." },
  { name: "Google AI Pricing",     url: "https://aistudio.google.com/docs/pricing",           what: "Preços oficiais dos modelos Gemini." },
  { name: "DeepSeek API",          url: "https://api-docs.deepseek.com/quick_start/pricing",  what: "Preços oficiais dos modelos DeepSeek." },
  { name: "Artificial Analysis",   url: "https://artificialanalysis.ai/",                     what: "Benchmarks independentes de qualidade × custo × latência." },
  { name: "LMSYS Chatbot Arena",   url: "https://lmarena.ai/leaderboard",                     what: "Ranking por preferência humana (ELO)." },
  { name: "Hugging Face Open LLM", url: "https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard", what: "Leaderboard aberto de modelos open-source." },
  { name: "Stanford AI Index 2025",url: "https://aiindex.stanford.edu/report/",               what: "Relatório anual com adoção, investimento e impacto." },
  { name: "Levels.fyi · AI",       url: "https://www.levels.fyi/?compare=Google,OpenAI,Anthropic",  what: "Salários reais de engenheiros de IA." },
  { name: "AWS GPU Pricing",       url: "https://aws.amazon.com/ec2/instance-types/p5/",      what: "Custo de H100/A100 sob demanda." },
];