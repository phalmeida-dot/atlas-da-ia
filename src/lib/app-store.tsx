import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type UserLevel = "iniciante" | "intermediário" | "avançado" | "especialista";
export type UserInterest = "design" | "código" | "negócios" | "ética";
export type UserGoal = "aprender" | "comparar" | "atualizar";

interface AppState {
  favorites: string[];
  toggleFavorite: (id: string) => void;
  compare: string[];
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
  level: UserLevel | null;
  setLevel: (l: UserLevel) => void;
  interests: UserInterest[];
  toggleInterest: (i: UserInterest) => void;
  setInterests: (i: UserInterest[]) => void;
  goal: UserGoal | null;
  setGoal: (g: UserGoal) => void;
  votes: Record<string, boolean>;
  toggleVote: (id: string) => void;
  saved: Record<string, boolean>;
  toggleSaved: (id: string) => void;
  follows: string[];
  toggleFollow: (id: string) => void;
  progress: Record<string, boolean>;
  toggleProgress: (id: string) => void;
  onboarded: boolean;
  setOnboarded: (v: boolean) => void;
  visited: Record<string, boolean>;
  markVisited: (path: string) => void;
  badges: string[];
  liteMode: boolean;
  setLiteMode: (v: boolean) => void;
  toggleLiteMode: () => void;
}

const Ctx = createContext<AppState | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [compare, setCompare] = useState<string[]>([]);
  const [level, setLevelState] = useState<UserLevel | null>(null);
  const [interests, setInterestsState] = useState<UserInterest[]>([]);
  const [goal, setGoalState] = useState<UserGoal | null>(null);
  const [votes, setVotes] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const [follows, setFollows] = useState<string[]>([]);
  const [progress, setProgress] = useState<Record<string, boolean>>({});
  const [onboarded, setOnboardedState] = useState(false);
  const [visited, setVisited] = useState<Record<string, boolean>>({});
  const [liteMode, setLiteModeState] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("atlas-state");
      if (raw) {
        const s = JSON.parse(raw);
        setFavorites(s.favorites ?? []);
        setLevelState(s.level ?? null);
        setProgress(s.progress ?? {});
        setOnboardedState(s.onboarded ?? false);
        setInterestsState(s.interests ?? []);
        setGoalState(s.goal ?? null);
        setVotes(s.votes ?? {});
        setSaved(s.saved ?? {});
        setFollows(Array.isArray(s.follows) ? s.follows : []);
        setVisited(s.visited ?? {});
        if (typeof s.liteMode === "boolean") setLiteModeState(s.liteMode);
      }
    } catch {}
    // Auto-ativa modo leve em conexões lentas ou quando o usuário pediu redução de movimento.
    try {
      const saved = localStorage.getItem("atlas-state");
      const parsed = saved ? JSON.parse(saved) : {};
      if (typeof parsed.liteMode !== "boolean") {
        const conn = (navigator as any).connection;
        const slow = conn && (conn.saveData || /2g/i.test(conn.effectiveType || ""));
        const lowMem = (navigator as any).deviceMemory && (navigator as any).deviceMemory <= 2;
        const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        if (slow || lowMem || reduced) setLiteModeState(true);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        "atlas-state",
        JSON.stringify({ favorites, level, progress, onboarded, interests, goal, votes, saved, follows, visited, liteMode }),
      );
    } catch { /* armazenamento indisponível */ }
  }, [favorites, level, progress, onboarded, interests, goal, votes, saved, follows, visited, liteMode]);

  // Aplica a classe lite-mode no <html> para CSS desligar animações pesadas.
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("lite-mode", liteMode);
  }, [liteMode]);

  // Badges derivados — alegres e simples
  const badges: string[] = [];
  if (onboarded) badges.push("Bem-vindo");
  if (favorites.length >= 3) badges.push("Curador");
  if (favorites.length >= 10) badges.push("Colecionador");
  if (Object.values(progress).filter(Boolean).length >= 3) badges.push("Estudante");
  if (Object.values(progress).filter(Boolean).length >= 10) badges.push("Mestre dos Prompts");
  if (Object.values(votes).filter(Boolean).length >= 5) badges.push("Voz da Comunidade");
  if (visited["/etica"] || visited["/lgpd"]) badges.push("Explorador de Ética");
  if (visited["/benchmarks"]) badges.push("Analista");
  if (Object.keys(visited).length >= 8) badges.push("Navegador");
  if (Object.values(saved).filter(Boolean).length >= 3) badges.push("Guardião");

  return (
    <Ctx.Provider
      value={{
        favorites,
        toggleFavorite: (id) =>
          setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id])),
        compare,
        toggleCompare: (id) =>
          setCompare((c) =>
            c.includes(id) ? c.filter((x) => x !== id) : c.length >= 4 ? c : [...c, id],
          ),
        clearCompare: () => setCompare([]),
        level,
        setLevel: setLevelState,
        interests,
        toggleInterest: (i) =>
          setInterestsState((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i])),
        setInterests: setInterestsState,
        goal,
        setGoal: setGoalState,
        votes,
        toggleVote: (id) => setVotes((v) => ({ ...v, [id]: !v[id] })),
        saved,
        toggleSaved: (id) => setSaved((s) => ({ ...s, [id]: !s[id] })),
        follows,
        toggleFollow: (id) => setFollows((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id])),
        progress,
        toggleProgress: (id) => setProgress((p) => ({ ...p, [id]: !p[id] })),
        onboarded,
        setOnboarded: setOnboardedState,
        visited,
        markVisited: (path) => setVisited((v) => (v[path] ? v : { ...v, [path]: true })),
        badges,
        liteMode,
        setLiteMode: setLiteModeState,
        toggleLiteMode: () => setLiteModeState((v) => !v),
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export const useAppStore = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAppStore must be inside AppStoreProvider");
  return v;
};
