// Dados práticos conferidos na fonte oficial: preço, plano gratuito, idioma e idade mínima.
//
// Regras desta base (o teste tests/facts.test.ts as cobra):
// - Só entra o que foi lido na página oficial indicada em `sources`. Nada de memória ou estimativa.
// - Campo não conferido fica de fora; a ficha mostra "não conferido" em vez de um palpite.
// - `verifiedAt` é a data em que a pessoa (ou o agente) abriu as fontes, no formato AAAA-MM-DD.
// - Preço é o do plano pago de entrada, na moeda em que o site publica (sem conversão).
export interface FactSource {
  label: string;
  url: string;
}

export interface AIFacts {
  /** Data da conferência nas fontes, AAAA-MM-DD. */
  verifiedAt: string;
  /** Existe plano gratuito de uso contínuo (não só teste). */
  freePlan?: boolean;
  /** Plano pago de entrada, como publicado. Ex.: "R$ 39,99/mês (Go)". */
  price?: string;
  /** Demais planos individuais, em uma linha. */
  priceNote?: string;
  /** O site oficial e os planos são oferecidos em português do Brasil. */
  portuguese?: boolean;
  /** Idade mínima declarada nos termos de uso. */
  minAge?: number;
  /** Condição que acompanha a idade mínima (consentimento dos pais, regra do país etc.). */
  minAgeNote?: string;
  sources: FactSource[];
}

