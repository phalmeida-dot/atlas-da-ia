import type { AICatalogItem } from "./catalog";
import type { EditorialStatus } from "@/lib/verification";

/**
 * Capítulo especial "Agentes sempre ativos" (/agentes).
 *
 * Regras editoriais deste arquivo:
 * - Só entram fatos encontrados em fonte oficial ou, quando a fonte oficial
 *   não pôde ser lida, em imprensa identificada — e isso fica marcado.
 * - Preços mudam com frequência e variam por fonte; por isso não são fixados.
 * - Nomes que não correspondem a um produto encontrado ficam em
 *   `nameChecks`, marcados como não confirmados, sem inventar descrição.
 * - Assistentes pessoais e agentes de programação não se confundem
 *   (ver AGENTS.md): OpenCode continua no guia próprio.
 */

export const AGENTS_CHECKED_AT = "08/11/2026";

/** Nível de verificação usado no capítulo, mapeado para o selo editorial do site. */
export type AgentVerification = "oficial" | "imprensa" | "nao_confirmado";

export const VERIFICATION_META: Record<AgentVerification, { status: EditorialStatus; label: string }> = {
  oficial: { status: "publicado", label: `Verificado em fonte oficial em ${AGENTS_CHECKED_AT}` },
  imprensa: { status: "em_revisao", label: "Confirmado pela imprensa — página oficial não pôde ser lida" },
  nao_confirmado: { status: "descoberto", label: "Nome não confirmado — nenhum produto encontrado com esse nome" },
};

export interface AgentSource { label: string; href: string; kind: "oficial" | "imprensa" }

export interface AgentProfile {
  id: string;
  name: string;
  /** Como o nome costuma aparecer em conversas (ex.: "Grokbot"). */
  aka?: string[];
  maker: string;
  kind: "comercial" | "open-source";
  verification: AgentVerification;
  announced: string;
  oneLiner: string;
  whatItDoes: string[];
  whereItRuns: string;
  whoCanUse: string;
  models: string;
  approvals: string;
  cautions: string[];
  /** Afirmações que só encontramos na imprensa, mantidas separadas. */
  pressOnly?: string[];
  sources: AgentSource[];
  /** Rota interna com guia completo, quando existir. */
  guide?: "/hermes" | "/opencode";
  /** Ficha no catálogo, quando existir. */
  catalogId?: string;
}

