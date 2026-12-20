export interface Competitor {
  id: string;
  name: string;
  url: string;
  tagline: string;
  strengths: string[];
  gaps: string[];
  access: string;
  audience: string;
}

/** Qualitative review of official sources, 18 October 2026; not an independent ranking. */
export const competitors: Competitor[] = [
  { id: "atlas", name: "Atlas da IA", url: "https://atlasdaia.com", tagline: "Conhecimento, descoberta e prática de IA num portal em português.", strengths: ["Catálogo compartilhado com comparador e fichas", "Trilhas, quizzes e flashcards", "Notícias, linha do tempo, ética e LGPD", "Guias de OpenCode e Hermes Agent", "Tradução automática, modo leve e instalação PWA"], gaps: ["Traduções automáticas podem conter erros", "Conteúdo descoberto depende de revisão editorial", "Não substitui formação técnica nem emite certificados próprios", "Tutor e serviços externos podem ter limites de uso"], access: "Portal gratuito; conta necessária para recursos pessoais sincronizados. Ferramentas e certificações externas podem ser pagas.", audience: "Iniciantes e profissionais buscando orientação e prática inicial" },
  { id: "theresanai", name: "There's An AI For That", url: "https://theresanaiforthat.com/", tagline: "Descoberta de ferramentas por tarefa e necessidade.", strengths: ["Busca orientada a tarefas", "Listagens com categorias e indicação de preço", "Conteúdo voltado à descoberta de ferramentas"], gaps: ["Não deve ser confundido com um curso estruturado", "Preço e qualidade variam entre ferramentas listadas"], access: "Consulta pública; as ferramentas listadas podem ser gratuitas, freemium, trial ou pagas. Confira os recursos pagos do próprio portal.", audience: "Quem deseja encontrar uma ferramenta para uma tarefa" },
  { id: "futuretools", name: "Future Tools", url: "https://www.futuretools.io/", tagline: "Ferramentas, notícias e conteúdo de Matt Wolfe.", strengths: ["Curadoria de ferramentas", "Notícias e conteúdo em vídeo", "Newsletter e descoberta por categorias"], gaps: ["Predomínio de conteúdo em inglês", "Não substitui um curso com avaliação"], access: "Conteúdo público de descoberta; cada ferramenta tem seu próprio preço.", audience: "Entusiastas acompanhando ferramentas e novidades" },
  { id: "aixploria", name: "AIxploria", url: "https://www.aixploria.com/en/", tagline: "Diretório organizado por categorias, com seleção de ferramentas gratuitas.", strengths: ["Navegação por categorias", "Seleção de ferramentas gratuitas", "Páginas em diferentes idiomas"], gaps: ["Um diretório não equivale a formação prática", "Cobertura de idiomas e recursos varia por página"], access: "Consulta pública; a presença no diretório não torna a ferramenta gratuita.", audience: "Quem procura alternativas por categoria" },
  { id: "elements", name: "Elements of AI", url: "https://www.elementsofai.com/", tagline: "Cursos de IA da MinnaLearn e Universidade de Helsinki.", strengths: ["Introdução estruturada e exercícios", "Cursos para aprender fundamentos e construir com IA", "Estudo no próprio ritmo"], gaps: ["Não é um catálogo de ferramentas de mercado", "Requisitos e idiomas variam entre cursos"], access: "Cursos gratuitos; confirme regras, idioma e disponibilidade de certificado na página do curso.", audience: "Iniciantes buscando uma sequência didática" },
  { id: "huggingface", name: "Hugging Face Learn", url: "https://huggingface.co/learn", tagline: "Cursos e documentação técnica sobre modelos, agentes e aplicações.", strengths: ["Material técnico e exercícios práticos", "Ecossistema de modelos e bibliotecas", "Cursos sobre diferentes áreas da IA"], gaps: ["Alguns cursos exigem programação", "Idioma e profundidade variam por curso"], access: "Materiais abertos; execução de modelos, hospedagem ou recursos externos podem ter custos.", audience: "Pessoas que querem avançar para implementação técnica" },
];
