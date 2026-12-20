import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { quiz, myths, faq } from "@/data/quiz";
import { Button } from "@/components/ui/button";
import { Check, X, RotateCcw, Trophy, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/laboratorio")({
  head: () => ({ meta: [{ title: "Laboratório interativo — Atlas da IA" }, { name: "description", content: "Quizzes, mitos e perguntas frequentes sobre IA." }, { property: "og:title", content: "Laboratório interativo — Atlas da IA" }, { property: "og:description", content: "Quizzes, mitos e perguntas frequentes sobre IA." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  const BATCH = 5;
  const [seed, setSeed] = useState(0); // forces reshuffle
  const [level, setLevel] = useState<"todos" | "iniciante" | "intermediário" | "avançado">("todos");
  const [page, setPage] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const pool = useMemo(() => {
    const filtered = level === "todos" ? quiz : quiz.filter((q) => q.level === level);
    // Deterministic shuffle by seed using simple LCG over indexes
    const arr = [...filtered];
    let s = seed * 9301 + 49297;
    for (let i = arr.length - 1; i > 0; i--) {
      s = (s * 1103515245 + 12345) & 0x7fffffff;
      const j = s % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    // Also shuffle each question's options deterministically so the correct
    // answer is not always at the same index. We remap `correct` accordingly.
    return arr.map((q, qi) => {
      let qs = (seed + 1) * 2654435761 + qi * 2246822519 + 374761393;
      const idx = q.options.map((_, i) => i);
      for (let i = idx.length - 1; i > 0; i--) {
        qs = (qs * 1664525 + 1013904223) & 0x7fffffff;
        const j = qs % (i + 1);
        [idx[i], idx[j]] = [idx[j], idx[i]];
      }
      const newOptions = idx.map((i) => q.options[i]);
      const newCorrect = idx.indexOf(q.correct);
      return { ...q, options: newOptions, correct: newCorrect };
    });
  }, [level, seed]);

  const totalPages = Math.max(1, Math.ceil(pool.length / BATCH));
  const current = pool.slice(page * BATCH, page * BATCH + BATCH);
  const score = Object.entries(answers).reduce((acc, [id, pick]) => {
    const q = pool.find((x) => x.id === id);
    return acc + (q && q.correct === pick ? 1 : 0);
  }, 0);
  const answeredCount = Object.keys(answers).length;

  const resetAll = () => {
    setAnswers({});
    setPage(0);
    setSeed((s) => s + 1);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Interagir"
        title="Laboratório interativo"
        description={`${quiz.length} questões sobre IA — em blocos de ${BATCH}, com mitos e perguntas frequentes.`}
      />
      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-8 lg:grid-cols-2">
        <section className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Trophy className="h-4 w-4 text-primary" />
                <div className="text-sm">
                  Pontuação <strong>{score}</strong> / {answeredCount}
                  <span className="ml-2 text-xs text-muted-foreground">({pool.length} no pool)</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={level}
                  onChange={(e) => { setLevel(e.target.value as typeof level); setPage(0); }}
                  className="rounded-md border border-border bg-background px-2 py-1 text-xs"
                >
                  <option value="todos">Todos os níveis</option>
                  <option value="iniciante">Iniciante</option>
                  <option value="intermediário">Intermediário</option>
                  <option value="avançado">Avançado</option>
                </select>
                <Button size="sm" variant="outline" onClick={resetAll}>
                  <RotateCcw className="mr-1 h-3 w-3" /> Reiniciar
                </Button>
              </div>
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full bg-gradient-primary transition-all" style={{ width: `${(answeredCount / pool.length) * 100}%` }} />
            </div>
            <div className="mt-1 text-[11px] text-muted-foreground">
              Bloco {page + 1} de {totalPages} · perguntas {page * BATCH + 1}–{Math.min((page + 1) * BATCH, pool.length)}
            </div>
          </div>

          <div className="space-y-4">
            {current.map((q, qi) => {
              const picked = answers[q.id];
              const show = picked !== undefined;
              return (
                <div key={q.id} className="rounded-2xl border border-border bg-card p-5">
                  <div className="flex items-center justify-between">
                    <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      Pergunta {page * BATCH + qi + 1}
                    </div>
                    <span className="rounded-full border border-border bg-muted/50 px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
                      {q.level}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-semibold">{q.question}</h3>
                  <div className="mt-3 space-y-2">
                    {q.options.map((o, i) => {
                      const isCorrect = i === q.correct;
                      return (
                        <button
                          key={i}
                          disabled={show}
                          onClick={() => setAnswers((a) => ({ ...a, [q.id]: i }))}
                          className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-sm transition ${
                            show
                              ? isCorrect
                                ? "border-success/60 bg-success/10"
                                : picked === i
                                ? "border-destructive/60 bg-destructive/10"
                                : "border-border opacity-60"
                              : "border-border hover:border-primary/40"
                          }`}
                        >
                          <span>{o}</span>
                          {show && isCorrect && <Check className="h-4 w-4 text-success" />}
                          {show && picked === i && !isCorrect && <X className="h-4 w-4 text-destructive" />}
                        </button>
                      );
                    })}
                  </div>
                  {show && (
                    <div className="mt-3 rounded-lg bg-muted/50 p-3 text-xs">
                      <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Explicação</div>
                      <div className="mt-1 text-sm">{q.explanation}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-2">
            <Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage((p) => Math.max(0, p - 1))}>
              Anterior
            </Button>
            <div className="text-xs text-muted-foreground">
              Bloco {page + 1} / {totalPages}
            </div>
            <Button
              size="sm"
              disabled={page >= totalPages - 1}
              onClick={() => { setPage((p) => Math.min(totalPages - 1, p + 1)); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            >
              Próximas 5 <ArrowRight className="ml-1 h-3 w-3" />
            </Button>
          </div>
        </section>

        <section className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-display text-lg font-semibold">Mitos e verdades</h3>
            <div className="mt-3 space-y-3">
              {myths.map((m) => (
                <div key={m.myth} className="rounded-lg border border-border p-3 text-sm">
                  <div className="text-xs uppercase tracking-wider text-destructive">Mito</div>
                  <div className="mt-0.5">{m.myth}</div>
                  <div className="mt-2 text-xs uppercase tracking-wider text-success">Verdade</div>
                  <div className="mt-0.5 text-muted-foreground">{m.truth}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-display text-lg font-semibold">Perguntas frequentes</h3>
            <div className="mt-3 space-y-3">
              {faq.map((f) => (
                <details key={f.q} className="rounded-lg border border-border p-3 text-sm">
                  <summary className="cursor-pointer font-medium">{f.q}</summary>
                  <div className="mt-2 text-muted-foreground">{f.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
