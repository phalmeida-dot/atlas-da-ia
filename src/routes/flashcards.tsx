import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { glossary } from "@/data/glossary";
import { useEffect, useMemo, useState } from "react";
import { RotateCcw, Check, X, Brain, Sparkles } from "lucide-react";

export const Route = createFileRoute("/flashcards")({
  head: () => ({
    meta: [
      { title: "Flashcards de IA — Atlas da IA" },
      { name: "description", content: "Revisão espaçada de conceitos de IA a partir do glossário: veja o termo, tente lembrar, revele e marque se acertou." },
      { property: "og:title", content: "Flashcards de IA — Atlas" },
      { property: "og:description", content: "Fixe conceitos de IA com revisão espaçada leve, direto do glossário." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

type SrsRecord = { ease: number; interval: number; due: number };

const SRS_KEY = "atlas-srs";
const SRS_VERSION = 1;

function loadSrs(): Record<string, SrsRecord> {
  try {
    const raw = localStorage.getItem(SRS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    // Formato versionado: { v: 1, data: {...} }. Aceita o formato antigo
    // (objeto plano) para não perder progresso existente.
    const data = parsed && typeof parsed === "object" && "v" in parsed ? parsed.data : parsed;
    if (!data || typeof data !== "object") return {};
    // Valida cada registro; descarta entradas corrompidas
    const out: Record<string, SrsRecord> = {};
    for (const [k, v] of Object.entries(data as Record<string, unknown>)) {
      const r = v as Partial<SrsRecord>;
      if (typeof r?.ease === "number" && typeof r?.interval === "number" && typeof r?.due === "number") {
        out[k] = { ease: r.ease, interval: r.interval, due: r.due };
      }
    }
    return out;
  } catch { return {}; }
}
function saveSrs(s: Record<string, SrsRecord>) {
  try {
    localStorage.setItem(SRS_KEY, JSON.stringify({ v: SRS_VERSION, data: s }));
  } catch { /* armazenamento cheio ou indisponível — progresso fica só em memória */ }
}

function Page() {
  const [srs, setSrs] = useState<Record<string, SrsRecord>>({});
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => { setSrs(loadSrs()); }, []);

  const queue = useMemo(() => {
    const now = Date.now();
    const withDue = glossary.map((g) => ({ g, due: srs[g.id]?.due ?? 0 }));
    return withDue.filter((x) => x.due <= now).map((x) => x.g);
  }, [srs]);

  const totalReviewed = Object.keys(srs).length;
  const remaining = queue.length;
  const card = queue[idx];

  const grade = (correct: boolean) => {
    if (!card) return;
    const cur = srs[card.id] ?? { ease: 2.5, interval: 1, due: 0 };
    // O próximo vencimento usa o NOVO intervalo calculado, não o anterior.
    const nextInterval = correct ? Math.max(1, Math.round(cur.interval * cur.ease)) : 1;
    const next: SrsRecord = correct
      ? { ease: Math.min(3.0, cur.ease + 0.1), interval: nextInterval, due: Date.now() + nextInterval * 24 * 3600 * 1000 }
      : { ease: Math.max(1.3, cur.ease - 0.2), interval: nextInterval, due: Date.now() + 6 * 3600 * 1000 };
    const updated = { ...srs, [card.id]: next };
    setSrs(updated); saveSrs(updated);
    setFlipped(false);
    // O cartão revisado sai da fila (due futuro), então o próximo cartão fica
    // no MESMO índice — incrementar aqui pularia um cartão e poderia declarar
    // fim com pendentes. Apenas clampa para o novo tamanho da fila.
    setIdx((i) => Math.min(i, Math.max(0, queue.length - 2)));
  };

  const reset = () => { localStorage.removeItem("atlas-srs"); setSrs({}); setIdx(0); setFlipped(false); };

  return (
    <div>
      <PageHeader eyebrow="Praticar" title="Flashcards de IA" description="Revisão espaçada leve dos conceitos do glossário. Veja o termo, tente lembrar, revele e marque se acertou." />

      <div className="mx-auto max-w-3xl space-y-6 px-6 py-8">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="glass rounded-xl border border-border p-3 text-center">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Cartões pendentes</div>
            <div className="font-display text-2xl font-semibold text-primary">{remaining}</div>
          </div>
          <div className="glass rounded-xl border border-border p-3 text-center">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Já revisados</div>
            <div className="font-display text-2xl font-semibold">{totalReviewed}</div>
          </div>
          <div className="glass rounded-xl border border-border p-3 text-center">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Total no baralho</div>
            <div className="font-display text-2xl font-semibold">{glossary.length}</div>
          </div>
        </div>

        {card ? (
          <div className="glass rounded-2xl border border-border p-8 min-h-[280px] flex flex-col">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-muted-foreground">
              <span>Cartão {idx + 1} de {queue.length}</span>
              <span className="rounded-full border border-border px-2 py-0.5">{card.category}</span>
            </div>
            <div className="mt-6 flex-1 flex flex-col justify-center text-center">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Termo</div>
              <h2 className="mt-2 font-display text-3xl font-bold">{card.term}</h2>
              {flipped && (
                <div className="mt-6 space-y-2">
                  <p className="text-sm font-medium text-primary">{card.short}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{card.long}</p>
                </div>
              )}
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {!flipped ? (
                <button onClick={() => setFlipped(true)} className="inline-flex items-center gap-2 rounded-lg bg-gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow">
                  <Sparkles className="h-4 w-4" /> Revelar resposta
                </button>
              ) : (
                <>
                  <button onClick={() => grade(false)} className="inline-flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/20">
                    <X className="h-4 w-4" /> Errei
                  </button>
                  <button onClick={() => grade(true)} className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20">
                    <Check className="h-4 w-4" /> Acertei
                  </button>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="glass rounded-2xl border border-border p-8 text-center">
            <Brain className="mx-auto h-10 w-10 text-primary" />
            <h2 className="mt-3 font-display text-xl font-semibold">Fila vazia por agora 🎉</h2>
            <p className="mt-2 text-sm text-muted-foreground">Você revisou tudo que estava agendado para hoje. Volte amanhã ou reinicie para praticar de novo.</p>
          </div>
        )}

        <div className="flex justify-center">
          <button onClick={reset} className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground">
            <RotateCcw className="h-3 w-3" /> Reiniciar progresso
          </button>
        </div>
      </div>
    </div>
  );
}