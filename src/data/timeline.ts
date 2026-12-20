export interface TimelineEvent {
  id: string;
  year: string;
  yearNum: number;
  decade: string;
  title: string;
  description: string;
  impact: string;
  category: "fundamentos" | "acadêmico" | "comercial" | "infraestrutura" | "generativo" | "modelo";
  relevance: 1 | 2 | 3 | 4 | 5;
  image?: string;
  imageAlt?: string;
  links?: { label: string; href: string }[];
}

export const timeline: TimelineEvent[] = [
  {
    id: "turing-1950", year: "1950", yearNum: 1950, decade: "1950", title: "Teste de Turing",
    description: "Alan Turing publica 'Computing Machinery and Intelligence' propondo o conceito que ficaria conhecido como Teste de Turing.",
    impact: "Fundamento filosófico e prático para discutir inteligência em máquinas.", category: "fundamentos", relevance: 5,
    image: "/linha-do-tempo/01.jpg",
    imageAlt: "Retrato de Alan Turing aos 16 anos",
    links: [
      { label: "Computing Machinery and Intelligence (paper)", href: "https://www.csee.umbc.edu/courses/471/papers/turing.pdf" },
      { label: "Wikipedia — Teste de Turing", href: "https://pt.wikipedia.org/wiki/Teste_de_Turing" },
    ],
  },
  {
    id: "dartmouth-1956", year: "1956", yearNum: 1956, decade: "1950", title: "Conferência de Dartmouth",
    description: "McCarthy, Minsky, Rochester e Shannon cunham o termo 'Inteligência Artificial' no famoso workshop de verão.",
    impact: "Marco fundador do campo de IA.", category: "fundamentos", relevance: 5,
    image: "https://en.wikipedia.org/wiki/Special:FilePath/Dartmouth_Hall_2007.jpg?width=480",
    imageAlt: "Dartmouth Hall, local da conferência",
    links: [
      { label: "Proposta original (1955, PDF)", href: "https://raysolomonoff.com/dartmouth/boxa/dart564props.pdf" },
      { label: "Wikipedia — Dartmouth workshop", href: "https://en.wikipedia.org/wiki/Dartmouth_workshop" },
    ],
  },
  {
    id: "perceptron-1958", year: "1958", yearNum: 1958, decade: "1950", title: "Perceptron",
    description: "Frank Rosenblatt apresenta o Perceptron, um modelo precursor das redes neurais.",
    impact: "Primeira rede neural treinável.", category: "acadêmico", relevance: 4,
    image: "/linha-do-tempo/03.jpg",
    imageAlt: "Mark I Perceptron, máquina física construída por Rosenblatt",
    links: [
      { label: "Wikipedia — Perceptron", href: "https://en.wikipedia.org/wiki/Perceptron" },
    ],
  },
  {
    id: "eliza-1966", year: "1966", yearNum: 1966, decade: "1960", title: "ELIZA",
    description: "Joseph Weizenbaum cria ELIZA, um chatbot que simula um psicoterapeuta.",
    impact: "Primeira amostra popular de NLP.", category: "acadêmico", relevance: 3,
    image: "/linha-do-tempo/04.png",
    imageAlt: "Captura de uma conversa com ELIZA",
    links: [
      { label: "Paper original (ACM)", href: "https://dl.acm.org/doi/10.1145/365153.365168" },
      { label: "Wikipedia — ELIZA", href: "https://pt.wikipedia.org/wiki/ELIZA" },
    ],
  },
  {
    id: "ai-winter-1-1974", year: "1974–1980", yearNum: 1974, decade: "1970", title: "Primeiro inverno da IA",
    description: "Cortes de financiamento após relatórios decepcionantes sobre o progresso da IA.",
    impact: "Período de retração para o campo.", category: "fundamentos", relevance: 3,
    image: "https://en.wikipedia.org/wiki/Special:FilePath/Frosty_Spider_Web_(Unsplash).jpg?width=480",
    imageAlt: "Imagem representativa de inverno",
    links: [
      { label: "Wikipedia — AI winter", href: "https://en.wikipedia.org/wiki/AI_winter" },
      { label: "Lighthill report (1973)", href: "https://www.chilton-computing.org.uk/inf/literature/reports/lighthill_report/contents.htm" },
    ],
  },
  {
    id: "backprop-1986", year: "1986", yearNum: 1986, decade: "1980", title: "Backpropagation popularizada",
    description: "Rumelhart, Hinton e Williams popularizam o algoritmo de retropropagação para treinar redes profundas.",
    impact: "Base prática para deep learning.", category: "acadêmico", relevance: 5,
    image: "/linha-do-tempo/06.jpg",
    imageAlt: "Geoffrey Hinton, um dos autores do paper",
    links: [
      { label: "Paper 'Learning representations by back-propagating errors'", href: "https://www.nature.com/articles/323533a0" },
      { label: "Wikipedia — Backpropagation", href: "https://en.wikipedia.org/wiki/Backpropagation" },
    ],
  },
  {
    id: "expert-1980", year: "1980", yearNum: 1980, decade: "1980", title: "Sistemas especialistas",
    description: "Sistemas baseados em regras explodem em adoção corporativa (MYCIN, XCON).",
    impact: "Primeira onda comercial relevante.", category: "comercial", relevance: 4,
    image: "https://en.wikipedia.org/wiki/Special:FilePath/DEC_VAX_11-780_(8714005524).jpg?width=480",
    imageAlt: "Computador DEC VAX, comum em sistemas especialistas",
    links: [
      { label: "Wikipedia — Sistemas especialistas", href: "https://pt.wikipedia.org/wiki/Sistema_especialista" },
      { label: "MYCIN (Stanford)", href: "https://en.wikipedia.org/wiki/Mycin" },
    ],
  },
  {
    id: "ai-winter-2-1987", year: "1987", yearNum: 1987, decade: "1980", title: "Segundo inverno da IA",
    description: "Mercado de máquinas LISP colapsa e financiamento despenca novamente.",
    impact: "Nova retração do campo.", category: "fundamentos", relevance: 3,
    image: "https://en.wikipedia.org/wiki/Special:FilePath/Symbolics-3640.jpg?width=480",
    imageAlt: "Estação Symbolics 3640, máquina LISP",
    links: [
      { label: "Wikipedia — AI winter", href: "https://en.wikipedia.org/wiki/AI_winter#The_second_AI_winter_1987%E2%80%931993" },
    ],
  },
  {
    id: "deepblue-1997", year: "1997", yearNum: 1997, decade: "1990", title: "Deep Blue vence Kasparov",
    description: "Computador da IBM vence o campeão mundial de xadrez em uma partida histórica.",
    impact: "Símbolo público do poder da IA.", category: "comercial", relevance: 4,
    image: "/linha-do-tempo/09.jpg",
    imageAlt: "Rack do supercomputador Deep Blue, da IBM",
    links: [
      { label: "IBM — Deep Blue", href: "https://www.ibm.com/history/deep-blue" },
      { label: "Wikipedia — Deep Blue", href: "https://pt.wikipedia.org/wiki/Deep_Blue" },
    ],
  },
  {
    id: "imagenet-2012", year: "2012", yearNum: 2012, decade: "2010", title: "AlexNet e ImageNet",
    description: "AlexNet vence a competição ImageNet com larga margem usando deep learning em GPUs.",
    impact: "Estopim da revolução do deep learning.", category: "modelo", relevance: 5,
    image: "/linha-do-tempo/10.png",
    imageAlt: "Diagrama de arquitetura de rede neural profunda",
    links: [
      { label: "Paper AlexNet (NeurIPS 2012)", href: "https://papers.nips.cc/paper_files/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html" },
      { label: "ImageNet", href: "https://www.image-net.org/" },
    ],
  },
  {
    id: "gan-2014", year: "2014", yearNum: 2014, decade: "2010", title: "GANs",
    description: "Ian Goodfellow propõe as Generative Adversarial Networks.",
    impact: "Marco inicial da IA generativa moderna.", category: "generativo", relevance: 4,
    image: "https://en.wikipedia.org/wiki/Special:FilePath/Woman_2.jpg?width=480",
    imageAlt: "Rosto gerado por GAN (StyleGAN)",
    links: [
      { label: "Paper GAN (Goodfellow et al., 2014)", href: "https://arxiv.org/abs/1406.2661" },
      { label: "Wikipedia — GAN", href: "https://en.wikipedia.org/wiki/Generative_adversarial_network" },
    ],
  },
  {
    id: "alphago-2016", year: "2016", yearNum: 2016, decade: "2010", title: "AlphaGo vence Lee Sedol",
    description: "DeepMind vence o campeão mundial de Go usando deep reinforcement learning.",
    impact: "Mostra força de RL em domínios complexos.", category: "modelo", relevance: 4,
    image: "/linha-do-tempo/12.jpg",
    imageAlt: "Tabuleiro de Go com pedras pretas e brancas",
    links: [
      { label: "DeepMind — AlphaGo", href: "https://deepmind.google/research/breakthroughs/alphago/" },
      { label: "Documentário AlphaGo (YouTube)", href: "https://www.youtube.com/watch?v=WXuK6gekU1Y" },
    ],
  },
  {
    id: "transformer-2017", year: "2017", yearNum: 2017, decade: "2010", title: "Transformers (Attention Is All You Need)",
    description: "Equipe do Google publica o artigo que introduz a arquitetura Transformer.",
    impact: "Base arquitetural de toda a IA generativa moderna.", category: "modelo", relevance: 5,
    image: "/linha-do-tempo/13.png",
    imageAlt: "Diagrama da arquitetura Transformer",
    links: [
      { label: "Paper 'Attention Is All You Need'", href: "https://arxiv.org/abs/1706.03762" },
      { label: "The Illustrated Transformer (Jay Alammar)", href: "https://jalammar.github.io/illustrated-transformer/" },
    ],
  },
  {
    id: "bert-2018", year: "2018", yearNum: 2018, decade: "2010", title: "BERT",
    description: "Modelo bidirecional do Google revoluciona NLP.",
    impact: "Padrão de pré-treinamento massivo.", category: "modelo", relevance: 4,
    image: "/linha-do-tempo/14.png",
    imageAlt: "Logo do Google, criador do BERT",
    links: [
      { label: "Paper BERT (2018)", href: "https://arxiv.org/abs/1810.04805" },
      { label: "Google AI Blog — BERT", href: "https://research.google/blog/open-sourcing-bert-state-of-the-art-pre-training-for-natural-language-processing/" },
    ],
  },
  {
    id: "gpt2-2019", year: "2019", yearNum: 2019, decade: "2010", title: "GPT-2",
    description: "OpenAI apresenta GPT-2 e levanta debate público sobre riscos de liberar pesos.",
    impact: "Início da era dos modelos de linguagem em larga escala.", category: "modelo", relevance: 4,
    image: "/linha-do-tempo/15.png",
    imageAlt: "Logo da OpenAI",
    links: [
      { label: "OpenAI — Better Language Models", href: "https://openai.com/index/better-language-models/" },
      { label: "Paper GPT-2", href: "https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf" },
    ],
  },
  {
    id: "gpt3-2020", year: "2020", yearNum: 2020, decade: "2020", title: "GPT-3",
    description: "OpenAI lança GPT-3 com 175B parâmetros, mostrando emergência de capacidades.",
    impact: "Define o paradigma de prompt engineering.", category: "modelo", relevance: 5,
    image: "https://en.wikipedia.org/wiki/Special:FilePath/GPT-3.png?width=480",
    imageAlt: "Logotipo do GPT-3",
    links: [
      { label: "Paper GPT-3 'Language Models are Few-Shot Learners'", href: "https://arxiv.org/abs/2005.14165" },
    ],
  },
  {
    id: "alphafold-2020", year: "2020", yearNum: 2020, decade: "2020", title: "AlphaFold 2",
    description: "DeepMind resolve o problema de predição de estrutura de proteínas.",
    impact: "IA muda a biologia.", category: "modelo", relevance: 5,
    image: "https://en.wikipedia.org/wiki/Special:FilePath/AlphaFold_predicted_structure_of_BHLHE40_in_humans.png?width=480",
    imageAlt: "Estrutura proteica prevista pelo AlphaFold",
    links: [
      { label: "DeepMind — AlphaFold", href: "https://deepmind.google/technologies/alphafold/" },
      { label: "AlphaFold Protein Structure DB (EMBL-EBI)", href: "https://alphafold.ebi.ac.uk/" },
    ],
  },
  {
    id: "stable-2022", year: "2022", yearNum: 2022, decade: "2020", title: "Stable Diffusion e Midjourney",
    description: "Imagem generativa explode no consumo popular.",
    impact: "IA generativa entra na cultura.", category: "generativo", relevance: 5,
    image: "/linha-do-tempo/18.png",
    imageAlt: "Imagem famosa de astronauta a cavalo gerada por modelo de difusão",
    links: [
      { label: "Stable Diffusion (Stability AI)", href: "https://stability.ai/news/stable-diffusion-public-release" },
      { label: "Midjourney", href: "https://www.midjourney.com/" },
    ],
  },
  {
    id: "chatgpt-2022", year: "Nov/2022", yearNum: 2022, decade: "2020", title: "ChatGPT lançado",
    description: "OpenAI libera ChatGPT e atinge 100M de usuários em dois meses.",
    impact: "IA generativa vira fenômeno de massa.", category: "comercial", relevance: 5,
    image: "/linha-do-tempo/19.png",
    imageAlt: "Logotipo do ChatGPT",
    links: [
      { label: "OpenAI — Introducing ChatGPT", href: "https://openai.com/index/chatgpt/" },
      { label: "Reuters — 100M usuários em 2 meses", href: "https://www.reuters.com/technology/chatgpt-sets-record-fastest-growing-user-base-analyst-note-2023-02-01/" },
    ],
  },
  {
    id: "gpt4-2023", year: "2023", yearNum: 2023, decade: "2020", title: "GPT-4 e multimodalidade",
    description: "GPT-4 introduz capacidades multimodais robustas e copilots se multiplicam.",
    impact: "Padrão multimodal nas grandes plataformas.", category: "modelo", relevance: 5,
    image: "/linha-do-tempo/20.png",
    imageAlt: "Logotipo do GPT-4",
    links: [
      { label: "OpenAI — GPT-4", href: "https://openai.com/index/gpt-4-research/" },
      { label: "Relatório técnico GPT-4", href: "https://arxiv.org/abs/2303.08774" },
    ],
  },
  {
    id: "llama-2023", year: "2023", yearNum: 2023, decade: "2020", title: "Llama e a era open-weight",
    description: "Meta libera Llama, catalisando uma onda open-source.",
    impact: "Open-weight se torna estratégia central.", category: "modelo", relevance: 4,
    image: "/linha-do-tempo/21.png",
    imageAlt: "Logotipo da Meta",
    links: [
      { label: "Meta — Introducing Llama", href: "https://ai.meta.com/blog/large-language-model-llama-meta-ai/" },
      { label: "Llama no Hugging Face", href: "https://huggingface.co/meta-llama" },
    ],
  },
  {
    id: "regulation-2024", year: "2024", yearNum: 2024, decade: "2020", title: "AI Act da União Europeia",
    description: "Primeira grande regulação abrangente de IA é aprovada.",
    impact: "Marco regulatório global.", category: "fundamentos", relevance: 4,
    image: "/linha-do-tempo/22.png",
    imageAlt: "Bandeira da União Europeia",
    links: [
      { label: "Texto oficial — EU AI Act", href: "https://artificialintelligenceact.eu/" },
      { label: "Comissão Europeia — AI Act", href: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai" },
    ],
  },
  {
    id: "agents-2024", year: "2024", yearNum: 2024, decade: "2020", title: "Era dos agentes",
    description: "Agentes autônomos, computer use e tool use se tornam centrais.",
    impact: "IA passa de chat para ação.", category: "infraestrutura", relevance: 4,
    image: "/linha-do-tempo/23.png",
    imageAlt: "Logo da Anthropic, pioneira em 'computer use'",
    links: [
      { label: "Anthropic — Computer Use", href: "https://www.anthropic.com/news/3-5-models-and-computer-use" },
      { label: "OpenAI — Operator", href: "https://openai.com/index/introducing-operator/" },
    ],
  },
  {
    id: "reasoning-2024", year: "2024–2025", yearNum: 2024, decade: "2020", title: "Modelos de raciocínio",
    description: "Famílias como o1, R1 e Claude reasoning escalam o raciocínio em cadeia.",
    impact: "Salto de capacidade analítica.", category: "modelo", relevance: 5,
    image: "/linha-do-tempo/24.png",
    imageAlt: "Logotipo do DeepSeek",
    links: [
      { label: "OpenAI — Learning to Reason (o1)", href: "https://openai.com/index/learning-to-reason-with-llms/" },
      { label: "DeepSeek-R1 (paper)", href: "https://arxiv.org/abs/2501.12948" },
    ],
  },
  {
    id: "vibe-coding-2025", year: "2025", yearNum: 2025, decade: "2020", title: "Vibe coding",
    description: "Andrej Karpathy cunha o termo 'vibe coding' em fevereiro de 2025 para descrever programar conversando com a IA — descrever a intenção, aceitar diffs, colar erros de volta e iterar.",
    impact: "Consolida um novo estilo de trabalho dev: humano dirige, IA digita.", category: "comercial", relevance: 5,
    image: "https://en.wikipedia.org/wiki/Special:FilePath/Andrej_Karpathy.jpg?width=480",
    imageAlt: "Andrej Karpathy",
    links: [
      { label: "Post original de Karpathy", href: "https://x.com/karpathy/status/1886192184808149383" },
      { label: "Wikipedia — Vibe coding", href: "https://en.wikipedia.org/wiki/Vibe_coding" },
    ],
  },
  {
    id: "claude-code-2025", year: "2025", yearNum: 2025, decade: "2020", title: "Claude Code e agentes no terminal",
    description: "Anthropic lança o Claude Code, agente de IA que vive no terminal e edita repositórios inteiros. Inaugura a categoria de coding agents nativos do shell.",
    impact: "Move o foco do dev do editor para o terminal conversacional.", category: "comercial", relevance: 4,
    image: "/linha-do-tempo/23.png",
    imageAlt: "Logotipo da Anthropic",
    links: [
      { label: "Anthropic — Claude Code", href: "https://www.anthropic.com/claude-code" },
    ],
  },
  {
    id: "opencode-2025", year: "2025", yearNum: 2025, decade: "2020", title: "OpenCode — alternativa open-source",
    description: "A comunidade lança o OpenCode, agente de código no terminal 100% open-source e multi-provedor — funciona com Claude, GPT, Gemini, Groq e modelos locais via Ollama.",
    impact: "Quebra o lock-in de fornecedor nos coding agents.", category: "infraestrutura", relevance: 4,
    image: "https://en.wikipedia.org/wiki/Special:FilePath/Terminal_icon.svg?width=480",
    imageAlt: "Ícone de terminal",
    links: [
      { label: "OpenCode — site oficial", href: "https://opencode.ai" },
      { label: "Documentação", href: "https://opencode.ai/docs" },
    ],
  },
  {
    id: "claude-skills-2025", year: "2025", yearNum: 2025, decade: "2020", title: "Claude Skills (Agent Skills)",
    description: "Anthropic apresenta Skills: pastas com SKILL.md, scripts e recursos que o Claude carrega sob demanda — empacotando conhecimento procedural reutilizável entre conversas, equipes e produtos.",
    impact: "Transforma prompts em capacidades versionáveis e distribuíveis.", category: "infraestrutura", relevance: 4,
    image: "/linha-do-tempo/23.png",
    imageAlt: "Logotipo da Anthropic",
    links: [
      { label: "Anthropic — Skills", href: "https://www.anthropic.com/news/skills" },
      { label: "Docs — Agent Skills", href: "https://docs.claude.com/en/docs/agents-and-tools/agent-skills" },
    ],
  },
  {
    // Revisado em 08/11/2026 (ED-01): o marco antigo "Claude 4.8 Sonnet" (500K
    // tokens, HumanEval ~95%) não tinha fonte específica e não encontramos
    // lançamento com esse nome. O lançamento real da versão 4.8 foi o Opus 4.8.
    id: "claude-4-8-2026", year: "Mai/2026", yearNum: 2026, decade: "2020", title: "Claude Opus 4.8",
    description: "Em 28/05/2026 a Anthropic lança o Claude Opus 4.8, com ganhos em programação com agentes, raciocínio e uso do computador. A empresa relata 69,2% no SWE-Bench Pro e menos tendência a deixar passar falhas no próprio código do que o Opus 4.7; o modo rápido ficou mais veloz e mais barato.",
    impact: "Reforça a disputa por agentes de programação confiáveis, com ênfase em honestidade sobre os próprios erros.", category: "modelo", relevance: 4,
    image: "/linha-do-tempo/23.png",
    imageAlt: "Logotipo da Anthropic",
    links: [
      { label: "Anthropic — Claude Opus 4.8", href: "https://www.anthropic.com/news/claude-opus-4-8" },
      { label: "MacRumors — lançamento do Opus 4.8", href: "https://www.macrumors.com/2026/05/28/anthropic-claude-opus-4-8/" },
    ],
  },
  {
    id: "claude-fable-5-2026", year: "Jun/2026", yearNum: 2026, decade: "2020", title: "Anthropic lança Claude Fable 5 e Mythos 5",
    description: "A Anthropic anuncia Claude Fable 5 e Mythos 5 como modelos de 5ª geração voltados a raciocínio exigente, programação e agentes de longa duração.",
    impact: "Coloca a disputa de modelos de fronteira em novo patamar técnico e torna segurança/controle de acesso parte central do lançamento.", category: "modelo", relevance: 5,
    image: "/linha-do-tempo/23.png",
    imageAlt: "Logotipo da Anthropic",
    links: [
      { label: "Anthropic — Claude Fable 5 e Mythos 5", href: "https://www.anthropic.com/news/claude-fable-5-mythos-5" },
      { label: "Docs — Fable 5 e Mythos 5", href: "https://platform.claude.com/docs/en/about-claude/models/introducing-claude-fable-5-and-claude-mythos-5" },
    ],
  },
  {
    id: "us-directive-fable-mythos-2026", year: "Jun/2026", yearNum: 2026, decade: "2020", title: "EUA suspendem temporariamente acesso ao Fable 5 e Mythos 5",
    description: "Dias após o lançamento, a Anthropic informa que uma diretiva do governo dos EUA suspendeu o acesso ao Claude Fable 5 e Mythos 5 para estrangeiros, citando autoridades de segurança nacional/export control; o acesso ao Fable 5 foi restaurado em julho após negociações.",
    impact: "Marca um precedente de intervenção estatal direta na disponibilidade de modelos de fronteira por razões de segurança nacional.", category: "fundamentos", relevance: 5,
    image: "/linha-do-tempo/27.png",
    imageAlt: "Bandeira dos Estados Unidos",
    links: [
      { label: "Anthropic — declaração sobre a diretiva", href: "https://www.anthropic.com/news/fable-mythos-access" },
      { label: "The New Stack — ordem do governo dos EUA", href: "https://thenewstack.io/us-gov-orders-anthropic-to-pull-fable-5-and-mythos-5-three-days-after-launch/" },
      { label: "The Decoder — banimento suspenso", href: "https://the-decoder.com/anthropics-fable-5-is-back-worldwide-after-a-two-week-government-ban-over-a-jailbreak/" },
    ],
  },
];

export const decades = Array.from(new Set(timeline.map((t) => t.decade))).sort();
export const timelineCategories = ["fundamentos", "acadêmico", "comercial", "infraestrutura", "generativo", "modelo"] as const;