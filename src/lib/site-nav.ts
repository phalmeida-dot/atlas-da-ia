import {
  Home, Clock, BookOpen, Briefcase, Cpu, Library, GitCompare, Compass, GraduationCap,
  FlaskConical, Scale, BookA, Network, ShieldCheck, Layers, BarChart3, Award,
  Terminal, Brain, Newspaper, Youtube, Map as MapIcon, Bot,
  FileText, Lock, type LucideIcon,
} from "lucide-react";

export interface NavItem { title: string; url: string; icon: LucideIcon; desc: string }
export interface NavSection {
  group: string;
  cat: string;
  /** "main" aparece sempre no menu lateral; "more" fica recolhido em "Mais páginas". */
  tier: "main" | "more";
  items: NavItem[];
}

/**
 * Navegação enxuta em 5 destinos principais + seções complementares.
 */
export const siteNav: NavSection[] = [
  {
    group: "Início",
    cat: "cat-indigo",
    tier: "main",
    items: [
      { title: "Início", url: "/", icon: Home, desc: "Busca por tarefa e caminhos rápidos do Atlas." },
      { title: "Qual IA usar?", url: "/explorador", icon: Compass, desc: "Escolha o que quer fazer e veja as IAs indicadas." },
    ],
  },
  {
    group: "Catálogo & Comparar",
    cat: "cat-sky",
    tier: "main",
    items: [
      { title: "Catálogo Curado", url: "/catalogo", icon: Library, desc: "Ferramentas verificadas com fichas e links oficiais." },
      { title: "Comparador", url: "/comparador", icon: GitCompare, desc: "Compare ferramentas de IA lado a lado." },
    ],
  },
  {
    group: "Evolução & Dados",
    cat: "cat-fuchsia",
    tier: "main",
    items: [
      { title: "Benchmarks & custos", url: "/benchmarks", icon: BarChart3, desc: "Desempenho, contexto e preços de modelos." },
      { title: "História da IA", url: "/timeline", icon: Clock, desc: "Linha do tempo de 1950 até 2026." },
      { title: "Notícias", url: "/noticias", icon: Newspaper, desc: "Manchetes de feeds oficiais verificados." },
      { title: "Vídeos", url: "/videos", icon: Youtube, desc: "Player integrado com vídeos de canais de IA." },
    ],
  },
  {
    group: "Agentes & Aprender",
    cat: "cat-violet",
    tier: "main",
    items: [
      { title: "Agentes", url: "/agentes", icon: Bot, desc: "Agentes autônomos e sempre ativos." },
      { title: "Fundamentos", url: "/fundamentos", icon: BookOpen, desc: "Conceitos essenciais explicados com clareza." },
      { title: "Glossário", url: "/glossario", icon: BookA, desc: "Termos de IA em português simples." },
      { title: "Trilhas", url: "/trilhas", icon: GraduationCap, desc: "Roteiros de estudo do básico ao avançado." },
    ],
  },
  {
    group: "Mais recursos",
    cat: "cat-emerald",
    tier: "more",
    items: [
      { title: "Explorar tudo", url: "/explorar", icon: MapIcon, desc: "Índice completo das páginas do app." },
      { title: "Laboratório & Quiz", url: "/laboratorio", icon: FlaskConical, desc: "Quizzes, mitos e perguntas frequentes." },
      { title: "Flashcards", url: "/flashcards", icon: Brain, desc: "Revise conceitos rapidamente." },
      { title: "Certificações", url: "/certificacoes", icon: Award, desc: "Cursos e certificados grátis e pagos." },
      { title: "Mapa do ecossistema", url: "/ecossistema", icon: Network, desc: "Mapa interativo por categoria." },
      { title: "Tipos de IA", url: "/tipos", icon: Layers, desc: "Generativa, preditiva, agente e multimodal." },
      { title: "Uso na prática", url: "/uso", icon: Briefcase, desc: "Workflows e casos de uso por área." },
      { title: "Como é desenvolvida", url: "/desenvolvimento", icon: Cpu, desc: "Do dado ao deploy." },
      { title: "OpenCode", url: "/opencode", icon: Terminal, desc: "Agente de código open-source no terminal." },
      { title: "Hermes Agent", url: "/hermes", icon: Brain, desc: "Arquitetura de agentes locais." },
      { title: "Ética e impactos", url: "/etica", icon: Scale, desc: "Riscos, regulação e sociedade." },
      { title: "LGPD e IA", url: "/lgpd", icon: ShieldCheck, desc: "Proteção de dados aplicada à IA." },
    ],
  },
];

export const mobileBottomNav: Array<{ title: string; url: string; icon: LucideIcon }> = [
  { title: "Início", url: "/", icon: Home },
  { title: "Catálogo", url: "/catalogo", icon: Library },
  { title: "Comparar", url: "/comparador", icon: GitCompare },
  { title: "Evolução", url: "/benchmarks", icon: BarChart3 },
  { title: "Aprender", url: "/fundamentos", icon: BookOpen },
];

export const institutionalNav: NavItem[] = [
  { title: "Termos de uso", url: "/termos", icon: FileText, desc: "Regras de uso do Atlas." },
  { title: "Privacidade", url: "/privacidade", icon: Lock, desc: "Zero rastreamento e dados 100% locais." },
];