export const agentProfiles: AgentProfile[] = [
  {
    id: "grok-bot",
    name: "Grok Bot",
    aka: ["Grokbot", "Grok Bots"],
    maker: "xAI",
    kind: "comercial",
    verification: "oficial",
    announced: "11/08/2026 (beta)",
    oneLiner: "\"Colegas de equipe\" de IA da xAI que trabalham no próprio computador na nuvem, entrando nas ferramentas que você já usa.",
    whatItDoes: [
      "Cada Bot tem um computador próprio na nuvem e faz login nas ferramentas que você autorizar.",
      "Trabalha entre aplicativos, caixas de e-mail e sites — inclusive sites sem integração própria.",
      "Você conversa com os Bots como com colegas; vários Bots podem coordenar o trabalho entre si.",
      "Volta a você quando o trabalho precisa de aprovação ou de uma decisão.",
    ],
    whereItRuns: "Nuvem da xAI. Apps para desktop (macOS listado no anúncio) e iOS.",
    whoCanUse: "Beta para assinantes SuperGrok, SuperGrok Plus e SuperGrok Heavy, e para planos Cursor Pro, Pro+, Ultra e Teams. Empresas entram em lista de espera. Os Bots têm cota de uso própria, separada do Grok e do Cursor.",
    models: "Modelos da xAI.",
    approvals: "O anúncio diz que o Bot pede aprovação em decisões; não detalha escopos de permissão, registros de auditoria nem tratamento de dados.",
    cautions: [
      "Produto em beta: confiabilidade e autonomia ainda não foram avaliadas de forma independente.",
      "Não pode ser instalado no seu próprio servidor.",
      "O nome correto é \"Grok Bot\"; \"Grokbot\" é grafia informal. É diferente do Grok (chat) e do Grok Build.",
    ],
    pressOnly: [
      "Segundo a imprensa, também há versões para Windows e Linux; Android foi anunciado como \"em breve\".",
    ],
    sources: [
      { label: "xAI — Introducing Grok Bot", href: "https://x.ai/news/introducing-grok-bot", kind: "oficial" },
      { label: "xAI — página do Grok Bot", href: "https://x.ai/bot", kind: "oficial" },
      { label: "iGeeksBlog — lançamento para Mac e iPhone", href: "https://www.igeeksblog.com/grok-bot-macos-ios-launch/", kind: "imprensa" },
    ],
    catalogId: "grok-bot",
  },
  {
    id: "chatgpt-dots",
    name: "ChatGPT dots",
    aka: ["OpenAI Dots", "dots"],
    maker: "OpenAI",
    kind: "comercial",
    verification: "imprensa",
    announced: "29/09/2026 (DevDay 2026)",
    oneLiner: "Agentes \"sempre ativos\" da OpenAI, dentro do ChatGPT, para os quais você delega tarefas que seguem em segundo plano.",
    whatItDoes: [
      "Cada dot tem o próprio computador na nuvem para executar as tarefas.",
      "Aprende suas preferências com o retorno que você dá ao longo do tempo.",
      "Conecta-se a milhares de aplicativos por plugins.",
      "Atende pelo ChatGPT, Slack e Microsoft Teams, inclusive por chamada de voz.",
      "Quando ocioso, pode pesquisar com acesso somente de leitura às ferramentas conectadas.",
    ],
    whereItRuns: "Nuvem da OpenAI. Criado no ChatGPT para desktop ou navegador; depois também usado no celular.",
    whoCanUse: "No lançamento: planos Pro e Business Premium; Enterprise mediante aprovação do administrador. Um dot por plano.",
    models: "Modelos da OpenAI.",
    approvals: "Segue as permissões do ChatGPT. Você define regras de quando o dot age sozinho e quando pede aprovação, e pode assistir ao computador dele enquanto trabalha.",
    cautions: [
      "A página oficial não pôde ser lida nesta verificação; os dados vêm da imprensa e devem ser conferidos.",
      "Acesso restrito a planos pagos específicos.",
      "Não confunda com os projetos open-source \"Open Dot\" e \"OpenDots\", que não são da OpenAI.",
    ],
    pressOnly: [
      "Segundo o 9to5Google, os dots usam o modelo GPT-6 Astra.",
    ],
    sources: [
      { label: "OpenAI — Introducing dots (não acessada)", href: "https://openai.com/index/introducing-dots/", kind: "oficial" },
      { label: "9to5Google — OpenAI launches Dots", href: "https://9to5google.com/2026/09/29/openai-dots-agent/", kind: "imprensa" },
      { label: "Al Jazeera — OpenAI launches dots", href: "https://www.aljazeera.com/economy/2026/9/30/openai-launches-dots-personal-ai-assistant-built-to-handle-everything", kind: "imprensa" },
    ],
    catalogId: "chatgpt-dots",
  },
  {
    id: "claude-duet",
    name: "Claude Duet",
    aka: ["Claude Duo (grafia incorreta)"],
    maker: "Anthropic",
    kind: "comercial",
    verification: "oficial",
    announced: "21/10/2026 (prévia de pesquisa)",
    oneLiner: "App em que o Claude age como agente proativo: avisa o que precisa da sua atenção, executa tarefas e continua trabalhando quando você se afasta.",
    whatItDoes: [
      "Sinaliza itens que precisam da sua atenção nos apps conectados.",
      "Conclui tarefas atribuídas e segue trabalhando enquanto você está fora.",
      "Antes de enviar mensagens, fazer pagamentos, assinar documentos ou apagar algo, mostra exatamente o que vai fazer e espera sua aprovação.",
    ],
    whereItRuns: "Nuvem da Anthropic. App próprio para iOS e Android e em claude.ai.",
    whoCanUse: "Prévia de pesquisa com lista de espera, somente nos EUA no lançamento, para assinantes Pro, Max e Ultra. Usa os mesmos limites de uso do Claude.",
    models: "Modelos Claude, da Anthropic.",
    approvals: "Aprovação obrigatória para ações sensíveis. Nunca vê diretamente suas senhas ou tokens de login; um classificador bloqueia o compartilhamento de dados como números de cartão e documentos oficiais; algumas ações ficam proibidas mesmo com aprovação, como negociar valores mobiliários ou mover dinheiro entre contas.",
    cautions: [
      "Ainda não disponível no Brasil no lançamento.",
      "Não encontramos produto chamado \"Claude Duo\"; o nome correto é Claude Duet.",
    ],
    pressOnly: [
      "Segundo a imprensa, envia um resumo matinal e verifica os apps conectados a cada poucas horas.",
    ],
    sources: [
      { label: "Anthropic — Claude Duet", href: "https://claude.com/resources/articles/claude-duet", kind: "oficial" },
      { label: "MacRumors — Anthropic Launches Claude Duet", href: "https://www.macrumors.com/2026/10/21/anthropic-claude-duet/", kind: "imprensa" },
    ],
    catalogId: "claude-duet",
  },
  {
    id: "meta-muse",
    name: "Muse",
    aka: ["Meta Muse"],
    maker: "Meta",
    kind: "comercial",
    verification: "oficial",
    announced: "08/09/2026",
    oneLiner: "Agente pessoal da Meta que age por você — envia e-mails, reserva viagens e preenche formulários — também pelo WhatsApp.",
    whatItDoes: [
      "Executa tarefas em vez de só responder: e-mails, viagens, formulários e compras.",
      "Funciona em uma máquina virtual dedicada (Muse Secure VM) com o agente e os seus dados.",
      "Conversa pelo app Muse ou diretamente no WhatsApp.",
    ],
    whereItRuns: "Nuvem da Meta. iOS, Android, muse.ai e WhatsApp.",
    whoCanUse: "Lançamento nos EUA. Gratuito para a maior parte do uso, com assinaturas para uso intenso.",
    models: "Muse Spark, da Meta.",
    approvals: "Um agente separado (Sentinel) precisa aprovar o que o Muse envia para a internet. Pede confirmação antes de e-mails e compras, mantém trilha de auditoria, não vê senhas nem meios de pagamento e permite pedir que \"esqueça\" algo.",
    cautions: [
      "As promessas de segurança são da própria Meta e ainda não foram validadas de forma independente.",
      "Você pode recusar o uso das suas interações para treinar modelos da Meta — confira essa opção.",
    ],
    sources: [
      { label: "Meta — Introducing Muse", href: "https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/", kind: "oficial" },
      { label: "RuntimeWire — Muse no WhatsApp", href: "https://runtimewire.com/article/meta-muse-personal-ai-agent-whatsapp-apps-launch", kind: "imprensa" },
    ],
    catalogId: "meta-muse",
  },
  {
    id: "hermes-agent",
    name: "Hermes Agent",
    maker: "Nous Research",
    kind: "open-source",
    verification: "oficial",
    announced: "Guia do Atlas revisado em 18/10/2026",
    oneLiner: "Agente open-source com memória persistente, skills reutilizáveis e ferramentas, instalado no seu computador ou servidor.",
    whatItDoes: [
      "Terminal e app desktop, memória entre sessões e criação de skills.",
      "Ferramentas de terminal, arquivos e navegação; subagentes e tarefas agendadas.",
      "Integrações de mensagens configuráveis e escolha de provedor e modelo.",
    ],
    whereItRuns: "No seu computador ou servidor (Linux, macOS, WSL2, Windows).",
    whoCanUse: "Qualquer pessoa. O código é aberto, mas modelos por API e serviços externos podem custar.",
    models: "À sua escolha, conforme o provedor configurado.",
    approvals: "Você define ferramentas e permissões. Recomenda-se isolamento e aprovação humana para comandos importantes.",
    cautions: [
      "Executa comandos e acessa arquivos: revise autorizações.",
      "Memória e histórico podem guardar dados sensíveis.",
    ],
    sources: [
      { label: "Hermes Agent — site oficial", href: "https://hermes-agent.nousresearch.com/", kind: "oficial" },
      { label: "Nous Research — repositório", href: "https://github.com/NousResearch/hermes-agent", kind: "oficial" },
    ],
    guide: "/hermes",
    catalogId: "hermes-agent",
  },
  {
    id: "openclaw",
    name: "OpenClaw",
    maker: "Projeto open-source OpenClaw",
    kind: "open-source",
    verification: "oficial",
    announced: "Em atividade em 2026",
    oneLiner: "Assistente de IA open-source que roda no seu próprio hardware e responde nos apps de conversa que você já usa.",
    whatItDoes: [
      "Atende por WhatsApp, Telegram, Slack, Discord, Signal, iMessage, Google Chat, Microsoft Teams, Matrix e outros canais.",
      "Arquitetura com Gateway: você conecta os canais e as credenciais de cada um.",
      "Documentação oficial com seção de segurança (injeção de prompt, controle do navegador, exposição de rede).",
    ],
    whereItRuns: "No seu computador ou servidor (macOS, Linux, WSL2 e Windows).",
    whoCanUse: "Qualquer pessoa disposta a instalar e configurar. Modelos e hospedagem podem ter custo.",
    models: "À sua escolha, conforme o provedor configurado.",
    approvals: "Depende da sua configuração. Leia a seção de segurança antes de ligar canais e ferramentas.",
    cautions: [
      "É um projeto distinto do Hermes Agent e do OpenCode — integração não torna os agentes equivalentes.",
      "Expor o Gateway na internet sem proteção é um risco.",
    ],
    pressOnly: [
      "Segundo a imprensa, o projeto já se chamou Clawdbot e Moltbot.",
    ],
    sources: [
      { label: "OpenClaw — documentação oficial", href: "https://docs.openclaw.ai/", kind: "oficial" },
      { label: "OpenClaw — repositório oficial", href: "https://github.com/openclaw/openclaw", kind: "oficial" },
      { label: "DigitalOcean — What is OpenClaw?", href: "https://www.digitalocean.com/resources/article/what-is-openclaw", kind: "imprensa" },
    ],
    catalogId: "openclaw",
  },
  {
    id: "open-dot",
    name: "Open Dot",
    aka: ["Open Dot (Composio)"],
    maker: "Comunidade Composio",
    kind: "open-source",
    verification: "oficial",
    announced: "Outubro de 2026 (projeto inicial)",
    oneLiner: "Versão open-source, para Mac, da ideia dos dots: agentes que trabalham em segundo plano no seu computador, com a sua chave da OpenAI.",
    whatItDoes: [
      "Navegador persistente por dot, com visualização ao vivo e opção de assumir o controle para logins e captchas.",
      "Senhas guardadas no Keychain do macOS e digitadas na página, sem que o modelo as veja.",
      "Integrações com Gmail, Agenda, Slack, Notion, GitHub e outros, pedindo confirmação antes de enviar, publicar ou pagar.",
      "Rotinas agendadas, gatilhos por evento, memória e skills reutilizáveis.",
    ],
    whereItRuns: "No seu Mac (app desktop) ou a partir do código-fonte; opcionalmente em computadores na nuvem E2B ou Docker.",
    whoCanUse: "Quem tem Mac e chave de API. Modelos abertos (Kimi, DeepSeek, Qwen, GLM) via OpenRouter.",
    models: "OpenAI por padrão; modelos abertos via OpenRouter.",
    approvals: "Aprovações por regra, com um modelo pequeno revisando ações arriscadas.",
    cautions: [
      "Não é da OpenAI e não tem afiliação com ela.",
      "Não tem tela de login: não exponha em servidor público.",
      "Rotinas só rodam com o app aberto; eventos durante o descanso do Mac são perdidos.",
      "Licença não identificada no repositório no momento da verificação — confira antes de reutilizar.",
    ],
    sources: [
      { label: "Repositório composio-community/open-dot", href: "https://github.com/composio-community/open-dot", kind: "oficial" },
      { label: "XenoSpectrum — alternativas open-source aos dots", href: "https://xenospectrum.com/en/openai-dots-open-source-alternatives/", kind: "imprensa" },
    ],
  },
  {
    id: "opendots-copilotkit",
    name: "OpenDots",
    aka: ["OpenDots (CopilotKit)"],
    maker: "CopilotKit",
    kind: "open-source",
    verification: "oficial",
    announced: "01/10/2026 (modelo inicial)",
    oneLiner: "Modelo (template) open-source para hospedar você mesmo um agente pessoal sempre ativo, inspirado nos dots.",
    whatItDoes: [
      "Cada dot tem nome, função, instruções e ferramentas próprias.",
      "Computador opcional com navegador, arquivos e terminal — desligado por padrão.",
      "Espaços e páginas com editor visual; chamadas de voz; menções no Slack; tarefas recorrentes.",
      "Aprendizado automático vira skill só depois que você revisa e publica.",
    ],
    whereItRuns: "No seu servidor (você clona o repositório e hospeda).",
    whoCanUse: "Desenvolvedores. É um ponto de partida para um único dono, não um produto pronto.",
    models: "Qualquer modelo compatível com a API da OpenAI.",
    approvals: "O dot mostra um rascunho e espera aprovação antes de salvar; ações externas aprovadas executam uma vez.",
    cautions: [
      "Projeto inicial; integrações com Slack e voz ainda precisam de testes, segundo análise da imprensa.",
      "Licença não confirmada na página de anúncio — confira o repositório.",
      "Há outros projetos comunitários com nomes parecidos; confira o repositório antes de instalar.",
    ],
    sources: [
      { label: "CopilotKit — Introducing OpenDots", href: "https://www.copilotkit.ai/blog/introducing-opendots", kind: "oficial" },
      { label: "Repositório CopilotKit/OpenDots", href: "https://github.com/CopilotKit/OpenDots", kind: "oficial" },
    ],
  },
];