export const aiFacts: Record<string, AIFacts> = {
  chatgpt: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "R$ 39,99/mês (Go)",
    priceNote: "Plus R$ 99,90/mês; Pro a partir de R$ 525/mês",
    portuguese: true,
    minAge: 13,
    minAgeNote: "Menores de 18 anos precisam da permissão dos pais ou responsável.",
    sources: [
      { label: "Planos e preços do ChatGPT", url: "https://chatgpt.com/pt-BR/pricing/" },
      { label: "Termos de Uso da OpenAI", url: "https://openai.com/pt-BR/policies/terms-of-use/" },
    ],
  },
  claude: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "US$ 20/mês (Pro; US$ 17/mês no plano anual)",
    priceNote: "Max US$ 100/mês; Ultra US$ 200/mês",
    minAge: 18,
    minAgeNote: "Ou a idade mínima de consentimento do país, se for maior.",
    sources: [
      { label: "Planos do Claude", url: "https://claude.com/pricing" },
      {
        label: "Termos de consumidor da Anthropic",
        url: "https://www.anthropic.com/legal/consumer-terms",
      },
    ],
  },
  gemini: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "R$ 24,99/mês (Google AI Plus)",
    priceNote: "Google AI Pro R$ 96,99/mês; Ultra a partir de R$ 779,90/mês",
    portuguese: true,
    minAge: 13,
    minAgeNote:
      "Em contas pessoais ou escolares; a idade pode ser maior conforme o país. Contas de trabalho exigem 18 anos, e contas gerenciadas pelo Family Link não acessam o app web.",
    sources: [
      { label: "Assinaturas do Gemini", url: "https://gemini.google/subscriptions/" },
      {
        label: "Ajuda do Gemini: requisitos de conta",
        url: "https://support.google.com/gemini/answer/13278668?hl=pt-BR",
      },
    ],
  },
  perplexity: {
    verifiedAt: "2026-11-11",
    minAge: 13,
    sources: [
      {
        label: "Termos de Serviço da Perplexity",
        url: "https://www.perplexity.ai/hub/legal/terms-of-service",
      },
    ],
  },
  "github-copilot": {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "US$ 10/mês (Pro)",
    priceNote: "Pro+ US$ 39/mês; Max US$ 100/mês",
    minAge: 13,
    minAgeNote: "Idade mínima para ter conta no GitHub.",
    sources: [
      { label: "Planos do GitHub Copilot", url: "https://github.com/features/copilot/plans" },
      {
        label: "Termos de Serviço do GitHub",
        url: "https://docs.github.com/en/site-policy/github-terms/github-terms-of-service",
      },
    ],
  },
  cursor: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "US$ 8/mês (Plus)",
    priceNote: "Premium US$ 30/mês; Super US$ 100/mês; Ultra US$ 200/mês",
    minAge: 18,
    minAgeNote: "Ou a maioridade no país, se for maior.",
    sources: [
      { label: "Preços do Cursor", url: "https://cursor.com/pricing" },
      { label: "Termos de Serviço do Cursor", url: "https://cursor.com/terms-of-service" },
    ],
  },
  midjourney: {
    verifiedAt: "2026-11-11",
    price: "US$ 10/mês (Basic)",
    priceNote: "Standard US$ 30/mês; Pro US$ 60/mês; Mega US$ 120/mês",
    minAge: 13,
    minAgeNote: "E a idade de consentimento digital do país.",
    sources: [
      {
        label: "Comparação de planos do Midjourney",
        url: "https://docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans",
      },
      {
        label: "Termos de Serviço do Midjourney",
        url: "https://docs.midjourney.com/hc/en-us/articles/32083055291277-Terms-of-Service",
      },
    ],
  },
  elevenlabs: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "US$ 6/mês (Starter)",
    priceNote: "Creator US$ 22/mês; Pro US$ 99/mês",
    minAge: 18,
    minAgeNote: "Ou a maioridade no país.",
    sources: [
      { label: "Preços da ElevenLabs", url: "https://elevenlabs.io/pricing" },
      { label: "Termos de Uso da ElevenLabs", url: "https://elevenlabs.io/terms-of-use" },
    ],
  },
  copilot: {
    verifiedAt: "2026-11-11",
    minAge: 13,
    minAgeNote: "Pode ser maior conforme a lei do país.",
    sources: [
      {
        label: "Termos de Uso do Microsoft Copilot",
        url: "https://www.microsoft.com/en-us/microsoft-copilot/for-individuals/termsofuse",
      },
    ],
  },
  runway: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "US$ 15/mês (Standard; US$ 12/mês no plano anual)",
    priceNote: "Pro US$ 35/mês; Max US$ 95/mês",
    minAge: 13,
    minAgeNote: "Menores de 18 anos precisam da permissão dos pais ou responsável.",
    sources: [
      { label: "Preços do Runway", url: "https://runway.com/pricing" },
      { label: "Termos de Uso do Runway", url: "https://runway.com/terms-of-use" },
    ],
  },
  suno: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "US$ 10/mês (Pro; US$ 8/mês no plano anual)",
    priceNote: "Premier US$ 30/mês",
    minAge: 13,
    minAgeNote: "Menores de 18 anos precisam do consentimento dos pais ou responsável.",
    sources: [
      { label: "Preços do Suno", url: "https://suno.com/pricing" },
      { label: "Termos de Serviço do Suno", url: "https://suno.com/terms" },
    ],
  },
  notebooklm: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "R$ 24,99/mês (Google AI Plus)",
    priceNote: "Limites maiores também no Google AI Pro e Ultra",
    sources: [
      {
        label: "Ajuda do Gemini Notebook: planos",
        url: "https://support.google.com/notebooklm/answer/16213268",
      },
      { label: "Assinaturas do Google AI", url: "https://gemini.google/subscriptions/" },
    ],
  },
  mistral: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "US$ 14,99/mês (Pro)",
    priceNote: "Valor sem impostos; Team US$ 24,99 por usuário/mês",
    sources: [{ label: "Preços da Mistral", url: "https://mistral.ai/pricing" }],
  },
  huggingface: {
    verifiedAt: "2026-11-11",
    price: "US$ 9/mês (PRO)",
    priceNote: "Team US$ 20 por usuário/mês",
    minAge: 13,
    sources: [
      { label: "Preços da Hugging Face", url: "https://huggingface.co/pricing" },
      {
        label: "Termos de Serviço da Hugging Face",
        url: "https://huggingface.co/terms-of-service",
      },
    ],
  },
  n8n: {
    verifiedAt: "2026-11-11",
    price: "€ 20/mês (Starter, com cobrança anual)",
    priceNote: "Pro € 50/mês; há versão auto-hospedada no GitHub",
    sources: [{ label: "Preços do n8n", url: "https://n8n.io/pricing/" }],
  },
  v0: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    sources: [{ label: "Preços do v0", url: "https://v0.app/pricing" }],
  },
  lovable: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    portuguese: true,
    minAge: 18,
    minAgeNote: "Ou a maioridade no país.",
    sources: [
      { label: "Preços da Lovable", url: "https://lovable.dev/pt-br/pricing" },
      { label: "Termos da Lovable", url: "https://lovable.dev/terms" },
    ],
  },
  leonardo: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    sources: [{ label: "Preços do Leonardo.Ai", url: "https://leonardo.ai/pricing" }],
  },
  ideogram: {
    verifiedAt: "2026-11-11",
    price: "US$ 20/mês (Plus; US$ 15/mês no plano anual)",
    sources: [{ label: "Preços do Ideogram", url: "https://ideogram.ai/pricing/" }],
  },
  synthesia: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "US$ 19/mês (Starter)",
    priceNote: "Pro US$ 89/mês",
    sources: [{ label: "Preços da Synthesia", url: "https://www.synthesia.io/pricing" }],
  },
  heygen: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "US$ 29/mês (Creator)",
    priceNote: "Pro US$ 49/mês; Business US$ 149/mês",
    minAge: 18,
    sources: [
      { label: "Preços da HeyGen", url: "https://www.heygen.com/pricing" },
      { label: "Termos da HeyGen", url: "https://www.heygen.com/terms" },
    ],
  },
  descript: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "US$ 24/mês (Hobbyist; US$ 16/mês no plano anual)",
    priceNote: "Creator US$ 35/mês; Business US$ 65/mês",
    minAge: 13,
    sources: [
      { label: "Preços do Descript", url: "https://www.descript.com/pricing" },
      { label: "Termos do Descript", url: "https://www.descript.com/terms" },
    ],
  },
  "replit-ai": {
    verifiedAt: "2026-11-11",
    price: "US$ 20/mês (Core; US$ 18/mês no plano anual)",
    priceNote: "Pro US$ 100/mês",
    minAge: 13,
    sources: [
      { label: "Preços do Replit", url: "https://replit.com/pricing" },
      { label: "Termos de Serviço do Replit", url: "https://replit.com/terms-of-service" },
    ],
  },
  "character-ai": {
    verifiedAt: "2026-11-11",
    portuguese: true,
    minAge: 13,
    minAgeNote: "16 anos no Espaço Econômico Europeu e no Reino Unido.",
    sources: [{ label: "Termos de Serviço do Character.AI", url: "https://character.ai/tos" }],
  },
  jasper: {
    verifiedAt: "2026-11-11",
    freePlan: false,
    price: "US$ 69/mês (Pro; US$ 59/mês no plano anual)",
    priceNote: "Teste gratuito de 7 dias",
    sources: [{ label: "Preços do Jasper", url: "https://www.jasper.ai/pricing" }],
  },
  "zapier-ai": {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "US$ 29,99/mês (Professional; US$ 19,99/mês no plano anual)",
    priceNote: "Team a partir de US$ 103,50/mês",
    sources: [{ label: "Preços do Zapier", url: "https://zapier.com/pricing" }],
  },
  pika: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "US$ 10/mês (Starter; US$ 8/mês no plano anual)",
    priceNote: "Creator US$ 35/mês; Fancy US$ 95/mês",
    minAge: 18,
    sources: [
      { label: "Preços do Pika", url: "https://pika.art/pricing" },
      { label: "Termos de Serviço do Pika", url: "https://pika.art/terms-of-service" },
    ],
  },
  luma: {
    verifiedAt: "2026-11-11",
    price: "US$ 30/mês (Plus; US$ 25/mês no plano anual)",
    priceNote: "Pro US$ 90/mês; Ultra US$ 300/mês",
    minAge: 18,
    minAgeNote: "De 13 a 17 anos, só com consentimento dos pais ou responsável.",
    sources: [
      { label: "Preços da Luma", url: "https://lumalabs.ai/pricing" },
      { label: "Termos de Serviço da Luma", url: "https://lumalabs.ai/legal/tos" },
    ],
  },
  "canva-ai": {
    verifiedAt: "2026-11-11",
    freePlan: true,
    portuguese: true,
    sources: [{ label: "Preços do Canva", url: "https://www.canva.com/pt_br/precos/" }],
  },
  gamma: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "R$ 30/mês (Plus, com cobrança anual)",
    priceNote: "Pro R$ 70/mês, com cobrança anual",
    portuguese: true,
    sources: [{ label: "Planos e preços do Gamma", url: "https://gamma.app/pt-br/pricing" }],
  },
  "opus-pro": {
    verifiedAt: "2026-11-11",
    freePlan: true,
    sources: [{ label: "Preços do OpusClip", url: "https://www.opus.pro/pricing" }],
  },
  fireflies: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    sources: [{ label: "Preços do Fireflies", url: "https://fireflies.ai/pricing" }],
  },
  "otter-ai": {
    verifiedAt: "2026-11-11",
    freePlan: true,
    sources: [{ label: "Preços do Otter", url: "https://otter.ai/pricing" }],
  },
  "bolt-new": {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "US$ 25/mês (Pro)",
    priceNote: "Teams US$ 30 por membro/mês",
    sources: [{ label: "Preços do Bolt", url: "https://bolt.new/pricing" }],
  },
  khanmigo: {
    verifiedAt: "2026-11-11",
    price: "US$ 4/mês (pais e estudantes)",
    priceNote: "Gratuito para professores; plano anual por US$ 44",
    sources: [{ label: "Preços do Khanmigo", url: "https://www.khanmigo.ai/pricing" }],
  },
  elicit: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "US$ 49/mês (Pro, com cobrança anual)",
    priceNote: "Scale US$ 229/mês, com cobrança anual",
    sources: [{ label: "Preços do Elicit", url: "https://elicit.com/pricing" }],
  },
  krea: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    sources: [{ label: "Preços da Krea", url: "https://www.krea.ai/pricing" }],
  },
  "copy-ai": {
    verifiedAt: "2026-11-11",
    price: "US$ 29/mês (Chat; US$ 24/mês no plano anual)",
    sources: [{ label: "Preços da Copy.ai", url: "https://www.copy.ai/prices" }],
  },
  writesonic: {
    verifiedAt: "2026-11-11",
    price: "US$ 79/mês (Starter, com cobrança anual)",
    priceNote: "Basic US$ 199/mês, com cobrança anual; há teste gratuito",
    sources: [{ label: "Preços da Writesonic", url: "https://writesonic.com/pricing" }],
  },
  rytr: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    sources: [{ label: "Preços do Rytr", url: "https://rytr.me/#pricing" }],
  },
  taskade: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "US$ 6/mês (Starter, com cobrança anual)",
    priceNote: "Pro US$ 10/mês, com cobrança anual",
    sources: [{ label: "Preços do Taskade", url: "https://www.taskade.com/pricing" }],
  },
  "clickup-ai": {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "US$ 9/mês (Core, por usuário, com cobrança anual)",
    priceNote: "IA incluída em todos os planos, com franquia mensal de créditos",
    sources: [{ label: "Preços do ClickUp", url: "https://clickup.com/pricing" }],
  },
  "lindy-ai": {
    verifiedAt: "2026-11-11",
    price: "US$ 29,99/mês (Team)",
    priceNote: "Créditos gratuitos de teste valem por 7 dias",
    sources: [{ label: "Preços da Lindy", url: "https://www.lindy.ai/pricing" }],
  },
  deepai: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "US$ 9,99/mês (Pro; US$ 7,50/mês no plano anual)",
    sources: [{ label: "Preços do DeepAI", url: "https://deepai.org/pricing" }],
  },
  "you-com": {
    verifiedAt: "2026-11-11",
    freePlan: true,
    sources: [{ label: "Planos do You.com", url: "https://you.com/plans" }],
  },
  fathom: {
    verifiedAt: "2026-11-11",
    freePlan: true,
    price: "US$ 20/mês (Premium; US$ 16/mês no plano anual)",
    priceNote: "Team US$ 19 por usuário/mês, com mínimo de 2 usuários",
    sources: [{ label: "Preços do Fathom", url: "https://fathom.ai/pricing" }],
  },
  "noty-ai": {
    verifiedAt: "2026-11-11",
    price: "US$ 10/mês (Pro, por usuário)",
    priceNote: "Teste gratuito de 7 dias",
    sources: [{ label: "Preços do Noty", url: "https://noty.ai/pricing" }],
  },
  "brave-leo": {
    verifiedAt: "2026-11-11",
    freePlan: true,
    sources: [{ label: "Brave Leo", url: "https://brave.com/leo/" }],
  },
};

