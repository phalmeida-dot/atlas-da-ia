export interface LgpdPrinciple {
  id: string;
  title: string;
  description: string;
  example: string;
}

export interface LgpdRight {
  id: string;
  title: string;
  description: string;
  article: string;
}

export interface LgpdLegalBasis {
  id: string;
  title: string;
  description: string;
  whenToUse: string;
}

export interface LgpdAiRisk {
  id: string;
  risk: string;
  description: string;
  mitigation: string[];
  severity: "baixo" | "médio" | "alto" | "crítico";
}

export interface LgpdChecklistItem {
  id: string;
  area: string;
  items: string[];
}

export const lgpdOverview = {
  fullName: "Lei Geral de Proteção de Dados Pessoais",
  number: "Lei nº 13.709/2018",
  inForceSince: "18 de setembro de 2020 (sanções desde 1º de agosto de 2021)",
  regulator: "ANPD — Autoridade Nacional de Proteção de Dados",
  scope:
    "Regula o tratamento de dados pessoais — inclusive em meios digitais — por pessoa física ou jurídica de direito público ou privado, com objetivo de proteger direitos fundamentais de liberdade, privacidade e o livre desenvolvimento da personalidade.",
  whyAi:
    "Toda IA que coleta, treina com, infere sobre ou gera dados pessoais está sob a LGPD. Prompts contendo CPF, e-mail, conversas, áudio de voz, imagens de rostos ou prontuários são dados pessoais — e exigem base legal, finalidade, transparência e segurança.",
};

export const lgpdPrinciples: LgpdPrinciple[] = [
  { id: "finalidade", title: "Finalidade", description: "Tratamento para propósitos legítimos, específicos, explícitos e informados ao titular.", example: "Usar prompts para suporte ao cliente — não para treinar modelos sem aviso." },
  { id: "adequacao", title: "Adequação", description: "Compatibilidade do tratamento com as finalidades informadas.", example: "Dados de cadastro não devem virar perfil de marketing sem nova base." },
  { id: "necessidade", title: "Necessidade", description: "Limitação ao mínimo necessário para alcançar a finalidade.", example: "Não pedir CPF para um chatbot que só responde dúvidas públicas." },
  { id: "livre-acesso", title: "Livre acesso", description: "Garantia de consulta facilitada e gratuita sobre forma, duração e integralidade dos dados.", example: "Painel onde o usuário vê tudo o que a IA armazenou sobre ele." },
  { id: "qualidade", title: "Qualidade dos dados", description: "Exatidão, clareza, relevância e atualização conforme a finalidade.", example: "Modelos preditivos com dados desatualizados produzem decisões injustas." },
  { id: "transparencia", title: "Transparência", description: "Informações claras, precisas e facilmente acessíveis sobre o tratamento.", example: "Avisar que a resposta foi gerada por IA e que o prompt pode ser revisado." },
  { id: "seguranca", title: "Segurança", description: "Medidas técnicas e administrativas para proteger os dados.", example: "Criptografia, controle de acesso, isolamento de tenants, logs auditáveis." },
  { id: "prevencao", title: "Prevenção", description: "Adoção de medidas para prevenir danos.", example: "Filtros de PII em prompts antes de enviar para LLM externo." },
  { id: "nao-discriminacao", title: "Não discriminação", description: "Impossibilidade de tratamento para fins discriminatórios ilícitos ou abusivos.", example: "Score de crédito por IA não pode penalizar por raça, gênero ou CEP." },
  { id: "responsabilizacao", title: "Responsabilização e prestação de contas", description: "Demonstração de adoção de medidas eficazes e capazes de comprovar a observância.", example: "Manter RIPD, registros de tratamento e relatórios para a ANPD." },
];

export const lgpdRights: LgpdRight[] = [
  { id: "confirmacao", title: "Confirmação da existência de tratamento", description: "Saber se seus dados estão sendo tratados.", article: "Art. 18, I" },
  { id: "acesso", title: "Acesso aos dados", description: "Obter cópia dos dados pessoais tratados.", article: "Art. 18, II" },
  { id: "correcao", title: "Correção", description: "Corrigir dados incompletos, inexatos ou desatualizados.", article: "Art. 18, III" },
  { id: "anonimizacao", title: "Anonimização, bloqueio ou eliminação", description: "Anonimizar, bloquear ou eliminar dados desnecessários, excessivos ou tratados em desconformidade.", article: "Art. 18, IV" },
  { id: "portabilidade", title: "Portabilidade", description: "Levar seus dados para outro fornecedor.", article: "Art. 18, V" },
  { id: "eliminacao", title: "Eliminação de dados consentidos", description: "Apagar dados tratados com base em consentimento.", article: "Art. 18, VI" },
  { id: "informacao-compartilhamento", title: "Informação sobre compartilhamento", description: "Saber com quais entidades públicas e privadas seus dados foram compartilhados.", article: "Art. 18, VII" },
  { id: "recusa-consentimento", title: "Informação sobre não consentir", description: "Saber as consequências de não fornecer consentimento.", article: "Art. 18, VIII" },
  { id: "revogacao", title: "Revogação do consentimento", description: "Revogar consentimento a qualquer momento.", article: "Art. 18, IX" },
  { id: "revisao-automatizada", title: "Revisão de decisões automatizadas", description: "Solicitar revisão de decisões tomadas unicamente com base em tratamento automatizado que afetem seus interesses — central para IA.", article: "Art. 20" },
];