/** Nomes citados em conversas e o que de fato encontramos. */
export const nameChecks: { asked: string; finding: string; verification: AgentVerification; target?: string }[] = [
  { asked: "Grokbot", finding: "O produto oficial da xAI se chama Grok Bot (com espaço). \"Grokbot\" é grafia informal.", verification: "oficial", target: "grok-bot" },
  { asked: "Claude Duo", finding: "Não encontramos nenhum produto da Anthropic com esse nome. O agente proativo lançado em 21/10/2026 se chama Claude Duet — provavelmente é a ele que o nome se refere.", verification: "nao_confirmado", target: "claude-duet" },
  { asked: "OpenAI Dots", finding: "A OpenAI chama o recurso de \"dots\", dentro do ChatGPT. Página oficial não pôde ser lida; dados confirmados pela imprensa.", verification: "imprensa", target: "chatgpt-dots" },
  { asked: "Open Dot", finding: "Nome ambíguo: há ao menos dois projetos open-source sem relação com a OpenAI — Open Dot (comunidade Composio) e OpenDots (CopilotKit) — e outros repositórios comunitários com nomes parecidos.", verification: "oficial", target: "open-dot" },
  { asked: "Hermes", finding: "Hermes Agent, da Nous Research, já tem guia completo no Atlas.", verification: "oficial", target: "hermes-agent" },
  { asked: "OpenClaw", finding: "Assistente open-source que roda no seu hardware e atende nos apps de mensagem.", verification: "oficial", target: "openclaw" },
];

