import type { AICatalogItem } from "./catalog";

export const hermesSources = {
  site: "https://hermes-agent.nousresearch.com/",
  docs: "https://hermes-agent.nousresearch.com/docs/",
  installation: "https://hermes-agent.nousresearch.com/docs/getting-started/installation",
  security: "https://hermes-agent.nousresearch.com/docs/user-guide/security",
  github: "https://github.com/NousResearch/hermes-agent",
};

export const hermesItem: AICatalogItem = {
  id: "hermes-agent",
  name: "Hermes Agent",
  company: "Nous Research",
  category: "Agentes e automação",
  specialty: "Assistente geral com memória persistente, skills e ferramentas",
  description: "Agente open-source da Nous Research para tarefas gerais, pesquisa, programação e automação. Combina conversas no terminal, memória persistente, skills reutilizáveis, subagentes e integração com canais de mensagens. É um projeto distinto de OpenClaw e OpenCode, não uma versão deles.",
  features: ["Interface de terminal e aplicativo desktop", "Memória persistente e busca no histórico", "Criação e reutilização de skills", "Ferramentas de terminal, arquivos e navegação", "Subagentes e tarefas agendadas", "Integrações de mensagens configuráveis", "Escolha de provedor e modelo"],
  strengths: ["Código aberto e instalação própria", "Continuidade entre sessões por memória e skills", "Uso geral além de programação", "Documentação e repositório oficiais públicos"],
  limitations: ["Modelos, serviços externos e hospedagem podem ter custos", "Exige configuração de provedor e permissões", "Pode executar comandos e acessar arquivos: revise autorizações", "Memória e histórico podem guardar dados sensíveis", "Compatibilidade de cada integração depende da plataforma"],
  idealUser: "Pessoas com familiaridade com terminal que desejam um assistente configurável para pesquisa, código e automação",
  useCases: ["Pesquisa com ferramentas", "Automação de tarefas recorrentes", "Assistência a projetos de código", "Skills para procedimentos repetidos", "Assistente em canais de mensagens"],
  access: ["open-source", "app", "api"],
  officialUrl: hermesSources.site,
  docsUrl: hermesSources.docs,
  tags: ["hermes", "nous-research", "agente", "skills", "memória", "automação"],
  status: ["open-source", "emergente"],
  focus: ["automação", "pesquisa", "código", "texto"],
  multimodal: false,
  openSource: true,
  editorialStatus: "publicado",
};

export const hermesInstall = [
  { title: "Linux / macOS / WSL2", code: "curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash", note: "O instalador oficial para macOS suporta Apple Silicon; Macs Intel não são suportados nessa instalação. No Windows, WSL2 é uma alternativa ao instalador nativo." },
  { title: "Windows — PowerShell", code: "iex (irm https://hermes-agent.nousresearch.com/install.ps1)", note: "Use a instalação nativa conforme a documentação oficial. Revise o script antes de executá-lo e não conceda privilégios desnecessários." },
  { title: "Configuração inicial", code: "hermes setup\nhermes", note: "Reabra o terminal após instalar. Escolha seu provedor e modelo no assistente de configuração; nunca compartilhe sua chave de acesso." },
  { title: "Diagnóstico e atualização", code: "hermes doctor\nhermes update", note: "O diagnóstico verifica problemas de configuração; a atualização acompanha o canal configurado. Faça cópia dos dados antes de alterações importantes." },
];