export const lgpdLegalBases: LgpdLegalBasis[] = [
  { id: "consentimento", title: "Consentimento", description: "Manifestação livre, informada e inequívoca do titular.", whenToUse: "Marketing, perfilamento opcional, uso de dados sensíveis fora de hipóteses específicas." },
  { id: "contrato", title: "Execução de contrato", description: "Necessário para executar contrato do qual o titular é parte.", whenToUse: "Login, faturamento, entrega de serviço contratado." },
  { id: "obrigacao-legal", title: "Obrigação legal ou regulatória", description: "Cumprimento de obrigação imposta ao controlador.", whenToUse: "Emissão de nota fiscal, retenção fiscal, KYC bancário." },
  { id: "politicas-publicas", title: "Execução de políticas públicas", description: "Pela administração pública para política prevista em lei.", whenToUse: "Programas sociais, saúde pública." },
  { id: "estudos", title: "Estudos por órgão de pesquisa", description: "Garantida sempre que possível a anonimização.", whenToUse: "Pesquisa científica, treinamento de modelos com dados anonimizados." },
  { id: "interesse-legitimo", title: "Legítimo interesse", description: "Interesses legítimos do controlador ou de terceiros, exceto se prevalecerem direitos do titular.", whenToUse: "Antifraude, segurança da rede, métricas internas — exige teste de balanceamento (LIA)." },
  { id: "credito", title: "Proteção ao crédito", description: "Tratamento para proteção ao crédito conforme legislação pertinente.", whenToUse: "Análise de risco e bureaus de crédito." },
  { id: "vida", title: "Proteção da vida", description: "Proteção da vida ou incolumidade física do titular ou de terceiros.", whenToUse: "Emergências médicas." },
  { id: "saude", title: "Tutela da saúde", description: "Procedimento por profissionais ou autoridades sanitárias.", whenToUse: "Atendimento médico, pesquisa em saúde." },
  { id: "exercicio-direitos", title: "Exercício regular de direitos", description: "Em processo judicial, administrativo ou arbitral.", whenToUse: "Defesa em processos." },
];

export const lgpdAiRisks: LgpdAiRisk[] = [
  {
    id: "treino-pii",
    risk: "Uso de prompts para treinar modelos",
    description: "Conversas com IA generativa podem ser usadas para treinar futuros modelos, expondo dados pessoais e segredos comerciais.",
    mitigation: ["Usar contas Enterprise/API com opt-out de treino", "Filtrar PII antes de enviar", "Política interna proibindo dados sensíveis em ferramentas públicas"],
    severity: "alto",
  },
  {
    id: "memoria-modelo",
    risk: "Memorização de dados pelo modelo",
    description: "LLMs podem memorizar e regurgitar trechos de dados de treino, inclusive PII.",
    mitigation: ["Differential privacy", "Auditoria de outputs", "Sanitização de dataset de treino"],
    severity: "alto",
  },
  {
    id: "decisao-automatizada",
    risk: "Decisão automatizada sem revisão humana",
    description: "Crédito, recrutamento, fraude e moderação por IA sem revisão violam o Art. 20 da LGPD.",
    mitigation: ["Human-in-the-loop", "Canal de contestação", "Documentação dos critérios", "RIPD obrigatório"],
    severity: "crítico",
  },
  {
    id: "vies-algoritmico",
    risk: "Viés algorítmico e discriminação",
    description: "Modelos amplificam vieses dos dados, podendo violar o princípio de não discriminação.",
    mitigation: ["Auditoria de fairness", "Datasets balanceados", "Métricas por grupo", "Comitê de ética"],
    severity: "alto",
  },
  {
    id: "transferencia-internacional",
    risk: "Transferência internacional de dados",
    description: "Maioria das APIs de IA processa dados fora do Brasil — exige base legal específica (Art. 33).",
    mitigation: ["Cláusulas contratuais padrão", "Países com nível adequado", "Consentimento específico", "Avaliar provedores nacionais"],
    severity: "médio",
  },
  {
    id: "deepfake",
    risk: "Deepfakes e dados biométricos",
    description: "Geração de imagem/voz de pessoas reais sem consentimento — dado pessoal sensível (Art. 11).",
    mitigation: ["Consentimento explícito", "Marca d'água/C2PA", "Banco de vozes/rostos autorizados"],
    severity: "crítico",
  },
  {
    id: "prompt-injection",
    risk: "Prompt injection e exfiltração",
    description: "Atacantes podem extrair dados de outros usuários via instruções maliciosas.",
    mitigation: ["Isolamento por tenant", "Guardrails", "Sanitização de inputs", "Princípio do menor privilégio em tools"],
    severity: "alto",
  },
  {
    id: "shadow-ai",
    risk: "Shadow AI",
    description: "Funcionários colando dados sensíveis em IAs públicas sem aprovação.",
    mitigation: ["Política clara de uso de IA", "DLP", "Oferecer alternativa corporativa", "Treinamento"],
    severity: "alto",
  },
  {
    id: "alucinacao-pii",
    risk: "Alucinação envolvendo pessoas reais",
    description: "Modelos podem inventar fatos sobre pessoas identificáveis — risco de difamação e dado incorreto.",
    mitigation: ["RAG com fontes", "Disclaimers", "Direito de correção facilitado"],
    severity: "médio",
  },
  {
    id: "retencao",
    risk: "Retenção excessiva de logs",
    description: "Armazenar prompts indefinidamente viola necessidade e finalidade.",
    mitigation: ["Política de retenção", "Anonimização após N dias", "Logs separados por finalidade"],
    severity: "médio",
  },
];