export const agentGlossary: { term: string; text: string }[] = [
  { term: "Agente sempre ativo", text: "IA que continua trabalhando depois que você fecha a conversa: acompanha tarefas, reage a eventos e avisa quando precisa de você." },
  { term: "Computador na nuvem", text: "Máquina virtual onde o agente abre navegador, arquivos e programas. Fica nos servidores da empresa, não no seu aparelho." },
  { term: "Aprovação humana", text: "Momento em que o agente para e mostra o que vai fazer — enviar, pagar, apagar — antes de agir." },
  { term: "Skill", text: "Procedimento salvo que o agente reutiliza. Revise skills de terceiros como revisaria um programa." },
  { term: "Rotina / gatilho", text: "Tarefa que roda em horário marcado ou quando algo acontece (um e-mail chega, um arquivo muda)." },
  { term: "Injeção de prompt", text: "Texto escondido em sites, e-mails ou arquivos que tenta dar ordens ao agente. É o principal risco de agentes com acesso à web." },
];

// ---------------------------------------------------------------------------
// Fichas do catálogo para os agentes comerciais e o OpenClaw.
// Mantidas aqui para que catálogo, busca, comparador e o capítulo usem os
// mesmos fatos.
// ---------------------------------------------------------------------------

export const grokBotItem: AICatalogItem = {
  id: "grok-bot",
  name: "Grok Bot",
  company: "xAI",
  category: "Agentes e automação",
  specialty: "Agentes \"colegas de equipe\" com computador próprio na nuvem",
  description: "Produto em beta da xAI, anunciado em 11/08/2026: Bots de IA que trabalham no próprio computador na nuvem, fazem login nas ferramentas que você autorizar e atuam entre apps, e-mail e sites. Vários Bots podem coordenar entre si e voltam a você quando precisam de aprovação. É diferente do Grok (chat). A grafia \"Grokbot\" é informal.",
  features: ["Computador próprio na nuvem por Bot", "Login nas ferramentas que você usa", "Trabalho entre apps, e-mail e sites", "Vários Bots coordenando tarefas", "Pedidos de aprovação em decisões"],
  strengths: ["Funciona em sites sem integração própria", "Cota de uso separada do Grok e do Cursor", "Apps para desktop e iOS"],
  limitations: ["Beta, sem avaliação independente de confiabilidade", "Não pode ser hospedado por você", "Detalhes de permissões e dados não descritos no anúncio", "Exige assinatura SuperGrok ou Cursor elegível"],
  idealUser: "Profissionais que já assinam SuperGrok ou Cursor e querem delegar tarefas repetitivas entre ferramentas",
  useCases: ["Triagem de e-mail", "Tarefas repetitivas em sites", "Rascunhos para aprovação", "Coordenação de várias tarefas"],
  access: ["app"],
  officialUrl: "https://x.ai/bot",
  docsUrl: "https://x.ai/news/introducing-grok-bot",
  tags: ["agente", "grokbot", "xai", "sempre ativo", "nuvem"],
  status: ["emergente", "paga"],
  focus: ["automação"],
  multimodal: false,
  openSource: false,
  launchYear: 2026,
  editorialStatus: "publicado",
};

