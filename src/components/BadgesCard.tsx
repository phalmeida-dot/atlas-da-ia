import { Trophy } from "lucide-react";
import { useAppStore } from "@/lib/app-store";
import { T } from "@/lib/i18n/context";

const ALL_BADGES: { id: string; emoji: string; desc: string }[] = [
  { id: "Bem-vindo", emoji: "👋", desc: "Completou o onboarding" },
  { id: "Curador", emoji: "⭐", desc: "Favoritou 3+ IAs" },
  { id: "Colecionador", emoji: "📦", desc: "Favoritou 10+ IAs" },
  { id: "Estudante", emoji: "📖", desc: "Concluiu 3 módulos" },
  { id: "Mestre dos Prompts", emoji: "🧙", desc: "Concluiu 10 módulos" },
  { id: "Voz da Comunidade", emoji: "🗳️", desc: "Votou em 5 IAs" },
  { id: "Explorador de Ética", emoji: "⚖️", desc: "Visitou Ética/LGPD" },
  { id: "Analista", emoji: "📊", desc: "Explorou Benchmarks" },
  { id: "Navegador", emoji: "🧭", desc: "Visitou 8+ seções" },
];

export function BadgesCard({ compact = false }: { compact?: boolean }) {
  const { badges } = useAppStore();
  const earned = new Set(badges);
  const earnedCount = badges.length;

  if (compact) {
    if (earnedCount === 0) return null;
    return (
      <div className="flex flex-wrap items-center gap-1 px-2 pb-2">
        {ALL_BADGES.filter((b) => earned.has(b.id)).slice(0, 5).map((b) => (
          <span
            key={b.id}
            title={b.id + " — " + b.desc}
            className="grid h-7 w-7 place-items-center rounded-full bg-gradient-primary text-base shadow-sm"
            aria-label={b.id}
          >
            {b.emoji}
          </span>
        ))}
        {earnedCount > 5 && (
          <span className="text-[10px] text-muted-foreground">+{earnedCount - 5}</span>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card/70 p-5 backdrop-blur">
      <div className="mb-3 flex items-center gap-2">
        <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary text-primary-foreground">
          <Trophy className="h-4 w-4" />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground"><T>Suas conquistas</T></div>
          <div className="font-display text-lg font-semibold">
            {earnedCount}/{ALL_BADGES.length} <span className="text-sm font-normal text-muted-foreground"><T>badges</T></span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {ALL_BADGES.map((b) => {
          const got = earned.has(b.id);
          return (
            <div
              key={b.id}
              title={b.id + " — " + b.desc}
              className={`flex min-w-0 items-center gap-3 rounded-xl border p-3 transition ${got ? "border-primary/60 bg-primary/5" : "border-border bg-muted/30 opacity-60 grayscale"}`}
            >
              <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg bg-background text-xl" aria-hidden>{b.emoji}</span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-xs font-semibold"><T>{b.id}</T></div>
                <div className="truncate text-[10px] text-muted-foreground"><T>{b.desc}</T></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}