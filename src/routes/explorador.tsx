import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { useCatalogItems } from "@/lib/use-catalog-items";
import { MindMap } from "@/components/MindMap";
import { Sparkles, Target, Wallet, Globe, ShieldCheck, ArrowRight, Zap, Crown, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/explorador")({
  head: () => ({ meta: [{ title: "Explorador por objetivo — Atlas da IA" }, { name: "description", content: "Qual IA é melhor para o que você quer fazer." }, { property: "og:title", content: "Explorador por objetivo — Atlas da IA" }, { property: "og:description", content: "Qual IA é melhor para o que você quer fazer." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

type Goal = {
  id: string;
  label: string;
  icon: string;
  focus: string[];
  tip: string;
  // tags that strongly indicate relevance for this goal
  tags?: string[];
  // focus values that DISQUALIFY (item is mostly off-topic if it lacks the goal focus and has these)
  excludeIfOnly?: string[];
  // require at least one of these focus values to be present (hard filter)
  requireFocus?: boolean;
};

const goals: Goal[] = [
  { id: "estudar", label: "Estudar e aprender", icon: "📚", focus: ["pesquisa"], tags: ["estudo", "documentos", "pdf", "rag", "citações", "pesquisa"], tip: "Peça explicações em camadas: visão geral → exemplo → analogia.", requireFocus: false },
  { id: "pesquisar", label: "Pesquisar com fontes", icon: "🔎", focus: ["busca", "pesquisa"], tags: ["citações", "rag", "pesquisa", "busca"], tip: "Prefira ferramentas com citação verificável (Perplexity, NotebookLM).", requireFocus: true },
  { id: "programar", label: "Programar", icon: "💻", focus: ["código"], tags: ["código", "ide", "ide-web", "fullstack", "full-stack", "desenvolvedor", "agente"], tip: "Combine assistente no editor + chat para debug e refatoração.", requireFocus: true },
  { id: "imagens", label: "Gerar imagens", icon: "🎨", focus: ["imagem"], tags: ["imagem", "arte", "design", "difusão", "edição"], tip: "Descreva sujeito, luz, lente, estilo e atmosfera.", requireFocus: true },
  { id: "videos", label: "Gerar vídeos", icon: "🎬", focus: ["vídeo"], tags: ["vídeo", "edição", "shorts", "movimento"], tip: "Comece com clipes de 4–8s; vídeos longos ainda são frágeis.", requireFocus: true },
  { id: "audio", label: "Áudio, voz e música", icon: "🎙️", focus: ["áudio"], tags: ["áudio", "voz", "música"], tip: "Use voz sintética com cuidado — sempre obtenha consentimento.", requireFocus: true },
  { id: "resumir", label: "Resumir documentos", icon: "📄", focus: ["pesquisa"], tags: ["documentos", "pdf", "rag", "reuniões", "estudo", "citações"], tip: "Para PDFs longos, prefira ferramentas com RAG/contexto longo.", requireFocus: false },
  { id: "automacao", label: "Automatizar tarefas", icon: "⚙️", focus: ["automação"], tags: ["agente", "agentes", "automação", "integrações", "no-code"], tip: "Comece com fluxos simples e adicione aprovações humanas.", requireFocus: true },
  { id: "empresarial", label: "Uso empresarial", icon: "🏢", focus: [], tags: ["empresarial", "corporativo", "governança", "privacidade", "atendimento", "rh", "bi", "microsoft", "google"], tip: "Avalie governança, LGPD e contratos enterprise antes de subir dados.", requireFocus: false },
  { id: "criativo", label: "Escrita criativa", icon: "✍️", focus: ["texto"], tags: ["escrita", "criativo", "ficção", "copy", "marketing", "humanização", "personagens"], tip: "Aumente a temperatura e dê referências de estilo e voz.", requireFocus: false },
  { id: "dados", label: "Analisar dados", icon: "📊", focus: ["dados"], tags: ["bi", "preditiva", "ciência", "análise", "ml", "mlops", "dados"], tip: "Use Code Interpreter / notebooks para reproduzir resultados.", requireFocus: true },
  { id: "traducao", label: "Traduzir", icon: "🌐", focus: ["texto"], tags: ["tradução", "ptbr", "gramática", "paráfrase", "escrita"], tip: "Para nuance cultural, peça versão literal + adaptada.", requireFocus: false },
];

type Tech = "baixo" | "médio" | "alto";
type Budget = "grátis" | "pago" | "qualquer";
type Privacy = "padrão" | "alta";

function Page() {
  const [goal, setGoal] = useState<Goal | null>(null);
  const [tech, setTech] = useState<Tech>("baixo");
  const [budget, setBudget] = useState<Budget>("qualquer");
  const [privacy, setPrivacy] = useState<Privacy>("padrão");
  const { items: catalogItems } = useCatalogItems();

  const scored = useMemo(() => {
    if (!goal) return [] as Array<{ item: (typeof catalogItems)[number]; score: number; reasons: string[] }>;
    return catalogItems
      .map((c) => {
        let score = 0;
        const reasons: string[] = [];
        const itemTags = c.tags.map((t) => t.toLowerCase());
        const itemFocus = c.focus as string[];

        // --- RELEVANCE (goal) ---
        const focusMatches = goal.focus.filter((f) => itemFocus.includes(f));
        const tagMatches = (goal.tags ?? []).filter((t) => itemTags.includes(t));

        // HARD FILTER: if goal requires a focus match, drop items without it
        if (goal.requireFocus && focusMatches.length === 0) {
          return { item: c, score: -1, reasons: [] };
        }
        // HARD FILTER: if goal has no required focus but has tags, require at least one tag OR a focus match
        if (!goal.requireFocus && goal.focus.length === 0 && tagMatches.length === 0) {
          return { item: c, score: -1, reasons: [] };
        }
        // soft case: no focus required, but if both focus and tag miss, drop
        if (!goal.requireFocus && goal.focus.length > 0 && focusMatches.length === 0 && tagMatches.length === 0) {
          return { item: c, score: -1, reasons: [] };
        }

        if (focusMatches.length) {
          score += focusMatches.length * 40;
          reasons.push(`Foco em ${focusMatches.join(" + ")}`);
        }
        if (tagMatches.length) {
          score += Math.min(tagMatches.length, 3) * 18;
          reasons.push(`Especialista em ${tagMatches.slice(0, 2).join(" / ")}`);
        }

        // penalize items whose focus is mostly unrelated to the goal
        const offTopic = itemFocus.filter(
          (f) => !goal.focus.includes(f) && f !== "multimodal",
        ).length;
        if (focusMatches.length > 0 && offTopic > 2) score -= 4;

        // maturity
        if (c.status.includes("popular")) { score += 6; reasons.push("Popular e maduro"); }
        else if (c.status.includes("emergente")) { score += 2; reasons.push("Em ascensão"); }

        // --- TECH LEVEL (hard-ish) ---
        if (tech === "baixo") {
          const hasNoCode = c.access.includes("web") || c.access.includes("app") || c.access.includes("extensão");
          if (!hasNoCode) return { item: c, score: -1, reasons: [] }; // hard filter: needs no-code surface
          score += 6; reasons.push("Sem código, web/app");
        } else if (tech === "médio") {
          if (c.access.includes("api")) { score += 8; reasons.push("API disponível"); }
          else if (c.access.includes("web") || c.access.includes("app")) { score += 3; }
        } else if (tech === "alto") {
          if (c.openSource || c.access.includes("open-source")) { score += 14; reasons.push("Open-source / self-host"); }
          else if (c.access.includes("api")) { score += 8; reasons.push("API para integração"); }
          else score -= 4;
        }

        // --- BUDGET (hard filter for grátis) ---
        const isFree = c.openSource || c.status.includes("gratuita") || c.status.includes("freemium");
        if (budget === "grátis") {
          if (!isFree) return { item: c, score: -1, reasons: [] };
          score += 10; reasons.push("Versão gratuita disponível");
        } else if (budget === "pago") {
          if (c.status.includes("corporativa") || c.status.includes("paga")) { score += 8; reasons.push("Plano pago/corporativo"); }
          else if (!isFree) { score += 4; }
        }

        // --- PRIVACY (hard filter for alta) ---
        const isPrivate = c.openSource || c.access.includes("enterprise") || c.access.includes("open-source") || itemTags.includes("privacidade") || itemTags.includes("governança");
        if (privacy === "alta") {
          if (!isPrivate) return { item: c, score: -1, reasons: [] };
          score += 12; reasons.push("Pode rodar local ou enterprise");
        }

        return { item: c, score, reasons };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);
  }, [goal, tech, budget, privacy, catalogItems]);

  const top = scored[0];

  return (
    <div>
      <PageHeader eyebrow="Recomendação" title="Qual IA é melhor para o que eu quero fazer?" description="Diga seu objetivo e seu nível técnico — recomendamos IAs adequadas com justificativa." />
      <div className="mx-auto max-w-6xl space-y-8 px-6 py-8">
        <section>
          <h2 className="mb-3 text-sm font-medium text-muted-foreground">Mapa mental da IA</h2>
          <MindMap />
        </section>

        {/* STEP 1: Goal */}
        <section>
          <div className="mb-3 flex items-center gap-2">
            <div className="grid h-7 w-7 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">1</div>
            <h2 className="font-display text-lg font-semibold">Qual o seu objetivo?</h2>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {goals.map((g) => {
              const active = goal?.id === g.id;
              return (
                <button
                  key={g.id}
                  onClick={() => setGoal(g)}
                  className={`group flex items-center gap-2 rounded-xl border p-3 text-left transition ${
                    active ? "border-primary bg-primary/10 shadow-glow" : "border-border bg-card hover:-translate-y-0.5 hover:border-primary/50"
                  }`}
                >
                  <span className="text-xl">{g.icon}</span>
                  <span className="text-sm font-medium">{g.label}</span>
                </button>
              );
            })}
          </div>
          {goal && (
            <div className="mt-3 flex items-start gap-2 rounded-lg border border-primary/30 bg-primary/5 p-3 text-sm">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span><strong className="text-primary">Dica para "{goal.label}":</strong> {goal.tip}</span>
            </div>
          )}
        </section>

        {/* STEP 2: Filters */}
        <section>
          <div className="mb-3 flex items-center gap-2">
            <div className="grid h-7 w-7 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">2</div>
            <h2 className="font-display text-lg font-semibold">Refine pelo seu perfil</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <FilterGroup icon={<Target className="h-4 w-4" />} title="Nível técnico" options={["baixo", "médio", "alto"] as Tech[]} value={tech} onChange={setTech} />
            <FilterGroup icon={<Wallet className="h-4 w-4" />} title="Orçamento" options={["qualquer", "grátis", "pago"] as Budget[]} value={budget} onChange={setBudget} />
            <FilterGroup icon={<ShieldCheck className="h-4 w-4" />} title="Privacidade" options={["padrão", "alta"] as Privacy[]} value={privacy} onChange={setPrivacy} />
          </div>
        </section>

        {/* STEP 3: Results */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="grid h-7 w-7 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">3</div>
              <h2 className="font-display text-lg font-semibold">Recomendações</h2>
            </div>
            {scored.length > 0 && <Badge variant="outline">{scored.length} sugestões</Badge>}
          </div>

          {!goal ? (
            <div className="rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
              <Target className="mx-auto mb-2 h-6 w-6 opacity-50" />
              Escolha um objetivo para ver recomendações personalizadas.
            </div>
          ) : scored.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
              Nenhuma IA encontrada com esses filtros — tente afrouxar privacidade/orçamento.
            </div>
          ) : (
            <>
              {top && (
                <Link to="/catalogo" search={{ focus: top.item.id } as never} className="mb-4 flex items-center justify-between rounded-2xl border border-primary/40 bg-gradient-surface p-5 transition hover:border-primary">
                  <div className="flex items-center gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary shadow-glow">
                      <Crown className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Melhor escolha</div>
                      <div className="font-display text-xl font-semibold">{top.item.name}</div>
                      <div className="text-sm text-muted-foreground">{top.item.specialty}</div>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {top.reasons.slice(0, 3).map((r) => (
                          <span key={r} className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] text-primary">{r}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-primary" />
                </Link>
              )}
              <div className="grid gap-3 md:grid-cols-2">
                {scored.slice(1).map((r, idx) => {
                  const max = top?.score ?? 1;
                  const pct = Math.round((r.score / max) * 100);
                  return (
                    <Link
                      key={r.item.id}
                      to="/catalogo"
                      search={{ focus: r.item.id } as never}
                      className="group rounded-xl border border-border bg-card p-4 transition hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-elegant"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs text-muted-foreground">#{idx + 2}</span>
                            <span className="font-display font-semibold">{r.item.name}</span>
                            {r.item.openSource && <Award className="h-3.5 w-3.5 text-emerald-500" />}
                          </div>
                          <div className="mt-0.5 text-xs text-muted-foreground">{r.item.company} · {r.item.specialty}</div>
                        </div>
                        <div className="flex items-center gap-1 text-xs font-semibold text-primary">
                          <Zap className="h-3 w-3" /> {pct}%
                        </div>
                      </div>
                      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-muted">
                        <div className="h-full bg-gradient-primary transition-all" style={{ width: `${pct}%` }} />
                      </div>
                      <div className="mt-3 flex flex-wrap gap-1">
                        {r.reasons.slice(0, 4).map((rs) => (
                          <span key={rs} className="rounded bg-muted/60 px-1.5 py-0.5 text-[10px] text-muted-foreground">{rs}</span>
                        ))}
                      </div>
                    </Link>
                  );
                })}
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3">
                <Stat label="IAs encontradas" value={scored.length} icon={<Target className="h-4 w-4" />} />
                <Stat label="Open-source no top" value={scored.filter((s) => s.item.openSource).length} icon={<Award className="h-4 w-4" />} />
                <Stat label="Multimodais" value={scored.filter((s) => s.item.multimodal).length} icon={<Globe className="h-4 w-4" />} />
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

function FilterGroup<T extends string>({ icon, title, options, value, onChange }: { icon: React.ReactNode; title: string; options: T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="rounded-xl border border-border bg-card p-3">
      <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">{icon} {title}</div>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button
            key={o}
            onClick={() => onChange(o)}
            className={`rounded-full border px-3 py-1 text-xs capitalize transition ${
              value === o ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:border-primary/40"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value, icon }: { label: string; value: number; icon: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card/60 p-3 text-center">
      <div className="mb-1 flex items-center justify-center gap-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{icon} {label}</div>
      <div className="font-display text-xl">{value}</div>
    </div>
  );
}