/**
 * Fichas em que preço de assinatura, plano gratuito e idade mínima não se aplicam,
 * com o motivo. Evita mostrar "ainda não conferido" onde não há o que conferir.
 */
export type FactsScope = "conceito" | "pesquisa" | "corporativo" | "aberto";

export const factsScope: Record<string, Exclude<FactsScope, "aberto">> = {
  "vibe-coding": "conceito",
  "claude-skills": "conceito",
  alphafold: "pesquisa",
  medpalm: "pesquisa",
  "code-llama": "pesquisa",
  "alphacode-2": "pesquisa",
  bloomberggpt: "pesquisa",
  "imagen-3": "pesquisa",
  veo: "pesquisa",
  "azure-openai": "corporativo",
  "ibm-watsonx": "corporativo",
  "vertex-ai": "corporativo",
  sagemaker: "corporativo",
  datarobot: "corporativo",
  h2o: "corporativo",
  pathai: "corporativo",
  eightfold: "corporativo",
  harvey: "corporativo",
  "zendesk-ai": "corporativo",
  "tableau-gpt": "corporativo",
  "powerbi-copilot": "corporativo",
  "ms-security-copilot": "corporativo",
  "anthropic-api": "corporativo",
  "openai-api": "corporativo",
};

export const FACTS_SCOPE_TEXT: Record<FactsScope, string> = {
  conceito:
    "Esta ficha descreve um conceito ou recurso, não um produto com assinatura própria. Preço e idade mínima são os da ferramenta em que ele é usado.",
  pesquisa:
    "Este é um modelo ou projeto de pesquisa, sem assinatura para o público. Quando disponível, o acesso é feito por outros produtos ou por plataformas de nuvem.",
  corporativo:
    "Produto para empresas e desenvolvedores: o custo depende do uso e do contrato, e não há plano de assinatura individual a comparar. Consulte o fornecedor.",
  aberto:
    "Software de código aberto: usar o programa é gratuito. Modelos de IA, chaves de API e hospedagem usados com ele podem ter custo.",
};