export const chatgptDotsItem: AICatalogItem = {
  id: "chatgpt-dots",
  name: "ChatGPT dots",
  company: "OpenAI",
  category: "Agentes e automação",
  specialty: "Agentes sempre ativos dentro do ChatGPT",
  description: "Anunciados no DevDay 2026 (29/09/2026), segundo a imprensa: agentes da OpenAI aos quais você delega tarefas que continuam em segundo plano, cada um com computador próprio na nuvem. Aprendem preferências com o seu retorno, conectam-se a apps por plugins e atendem pelo ChatGPT, Slack e Teams. A página oficial não pôde ser lida nesta verificação.",
  features: ["Computador próprio na nuvem", "Aprendizado de preferências", "Plugins para apps", "Acesso por ChatGPT, Slack, Teams e voz", "Regras de quando pedir aprovação"],
  strengths: ["Integrado ao ChatGPT", "Você pode assistir ao trabalho do agente", "Pesquisa ociosa somente leitura"],
  limitations: ["Planos Pro e Business Premium no lançamento", "Um dot por plano", "Dados ainda sem conferência na página oficial"],
  idealUser: "Assinantes Pro ou Business Premium do ChatGPT que querem delegar tarefas contínuas",
  useCases: ["Acompanhar pendências", "Pesquisa contínua", "Rascunhos para aprovação", "Tarefas entre apps"],
  access: ["web", "app"],
  officialUrl: "https://openai.com/index/introducing-dots/",
  tags: ["agente", "openai dots", "dots", "sempre ativo"],
  status: ["emergente", "paga"],
  focus: ["automação", "pesquisa"],
  multimodal: false,
  openSource: false,
  launchYear: 2026,
  editorialStatus: "em_revisao",
};

