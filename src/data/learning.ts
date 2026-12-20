export interface LearningModule {
  id: string;
  title: string;
  duration: string;
  objectives: string[];
  practice: string;
  review: string[];
}

export interface LearningTrack {
  id: string;
  title: string;
  level: "iniciante" | "intermediário" | "avançado" | "especialista";
  audience: string;
  description: string;
  prerequisites: string[];
  modules: LearningModule[];
}

export const tracks: LearningTrack[] = [
  {
    id: "leigos",
    title: "IA para leigos",
    level: "iniciante",
    audience: "Curiosos, sem conhecimento técnico",
    description: "Entenda o que é IA, como conversar com modelos e usar bem no dia a dia.",
    prerequisites: ["Saber navegar na web"],
    modules: [
      { id: "l1", title: "O que é IA, afinal", duration: "20 min", objectives: ["Diferenciar IA, ML, DL e generativa", "Reconhecer aplicações cotidianas"], practice: "Liste 5 lugares onde você já usou IA hoje.", review: ["O que é um modelo?", "Diferença entre IA e ML"] },
      { id: "l2", title: "Conversando com IAs", duration: "30 min", objectives: ["Escrever bons prompts", "Iterar com feedback"], practice: "Use o ChatGPT para planejar uma viagem.", review: ["O que é prompt?", "Como melhorar uma resposta?"] },
      { id: "l3", title: "Uso responsável", duration: "20 min", objectives: ["Verificar fontes", "Cuidar de dados pessoais"], practice: "Tente identificar uma alucinação.", review: ["O que é alucinação?", "O que evitar compartilhar?"] },
    ],
  },
  {
    id: "profissionais",
    title: "IA para profissionais",
    level: "intermediário",
    audience: "Quem quer ganhar produtividade no trabalho",
    description: "Workflows reais com IA para escrita, análise, apresentações e automação leve.",
    prerequisites: ["IA para leigos"],
    modules: [
      { id: "p1", title: "Workflows de produtividade", duration: "45 min", objectives: ["Criar prompts reutilizáveis", "Combinar múltiplas ferramentas"], practice: "Construa um template de relatório semanal.", review: ["O que é um workflow?"] },
      { id: "p2", title: "Documentos e dados", duration: "45 min", objectives: ["Resumir documentos longos", "Extrair informações"], practice: "Resuma um PDF de 30 páginas.", review: ["O que é janela de contexto?"] },
      { id: "p3", title: "Apresentações e visuais", duration: "30 min", objectives: ["Usar IA para slides e imagens"], practice: "Gere um deck de 5 slides.", review: ["Direitos de imagem geradas?"] },
    ],
  },
  {
    id: "devs",
    title: "IA para programadores",
    level: "intermediário",
    audience: "Devs querendo dominar IA no fluxo",
    description: "Use IA para escrever, refatorar e revisar código, e construa apps com LLMs.",
    prerequisites: ["Programação básica"],
    modules: [
      { id: "d1", title: "Copilots no editor", duration: "45 min", objectives: ["Dominar GitHub Copilot e Cursor"], practice: "Refatore um módulo legado.", review: ["Quando NÃO aceitar uma sugestão?"] },
      { id: "d2", title: "APIs de LLM", duration: "60 min", objectives: ["Chamar OpenAI/Anthropic", "Tratar erros"], practice: "Construa um resumo via API.", review: ["O que são tokens?"] },
      { id: "d3", title: "RAG e agentes", duration: "90 min", objectives: ["Construir um RAG simples", "Entender agentes"], practice: "RAG sobre 5 PDFs.", review: ["Quando RAG vs fine-tuning?"] },
    ],
  },
  {
    id: "empresas",
    title: "IA para empresas",
    level: "avançado",
    audience: "Líderes e times técnicos avaliando IA",
    description: "Governança, casos de uso, segurança, custos e estratégia de IA corporativa.",
    prerequisites: ["Visão de produto/tecnologia"],
    modules: [
      { id: "e1", title: "Mapeando casos de uso", duration: "60 min", objectives: ["Priorizar oportunidades", "Definir ROI"], practice: "Liste 10 casos e priorize por impacto/esforço.", review: ["Critérios de priorização?"] },
      { id: "e2", title: "Governança, dados e privacidade", duration: "90 min", objectives: ["Construir guardrails", "LGPD"], practice: "Esboce uma política interna de IA.", review: ["O que entra na política?"] },
      { id: "e3", title: "Arquitetura e custos", duration: "90 min", objectives: ["Decidir modelo, hosting, RAG"], practice: "Desenhe uma arquitetura para um caso interno.", review: ["Trade-offs principais?"] },
    ],
  },
  {
    id: "generativa",
    title: "IA generativa a fundo",
    level: "avançado",
    audience: "Quem quer dominar conteúdos multimodais",
    description: "Texto, imagem, vídeo, áudio: ferramentas, técnicas e direção criativa.",
    prerequisites: ["IA para profissionais"],
    modules: [
      { id: "g1", title: "Prompt avançado", duration: "60 min", objectives: ["Estruturar prompts complexos"], practice: "Crie um template para textos longos.", review: ["Como controlar tom e formato?"] },
      { id: "g2", title: "Imagem e direção visual", duration: "60 min", objectives: ["Trabalhar estilo e composição"], practice: "Crie uma série de 6 imagens coesas.", review: ["Como manter consistência?"] },
      { id: "g3", title: "Vídeo e áudio", duration: "60 min", objectives: ["Combinar voz, vídeo e edição"], practice: "Produza um vídeo de 30s com voz IA.", review: ["Cuidados éticos?"] },
    ],
  },
  {
    id: "fundamentos",
    title: "Fundamentos técnicos",
    level: "especialista",
    audience: "Quem quer entender o que está por baixo",
    description: "Transformers, treinamento, avaliação e operação de modelos.",
    prerequisites: ["Matemática básica, programação"],
    modules: [
      { id: "t1", title: "Como um Transformer funciona", duration: "90 min", objectives: ["Entender atenção e contexto"], practice: "Acompanhe um notebook de minicode.", review: ["Por que atenção?"] },
      { id: "t2", title: "Treinamento e fine-tuning", duration: "120 min", objectives: ["Pipeline de treino", "LoRA"], practice: "Faça um fine-tune leve.", review: ["O que é LoRA?"] },
      { id: "t3", title: "Avaliação e segurança", duration: "60 min", objectives: ["Benchmarks", "Red teaming"], practice: "Avalie um modelo numa tarefa real.", review: ["Limites de benchmarks?"] },
    ],
  },
];