export const lgpdChecklist: LgpdChecklistItem[] = [
  {
    id: "governanca",
    area: "Governança",
    items: [
      "Nomear DPO (Encarregado) e divulgar contato",
      "Política de Privacidade pública e clara",
      "Política interna de uso de IA",
      "Registro de operações de tratamento (ROPA)",
      "Comitê de IA / privacidade",
    ],
  },
  {
    id: "bases-legais",
    area: "Bases legais",
    items: [
      "Mapear cada uso de IA e sua base legal",
      "Teste de legítimo interesse (LIA) quando aplicável",
      "Consentimento granular, livre e revogável quando exigido",
      "Atenção redobrada a dados sensíveis (Art. 11)",
    ],
  },
  {
    id: "transparencia",
    area: "Transparência",
    items: [
      "Informar que a interação é com IA",
      "Explicar finalidade do uso de prompts e dados",
      "Divulgar provedores de IA usados (subcontratados)",
      "Disponibilizar canal para exercício de direitos",
    ],
  },
  {
    id: "tecnico",
    area: "Segurança técnica",
    items: [
      "Criptografia em trânsito e em repouso",
      "Controle de acesso e MFA",
      "Filtros automáticos de PII em prompts",
      "Isolamento de dados entre clientes",
      "Plano de resposta a incidentes (comunicar ANPD em prazo razoável)",
    ],
  },
  {
    id: "ia-especifico",
    area: "Específico para IA",
    items: [
      "RIPD (Relatório de Impacto) para casos de alto risco",
      "Human-in-the-loop em decisões com efeito relevante",
      "Direito à revisão de decisão automatizada (Art. 20)",
      "Auditoria de viés e fairness",
      "Avaliação de fornecedor de IA: política de uso de dados, retenção e treino",
    ],
  },
  {
    id: "fornecedores",
    area: "Fornecedores e contratos",
    items: [
      "DPA (Data Processing Agreement) com cada provedor de IA",
      "Cláusulas de transferência internacional",
      "Direito de auditoria",
      "Obrigação de notificar incidentes",
    ],
  },
];

export const lgpdSanctions = [
  "Advertência com prazo para adoção de medidas corretivas",
  "Multa simples de até 2% do faturamento (limitada a R$ 50 milhões por infração)",
  "Multa diária",
  "Publicização da infração",
  "Bloqueio dos dados pessoais",
  "Eliminação dos dados pessoais",
  "Suspensão parcial do funcionamento do banco de dados (até 12 meses)",
  "Suspensão do exercício da atividade de tratamento (até 12 meses)",
  "Proibição parcial ou total do exercício de atividades relacionadas a tratamento de dados",
];

export const lgpdSensitiveData = [
  "Origem racial ou étnica",
  "Convicção religiosa",
  "Opinião política",
  "Filiação a sindicato ou organização religiosa, filosófica ou política",
  "Dado referente à saúde",
  "Dado referente à vida sexual",
  "Dado genético",
  "Dado biométrico (face, voz, digital)",
];

export const lgpdComparison = [
  { topic: "Escopo", lgpd: "Brasil — dados de pessoas no território nacional", gdpr: "União Europeia — residentes da UE", aiAct: "UE — sistemas de IA classificados por risco" },
  { topic: "Multa máxima", lgpd: "2% do faturamento, até R$ 50 mi por infração", gdpr: "4% do faturamento global, até €20 mi", aiAct: "Até 7% do faturamento global ou €35 mi" },
  { topic: "Autoridade", lgpd: "ANPD", gdpr: "Autoridades nacionais (CNIL, ICO, AEPD...)", aiAct: "AI Office + autoridades nacionais" },
  { topic: "Decisão automatizada", lgpd: "Direito de revisão (Art. 20)", gdpr: "Direito de não ser submetido (Art. 22)", aiAct: "Proibições para alto risco" },
  { topic: "IA generativa", lgpd: "Aplicação por princípios (sem norma específica)", gdpr: "Idem + diretrizes EDPB", aiAct: "Obrigações específicas para modelos de propósito geral" },
];