export const claudeDuetItem: AICatalogItem = {
  id: "claude-duet",
  name: "Claude Duet",
  company: "Anthropic",
  category: "Agentes e automação",
  specialty: "App em que o Claude age como agente proativo",
  description: "Lançado em 21/10/2026 como prévia de pesquisa: o Claude sinaliza o que precisa da sua atenção, conclui tarefas e segue trabalhando quando você se afasta, sempre mostrando o que vai fazer e esperando aprovação antes de enviar, pagar, assinar ou apagar. Não encontramos produto chamado \"Claude Duo\".",
  features: ["Avisos proativos dos apps conectados", "Execução de tarefas em segundo plano", "Aprovação antes de ações sensíveis", "Apps iOS e Android e claude.ai"],
  strengths: ["Não vê senhas nem tokens diretamente", "Classificador contra vazamento de dados sensíveis", "Ações financeiras de alto risco proibidas"],
  limitations: ["Lista de espera", "Somente EUA no lançamento", "Planos Pro, Max e Ultra", "Usa os limites de uso do Claude"],
  idealUser: "Profissionais e pequenos negócios que querem um assistente que tome a iniciativa, com aprovação",
  useCases: ["Acompanhar pendências", "Tarefas administrativas", "Projetos em segundo plano"],
  access: ["web", "app"],
  officialUrl: "https://claude.com/resources/articles/claude-duet",
  tags: ["agente", "claude duo", "anthropic", "sempre ativo", "proativo"],
  status: ["emergente", "paga"],
  focus: ["automação"],
  multimodal: false,
  openSource: false,
  launchYear: 2026,
  editorialStatus: "publicado",
};

