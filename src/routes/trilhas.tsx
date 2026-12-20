import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { tracks } from "@/data/learning";
import { useAppStore } from "@/lib/app-store";
import { Check, ChevronDown, BookOpen, Target, PenLine, HelpCircle } from "lucide-react";
import { useState } from "react";
import { Progress } from "@/components/ui/progress";
import { useT, T } from "@/lib/i18n/context";

export const Route = createFileRoute("/trilhas")({
  head: () => ({ meta: [{ title: "Trilhas de aprendizagem — Atlas da IA" }, { name: "description", content: "Jornadas de estudo do iniciante ao especialista." }, { property: "og:title", content: "Trilhas de aprendizagem — Atlas da IA" }, { property: "og:description", content: "Jornadas de estudo do iniciante ao especialista." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  const { progress, toggleProgress, level } = useAppStore();
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const tDone = useT("Marcar como concluído");
  const tUndo = useT("Marcar como não concluído");
  const recommended = tracks.filter((t) => !level || t.level === level);
  return (
    <div>
      <PageHeader eyebrow="Aprender" title="Trilhas de aprendizagem" description={`Estude IA de forma progressiva. ${level ? `Sugestões para nível "${level}".` : "Sem perfil definido — todas as trilhas listadas."}`} />
      <div className="mx-auto max-w-6xl space-y-6 px-6 py-8">
        {(level ? recommended.concat(tracks.filter((t) => !recommended.includes(t))) : tracks).map((t) => {
          const total = t.modules.length;
          const done = t.modules.filter((m) => progress[`${t.id}:${m.id}`]).length;
          const pct = total ? Math.round((done / total) * 100) : 0;
          return (
            <article key={t.id} className="rounded-2xl border border-border bg-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground"><T>{t.level}</T> · <T>{t.audience}</T></div>
                  <h3 className="mt-1 font-display text-xl font-semibold"><T>{t.title}</T></h3>
                  <p className="mt-1 max-w-2xl text-sm text-muted-foreground"><T>{t.description}</T></p>
                </div>
                <div className="min-w-[180px] rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs">
                  <div className="flex items-center justify-between text-muted-foreground"><span><T>Progresso</T></span><span className="font-display text-foreground">{done}/{total}</span></div>
                  <Progress value={pct} className="mt-2 h-1.5" />
                  <div className="mt-1 text-[10px] text-muted-foreground">{pct}% <T>concluído</T></div>
                </div>
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {t.modules.map((m) => {
                  const key = `${t.id}:${m.id}`;
                  const ok = !!progress[key];
                  const isOpen = !!open[key];
                  return (
                    <div key={m.id} className={`rounded-xl border p-4 transition ${ok ? "border-primary/60 bg-primary/5" : "border-border bg-background"}`}>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{m.duration}</span>
                        <button
                          aria-label={ok ? tUndo : tDone}
                          onClick={() => toggleProgress(key)}
                          className={`grid h-5 w-5 place-items-center rounded-md border transition ${ok ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}
                        >
                          {ok && <Check className="h-3 w-3" />}
                        </button>
                      </div>
                      <div className="mt-1 font-display font-semibold"><T>{m.title}</T></div>
                      <ul className="mt-2 space-y-0.5 text-xs">{m.objectives.map((o) => <li key={o}>· <T>{o}</T></li>)}</ul>

                      <button
                        onClick={() => setOpen((s) => ({ ...s, [key]: !s[key] }))}
                        className="mt-3 flex w-full items-center justify-between rounded-md border border-border bg-background/60 px-2 py-1.5 text-[11px] font-medium hover:bg-muted/60"
                      >
                        <span className="flex items-center gap-1"><BookOpen className="h-3 w-3" /> <T>{isOpen ? "Fechar aula" : "Abrir aula"}</T></span>
                        <ChevronDown className={`h-3 w-3 transition ${isOpen ? "rotate-180" : ""}`} />
                      </button>

                      {isOpen && (
                        <div className="mt-3 space-y-3 rounded-lg border border-border bg-background/80 p-3 text-xs">
                          <section>
                            <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground"><Target className="h-3 w-3" /> <T>Objetivos</T></div>
                            <ul className="mt-1 space-y-1">{m.objectives.map((o) => <li key={o} className="leading-snug">• <T>{o}</T></li>)}</ul>
                          </section>
                          <section>
                            <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground"><PenLine className="h-3 w-3" /> <T>Prática</T></div>
                            <p className="mt-1 leading-snug"><T>{m.practice}</T></p>
                          </section>
                          <section>
                            <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground"><HelpCircle className="h-3 w-3" /> <T>Revisão</T></div>
                            <ul className="mt-1 space-y-1">{m.review.map((r) => <li key={r} className="leading-snug">— <T>{r}</T></li>)}</ul>
                          </section>
                          <button
                            onClick={() => toggleProgress(key)}
                            className={`w-full rounded-md px-3 py-2 text-xs font-semibold transition ${ok ? "border border-border bg-muted text-foreground hover:bg-muted/70" : "bg-primary text-primary-foreground hover:opacity-90"}`}
                          >
                            <T>{ok ? "Desmarcar conclusão" : "Marcar módulo como concluído"}</T>
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
