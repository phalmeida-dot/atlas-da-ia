import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Database, Brush, Tag, Cpu, Zap, BarChart3, Rocket, Activity, RefreshCw, ShieldCheck, ChevronRight, ChevronDown, Clock, Coins, AlertTriangle, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/desenvolvimento")({
  head: () => ({ meta: [{ title: "Como a IA é desenvolvida — Atlas da IA" }, { name: "description", content: "Ciclo técnico de desenvolvimento de IA." }, { property: "og:title", content: "Como a IA é desenvolvida — Atlas da IA" }, { property: "og:description", content: "Ciclo técnico de desenvolvimento de IA." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

type Step = {
  t: string;
  d: string;
  icon: typeof Database;
  cost: "baixo" | "médio" | "alto";
  duration: string;
  details: string;
  tools: string[];
  pitfalls: string[];
  outputs: string[];
};

const steps: Step[] = [
  { t: "Coleta de dados", icon: Database, cost: "médio", duration: "Semanas a meses",
    d: "Origem, licenças e diversidade. Define o teto do modelo.",
    details: "Determina qualidade, viés e legalidade. Inclui scraping, parcerias, dados sintéticos e datasets públicos. Auditar licenças (CC, GPL, comercial) é obrigatório.",
    tools: ["Common Crawl", "LAION", "HuggingFace Datasets", "Apache Airflow"],
    pitfalls: ["Vazamento de dados pessoais", "Datasets enviesados", "Licenças incompatíveis"],
    outputs: ["Corpus bruto", "Documentação (datasheet)"] },
  { t: "Limpeza e preparação", icon: Brush, cost: "médio", duration: "Dias a semanas",
    d: "Remoção de ruído, deduplicação, normalização.",
    details: "Filtros de qualidade, remoção de PII, deduplicação fuzzy, normalização de encoding. Pode descartar 70%+ do bruto.",
    tools: ["Datatrove", "Trafilatura", "Presidio (PII)", "MinHash dedup"],
    pitfalls: ["Excesso de filtros mata diversidade", "PII passando despercebida"],
    outputs: ["Corpus limpo", "Métricas de qualidade"] },
  { t: "Rotulagem", icon: Tag, cost: "alto", duration: "Contínuo",
    d: "Anotação humana ou semiautomática para tarefas supervisionadas.",
    details: "Inclui RLHF, instruction tuning e preference data. Anotadores precisam de guidelines claros e revisão dupla.",
    tools: ["Label Studio", "Scale AI", "Surge", "Prolific"],
    pitfalls: ["Anotadores sobrecarregados", "Bias dos rotuladores", "Custo escalando"],
    outputs: ["Dataset rotulado", "Inter-annotator agreement"] },
  { t: "Arquitetura", icon: Cpu, cost: "baixo", duration: "Pesquisa contínua",
    d: "Transformers, CNNs, multimodais — escolha conforme o problema.",
    details: "Decisões: tamanho, profundidade, MoE vs dense, modalidades, context length. Trade-offs entre custo de treino e qualidade.",
    tools: ["PyTorch", "JAX", "Megatron", "DeepSpeed"],
    pitfalls: ["Escalar sem motivo", "Ignorar inference cost"],
    outputs: ["Especificação do modelo", "Configs de treino"] },
  { t: "Treinamento", icon: Zap, cost: "alto", duration: "Dias a meses",
    d: "Pré-treino massivo + fine-tuning para especializar.",
    details: "Pré-treino consome 80%+ do custo. Fine-tuning, LoRA, RLHF e DPO ajustam comportamento. Requer paralelismo (data/model/pipeline).",
    tools: ["NVIDIA H100/B200", "TPU v5", "DeepSpeed ZeRO", "FSDP"],
    pitfalls: ["Instabilidade de loss", "OOM em escala", "Custo explodindo"],
    outputs: ["Checkpoints", "Logs de treino"] },
  { t: "Avaliação", icon: BarChart3, cost: "médio", duration: "Contínuo",
    d: "Benchmarks, testes humanos, red teaming e métricas de tarefa.",
    details: "Combina automated evals (MMLU, HumanEval), human evals e red teaming adversarial. Evals customizadas ao caso de uso importam mais que rankings.",
    tools: ["lm-eval-harness", "MT-Bench", "HELM", "Inspect"],
    pitfalls: ["Contaminação de benchmark", "Overfit em métricas públicas"],
    outputs: ["Model card", "Resultados por tarefa"] },
  { t: "Implantação", icon: Rocket, cost: "médio", duration: "Semanas",
    d: "API, app, edge ou local. Escala, custo e latência.",
    details: "Otimizações: quantização (int8/4), speculative decoding, KV cache, batching dinâmico. Multi-região para latência.",
    tools: ["vLLM", "TGI", "TensorRT-LLM", "Ollama"],
    pitfalls: ["Cold start", "Falhas em pico", "Custo de GPU ocioso"],
    outputs: ["Endpoint produtivo", "SLOs definidos"] },
  { t: "Monitoramento", icon: Activity, cost: "baixo", duration: "Sempre",
    d: "Qualidade, deriva, segurança e custos em produção.",
    details: "Telemetria de prompts/respostas, custo por feature, drift de inputs, taxa de jailbreak, satisfação. OpenTelemetry para LLM já é padrão.",
    tools: ["Langfuse", "Helicone", "Arize Phoenix", "Datadog LLM"],
    pitfalls: ["Logs sem PII redaction", "Cegueira a drift"],
    outputs: ["Dashboards", "Alertas"] },
  { t: "Atualização", icon: RefreshCw, cost: "médio", duration: "Mensal a trimestral",
    d: "Novos dados, novo fine-tune, novas versões.",
    details: "Pipeline contínuo: feedback do usuário vira dataset de preferência, que retroalimenta DPO/RLHF. Versionamento e A/B essenciais.",
    tools: ["DVC", "Weights & Biases", "MLflow"],
    pitfalls: ["Catastrophic forgetting", "Regressão silenciosa"],
    outputs: ["Nova versão", "Changelog"] },
  { t: "Segurança & governança", icon: ShieldCheck, cost: "médio", duration: "Permanente",
    d: "LGPD, auditoria, controles de acesso e guardrails.",
    details: "Política de uso, classificação de risco, DPIA/RIPD, guardrails de entrada/saída, comitê de IA. ISO 42001 e NIST AI RMF como referência.",
    tools: ["NeMo Guardrails", "Llama Guard", "Lakera", "Presidio"],
    pitfalls: ["Falsa sensação de segurança", "Filtros sem teste adversarial"],
    outputs: ["Política", "Trilha de auditoria"] },
];

const techDeep = [
  { t: "LLMs", d: "Modelos generativos de linguagem em larga escala.", metric: "175B–2T params", example: "GPT-4, Claude, Gemini, Llama" },
  { t: "Open-source vs fechados", d: "Trade-offs entre controle, custo e suporte.", metric: "Custo total", example: "Llama, Mistral vs GPT, Claude" },
  { t: "Fine-tuning & LoRA", d: "Especializar sem treinar do zero.", metric: "<1% dos params", example: "Adapters de domínio" },
  { t: "Quantização", d: "Rodar modelos grandes em hardware menor.", metric: "4–8× menos RAM", example: "GGUF int4, AWQ" },
  { t: "Local vs nuvem", d: "Privacidade vs escala e custo.", metric: "0 → ∞ req/s", example: "Ollama vs Bedrock" },
  { t: "GPUs", d: "Aceleradores que viabilizam IA moderna.", metric: "TFLOPS / VRAM", example: "H100, B200, MI300" },
  { t: "Benchmarks", d: "MMLU, HumanEval, GPQA — referência com cautela.", metric: "Score 0–100%", example: "Leaderboards" },
  { t: "Janela de contexto", d: "Tokens visíveis simultaneamente ao modelo.", metric: "4k → 2M tokens", example: "Gemini 2M, Claude 200k" },
];

const costColor: Record<Step["cost"], string> = {
  baixo: "border-emerald-500/40 bg-emerald-500/10 text-emerald-500",
  médio: "border-amber-500/40 bg-amber-500/10 text-amber-500",
  alto: "border-destructive/40 bg-destructive/10 text-destructive",
};

function Page() {
  const [active, setActive] = useState(0);
  return (
    <div>
      <PageHeader eyebrow="Engenharia" title="Como a IA é desenvolvida" description="Do dado bruto ao modelo em produção — um pipeline contínuo de engenharia, ciência e governança." />
      <div className="mx-auto max-w-6xl space-y-10 px-6 py-8">
        <section>
          <h2 className="mb-2 font-display text-xl font-semibold">Pipeline de desenvolvimento</h2>
          <p className="mb-4 text-sm text-muted-foreground">Clique em uma etapa para ver detalhes, ferramentas, custo, duração e armadilhas comuns.</p>

          {/* Responsive flowchart grid — no horizontal scroll. Cards wrap
              naturally and arrows render between siblings on the same row. */}
          <div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {steps.map((s, i) => {
              const Icon = s.icon;
              const isActive = i === active;
              return (
                <button
                  key={s.t}
                  onClick={() => setActive(i)}
                  className={`group relative flex flex-col items-center gap-1.5 rounded-xl border p-3 text-center transition ${
                    isActive
                      ? "border-primary bg-primary/10 shadow-glow"
                      : "border-border bg-card hover:-translate-y-0.5 hover:border-primary/40"
                  }`}
                >
                  <div className="absolute left-1 top-1 font-mono text-[9px] text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div
                    className={`grid h-10 w-10 place-items-center rounded-lg ${
                      isActive
                        ? "bg-gradient-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground group-hover:text-primary"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="text-[11px] font-semibold leading-tight">{s.t}</div>
                  {i < steps.length - 1 && (
                    <ChevronRight
                      aria-hidden
                      className="pointer-events-none absolute -right-2 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-muted-foreground/60 sm:block"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active step detail */}
          {(() => {
            const s = steps[active];
            const Icon = s.icon;
            return (
              <div className="overflow-hidden rounded-2xl border border-border bg-card">
                <div className="h-1 bg-gradient-primary" />
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Etapa {active + 1} de {steps.length}</div>
                      <h3 className="font-display text-2xl font-semibold">{s.t}</h3>
                      <p className="text-sm text-muted-foreground">{s.d}</p>
                    </div>
                    <div className="flex gap-2">
                      <span className={`flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] ${costColor[s.cost]}`}>
                        <Coins className="h-3 w-3" /> Custo {s.cost}
                      </span>
                      <span className="flex items-center gap-1 rounded-full border border-border bg-muted/50 px-2.5 py-1 text-[11px] text-muted-foreground">
                        <Clock className="h-3 w-3" /> {s.duration}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed">{s.details}</p>

                  <div className="mt-4 grid gap-3 md:grid-cols-3">
                    <DetailBlock title="Ferramentas comuns" items={s.tools} tone="info" />
                    <DetailBlock title="Saídas" items={s.outputs} tone="ok" icon={<CheckCircle2 className="h-3 w-3" />} />
                    <DetailBlock title="Armadilhas" items={s.pitfalls} tone="warn" icon={<AlertTriangle className="h-3 w-3" />} />
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <button
                      onClick={() => setActive((a) => Math.max(0, a - 1))}
                      disabled={active === 0}
                      className="rounded-full border border-border px-3 py-1 text-xs transition hover:border-primary/40 disabled:opacity-40"
                    >
                      ← Anterior
                    </button>
                    <div className="h-1 flex-1 mx-4 overflow-hidden rounded-full bg-muted">
                      <div className="h-full bg-gradient-primary transition-all" style={{ width: `${((active + 1) / steps.length) * 100}%` }} />
                    </div>
                    <button
                      onClick={() => setActive((a) => Math.min(steps.length - 1, a + 1))}
                      disabled={active === steps.length - 1}
                      className="rounded-full border border-primary bg-primary px-3 py-1 text-xs text-primary-foreground transition disabled:opacity-40"
                    >
                      Próxima →
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}
        </section>

        <section>
          <h2 className="mb-4 font-display text-xl font-semibold">Conceitos técnicos essenciais</h2>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {techDeep.map((s) => (
              <div key={s.t} className="group rounded-xl border border-border bg-card p-4 transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-elegant">
                <div className="font-display font-semibold">{s.t}</div>
                <div className="mt-1 text-xs text-muted-foreground">{s.d}</div>
                <div className="mt-3 rounded-md border border-border/60 bg-muted/40 p-2 text-[11px]">
                  <div className="text-[9px] uppercase tracking-wider text-muted-foreground">Métrica típica</div>
                  <div className="font-mono text-primary">{s.metric}</div>
                </div>
                <div className="mt-1.5 text-[11px] text-muted-foreground">Ex.: {s.example}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function DetailBlock({ title, items, tone, icon }: { title: string; items: string[]; tone: "info" | "ok" | "warn"; icon?: React.ReactNode }) {
  const toneClass = tone === "ok" ? "border-emerald-500/30 bg-emerald-500/5" : tone === "warn" ? "border-amber-500/30 bg-amber-500/5" : "border-border bg-muted/30";
  return (
    <div className={`rounded-lg border ${toneClass} p-3`}>
      <div className="mb-2 flex items-center gap-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
        {icon} {title}
      </div>
      <ul className="space-y-1 text-xs">
        {items.map((i) => <li key={i} className="flex items-start gap-1.5"><ChevronDown className="mt-0.5 h-3 w-3 -rotate-90 shrink-0 text-primary/60" /><span>{i}</span></li>)}
      </ul>
    </div>
  );
}