export const metaMuseItem: AICatalogItem = {
  id: "meta-muse",
  name: "Muse",
  company: "Meta",
  category: "Agentes e automação",
  specialty: "Agente pessoal que age por você, também no WhatsApp",
  description: "Lançado pela Meta em 08/09/2026 nos EUA: agente pessoal que envia e-mails, reserva viagens, preenche formulários e faz compras, rodando em uma máquina virtual dedicada. Funciona no app Muse, em muse.ai e no WhatsApp. Um agente separado (Sentinel) aprova o que sai para a internet.",
  features: ["Execução de tarefas reais", "Máquina virtual dedicada", "Uso pelo WhatsApp", "Trilha de auditoria", "Comando para \"esquecer\""],
  strengths: ["Não vê senhas nem meios de pagamento", "Confirmação antes de e-mails e compras", "Gratuito para a maior parte do uso"],
  limitations: ["Somente EUA no lançamento", "Segurança declarada pela Meta, sem validação independente"],
  idealUser: "Pessoas que querem delegar tarefas do dia a dia pelo celular",
  useCases: ["Reservas de viagem", "Formulários", "Compras com aprovação", "E-mails"],
  access: ["web", "app"],
  officialUrl: "https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/",
  tags: ["agente", "meta", "whatsapp", "sempre ativo"],
  status: ["emergente", "freemium"],
  focus: ["automação"],
  multimodal: false,
  openSource: false,
  launchYear: 2026,
  editorialStatus: "publicado",
};

export const openClawItem: AICatalogItem = {
  id: "openclaw",
  name: "OpenClaw",
  company: "Projeto open-source OpenClaw",
  category: "Agentes e automação",
  specialty: "Assistente pessoal open-source nos seus apps de mensagem",
  description: "Assistente de IA open-source que roda no seu próprio hardware e atende pelos apps de conversa que você já usa (WhatsApp, Telegram, Slack, Discord, Signal, iMessage, Teams e outros), com arquitetura de Gateway. É um projeto distinto do Hermes Agent e do OpenCode.",
  features: ["Gateway com vários canais de mensagem", "Instalação no seu computador ou servidor", "Escolha de provedor e modelo", "Documentação de segurança"],
  strengths: ["Código aberto", "Você controla onde roda", "Muitos canais de mensagem"],
  limitations: ["Exige instalação e configuração", "Riscos de injeção de prompt e exposição de rede", "Modelos e hospedagem podem custar"],
  idealUser: "Pessoas com familiaridade técnica que querem um assistente próprio nos apps de conversa",
  useCases: ["Assistente no WhatsApp ou Telegram", "Automação pessoal", "Respostas em canais de equipe"],
  access: ["open-source"],
  officialUrl: "https://docs.openclaw.ai/",
  docsUrl: "https://docs.openclaw.ai/",
  tags: ["agente", "openclaw", "assistente pessoal", "open-source", "whatsapp"],
  status: ["emergente", "open-source"],
  focus: ["automação"],
  multimodal: false,
  openSource: true,
  editorialStatus: "publicado",
};

export const agentCatalogItems: AICatalogItem[] = [grokBotItem, chatgptDotsItem, claudeDuetItem, metaMuseItem, openClawItem];
