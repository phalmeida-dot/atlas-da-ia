import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader } from "@/components/PageHeader";
import {
  benchmarks,
  pricing,
  pricingSources,
  PRICING_VERIFIED_AT,
  adoptionBySector,
  investmentByYear,
  tcoScenarios,
  roleSalaries,
  infraCosts,
  useCases,
  calculatorSources,
} from "@/data/benchmarks";
import { useDiscoveredBenchmarks } from "@/lib/discovered";
import {
  Calculator,
  Users,
  Cpu,
  Lightbulb,
  ExternalLink,
  Terminal,
  Sparkles,
  TrendingDown,
  TrendingUp,
  DollarSign,
  Trophy,
  Medal,
  Award,
  Info,
  RefreshCw,
} from "lucide-react";

export const Route = createFileRoute("/benchmarks")({
  head: () => ({
    meta: [
      { title: "Benchmarks e custos — Atlas da IA" },
      { name: "description", content: "Compare desempenho e custo dos principais modelos de IA. Calculadora de custos por token." }, { property: "og:title", content: "Benchmarks e custos — Atlas da IA" }, { property: "og:description", content: "Compare desempenho e custo dos principais modelos de IA. Calculadora de custos por token." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  const [model, setModel] = useState(pricing[0].model);
  const [inputK, setInputK] = useState(100);
  const [outputK, setOutputK] = useState(50);
  const [calls, setCalls] = useState(1000);
  const [devHours, setDevHours] = useState(80);
  const [hourRate, setHourRate] = useState(120);
  const [savedHoursMonth, setSavedHoursMonth] = useState(40);
  const [savedHourRate, setSavedHourRate] = useState(80);

  const selected = pricing.find((p) => p.model === model)!;
  const cost = useMemo(() => {
    const inCost = (inputK * calls) / 1000 * selected.inputPer1M;
    const outCost = (outputK * calls) / 1000 * selected.outputPer1M;
    return { inCost, outCost, total: inCost + outCost };
  }, [inputK, outputK, calls, selected]);

  const roi = useMemo(() => {
    const implementation = devHours * hourRate;
    const monthlySavings = savedHoursMonth * savedHourRate;
    const monthlyApi = cost.total;
    const netMonthly = monthlySavings - monthlyApi;
    const paybackMonths = netMonthly > 0 ? implementation / netMonthly : null;
    const annualNet = netMonthly * 12 - implementation;
    return { implementation, monthlySavings, monthlyApi, netMonthly, paybackMonths, annualNet };
  }, [devHours, hourRate, savedHoursMonth, savedHourRate, cost.total]);

  return (
    <div>
      <PageHeader
        eyebrow="Dados"
        title="Benchmarks e custos dos LLMs"
        description="Performance, preço por token, custo total (equipes + GPUs + APIs) e o que dá pra fazer com cada faixa de orçamento — incluindo OpenCode e Vibe Coding."
      />
      <div className="mx-auto max-w-6xl space-y-10 px-6 py-8">
        <aside role="note" className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm leading-relaxed">
          <strong>O que está conferido nesta página.</strong> Os preços por token da calculadora foram lidos nas páginas oficiais dos fornecedores em {PRICING_VERIFIED_AT.split("-").reverse().join("/")}. Já o ranking de desempenho é uma tabela de referência: valores aproximados, compilados de leaderboards públicos, ainda não conferidos linha a linha e sem os modelos mais recentes.
        </aside>
        {/* Benchmark leaderboard */}
        <section className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Referência histórica</div>
              <h2 className="font-display text-xl font-semibold">Desempenho dos modelos de 2024 e 2025</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Média de 4 benchmarks (MMLU geral · HumanEval código · GPQA ciências · MATH matemática), com valores aproximados. Estes modelos já foram sucedidos por versões mais novas; para o ranking atual, veja os leaderboards citados no fim da página.
              </p>
            </div>
            <BenchmarkFreshness />
          </div>
          <BenchmarkLeaderboard />
          <BenchmarkMethodology />
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="py-2">Modelo</th>
                  <th className="py-2">Empresa</th>
                  <th className="py-2">MMLU</th>
                  <th className="py-2">HumanEval</th>
                  <th className="py-2">GPQA</th>
                  <th className="py-2">MATH</th>
                  <th className="py-2">Contexto (K)</th>
                  <th className="py-2">Ano</th>
                </tr>
              </thead>
              <tbody>
                {benchmarks.map((b) => (
                  <tr key={b.model} className="border-b border-border/60">
                    <td className="py-2 font-medium">{b.model}</td>
                    <td className="py-2 text-muted-foreground">{b.company}</td>
                    <td className="py-2">{b.mmlu}%</td>
                    <td className="py-2">{b.humanEval}%</td>
                    <td className="py-2">{b.gpqa}%</td>
                    <td className="py-2">{b.math}%</td>
                    <td className="py-2">{b.context}K</td>
                    <td className="py-2">{b.releaseYear}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Cost calculator */}
        <section className="rounded-2xl border border-primary/30 bg-gradient-surface p-5">
          <div className="mb-4 flex items-center gap-2">
            <Calculator className="h-5 w-5 text-primary" />
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-primary">Calculadora</div>
              <h2 className="font-display text-xl font-semibold">Quanto custa rodar uma IA?</h2>
            </div>
          </div>
          <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
            <div className="space-y-4">
              <Field label="Modelo">
                <select
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
                >
                  {pricing.map((p) => (
                    <option key={p.model} value={p.model}>
                      {p.model} — {p.company} ({p.tier})
                    </option>
                  ))}
                </select>
              </Field>
              <Field label={`Tokens de entrada por chamada: ${inputK.toLocaleString("pt-BR")}K`}>
                <input type="range" min={1} max={1000} value={inputK} onChange={(e) => setInputK(Number(e.target.value))} className="w-full accent-primary" />
              </Field>
              <Field label={`Tokens de saída por chamada: ${outputK.toLocaleString("pt-BR")}K`}>
                <input type="range" min={1} max={1000} value={outputK} onChange={(e) => setOutputK(Number(e.target.value))} className="w-full accent-primary" />
              </Field>
              <Field label={`Chamadas por mês: ${calls.toLocaleString("pt-BR")}`}>
                <input type="range" min={100} max={1000000} step={100} value={calls} onChange={(e) => setCalls(Number(e.target.value))} className="w-full accent-primary" />
              </Field>
              <div className="text-xs text-muted-foreground">
                Preço atual: <strong>${selected.inputPer1M}</strong>/1M entrada · <strong>${selected.outputPer1M}</strong>/1M saída
                {selected.note && <span className="mt-1 block">{selected.note}</span>}
                <span className="mt-1 block">
                  Conferido em {PRICING_VERIFIED_AT.split("-").reverse().join("/")} na página oficial:{" "}
                  {pricingSources.filter((source) => source.company === selected.company).map((source) => (
                    <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">{source.company}</a>
                  ))}
                </span>
              </div>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Estimativa mensal</div>
              <div className="mt-2 font-display text-4xl font-semibold text-gradient">
                ${cost.total.toLocaleString("pt-BR", { maximumFractionDigits: 2 })}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                ≈ R$ {(cost.total * 5.2).toLocaleString("pt-BR", { maximumFractionDigits: 2 })}
              </div>
              <div className="mt-4 space-y-2 text-sm">
                <Line2 label="Entrada" value={cost.inCost} />
                <Line2 label="Saída" value={cost.outCost} />
                <div className="my-2 border-t border-border" />
                <Line2 label="Custo por chamada" value={cost.total / calls} fmt={4} />
              </div>
            </div>
          </div>

          {/* Fontes da calculadora */}
          <div className="mt-6 rounded-xl border border-border bg-background/60 p-4">
            {/* ROI Calculator */}
            <div className="mb-4 rounded-xl border border-emerald-500/40 bg-emerald-500/5 p-4">
              <div className="mb-3 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-emerald-500" />
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-emerald-600 dark:text-emerald-400">ROI · Calculadora Pro</div>
                  <h3 className="font-display text-sm font-semibold">Vale a pena implementar?</h3>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Field label={`Horas de dev: ${devHours}h`}>
                  <input aria-label="Horas de desenvolvimento" type="range" min={0} max={400} value={devHours} onChange={(e) => setDevHours(Number(e.target.value))} className="w-full accent-emerald-500" />
                </Field>
                <Field label={`Custo/hora dev: $${hourRate}`}>
                  <input aria-label="Custo por hora de dev" type="range" min={30} max={400} value={hourRate} onChange={(e) => setHourRate(Number(e.target.value))} className="w-full accent-emerald-500" />
                </Field>
                <Field label={`Horas economizadas/mês: ${savedHoursMonth}h`}>
                  <input aria-label="Horas economizadas por mês" type="range" min={0} max={500} value={savedHoursMonth} onChange={(e) => setSavedHoursMonth(Number(e.target.value))} className="w-full accent-emerald-500" />
                </Field>
                <Field label={`Valor da hora economizada: $${savedHourRate}`}>
                  <input aria-label="Valor da hora economizada" type="range" min={10} max={300} value={savedHourRate} onChange={(e) => setSavedHourRate(Number(e.target.value))} className="w-full accent-emerald-500" />
                </Field>
              </div>
              <div className="mt-4 grid gap-2 text-xs sm:grid-cols-4">
                <div className="rounded-lg border border-border bg-background/60 p-3">
                  <div className="text-[10px] uppercase text-muted-foreground">Implementação</div>
                  <div className="mt-1 font-display text-lg font-semibold">${roi.implementation.toLocaleString("en-US")}</div>
                </div>
                <div className="rounded-lg border border-border bg-background/60 p-3">
                  <div className="text-[10px] uppercase text-muted-foreground">Economia/mês</div>
                  <div className="mt-1 font-display text-lg font-semibold text-emerald-500">${roi.monthlySavings.toLocaleString("en-US")}</div>
                </div>
                <div className="rounded-lg border border-border bg-background/60 p-3">
                  <div className="text-[10px] uppercase text-muted-foreground">Payback</div>
                  <div className="mt-1 font-display text-lg font-semibold">
                    {roi.paybackMonths === null ? "—" : `${roi.paybackMonths.toFixed(1)} meses`}
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-background/60 p-3">
                  <div className="text-[10px] uppercase text-muted-foreground">Lucro líquido/ano</div>
                  <div className={`mt-1 font-display text-lg font-semibold ${roi.annualNet >= 0 ? "text-emerald-500" : "text-rose-500"}`}>
                    ${roi.annualNet.toLocaleString("en-US", { maximumFractionDigits: 0 })}
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              <ExternalLink className="h-3.5 w-3.5" />
              Fontes e referências (clique para verificar)
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {calculatorSources.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-2 rounded-lg border border-border/60 bg-card p-3 text-xs transition hover:border-primary/50 hover:bg-primary/5"
                >
                  <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary opacity-70 group-hover:opacity-100" />
                  <div>
                    <div className="font-semibold text-foreground group-hover:text-primary">{s.name}</div>
                    <div className="text-muted-foreground">{s.what}</div>
                  </div>
                </a>
              ))}
            </div>
            <p className="mt-3 text-[11px] italic text-muted-foreground">
              Preços e benchmarks variam. Sempre confirme nas páginas oficiais antes de fechar orçamento.
            </p>
          </div>
        </section>

        {/* TCO — Custo total por cenário */}
        <section className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-4 flex items-start gap-3">
            <DollarSign className="mt-1 h-5 w-5 text-primary" />
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Custo Total (TCO)</div>
              <h2 className="font-display text-xl font-semibold">Quanto custa montar um produto de IA por mês?</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Equipe + infraestrutura + APIs + ferramentas. Cenários sintetizados a partir de faixas de mercado (Glassdoor, Levels.fyi, AWS/GCP, OpenAI/Anthropic).
              </p>
            </div>
          </div>
          <div className="grid gap-3 lg:grid-cols-2">
            {tcoScenarios.map((s) => {
              const isLean = s.monthlyTotal < 25000;
              const isHeavy = s.monthlyTotal > 100000;
              return (
                <div
                  key={s.name}
                  className={`rounded-xl border p-4 ${
                    isLean
                      ? "border-primary/40 bg-primary/5"
                      : isHeavy
                      ? "border-orange-500/30 bg-orange-500/5"
                      : "border-border bg-background/60"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold">{s.name}</h3>
                    {isLean && <TrendingDown className="h-4 w-4 text-primary" />}
                    {isHeavy && <TrendingUp className="h-4 w-4 text-orange-400" />}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{s.description}</p>
                  <div className="mt-3 grid grid-cols-4 gap-2 text-[11px]">
                    <Stat label="Equipe" value={s.team} />
                    <Stat label="Infra" value={s.infra} />
                    <Stat label="APIs" value={s.apis} />
                    <Stat label="Tools" value={s.tooling} />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between border-t border-border/60 pt-3">
                    <div className="font-display text-2xl font-semibold text-gradient">
                      ${s.monthlyTotal.toLocaleString("en-US")}
                      <span className="text-xs text-muted-foreground">/mês</span>
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      ${s.yearlyTotal.toLocaleString("en-US")}/ano
                    </div>
                  </div>
                  {s.highlight && (
                    <div className="mt-2 inline-flex rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
                      {s.highlight}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Salários */}
        <section className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-4 flex items-start gap-3">
            <Users className="mt-1 h-5 w-5 text-primary" />
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Times</div>
              <h2 className="font-display text-xl font-semibold">Salários de papéis-chave em IA</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Brasil (R$ mil/mês) e EUA (US$ mil/ano em total compensation). Faixas referenciais.
              </p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="py-2">Papel</th>
                  <th className="py-2">Brasil (R$ mil/mês)</th>
                  <th className="py-2">EUA (US$ mil/ano)</th>
                  <th className="py-2">Spread</th>
                </tr>
              </thead>
              <tbody>
                {roleSalaries.map((r) => (
                  <tr key={r.role} className="border-b border-border/60">
                    <td className="py-2 font-medium">{r.role}</td>
                    <td className="py-2">R$ {r.brMin}–{r.brMax} mil</td>
                    <td className="py-2">US$ {r.usMin}–{r.usMax} mil</td>
                    <td className="py-2">
                      <div className="h-1.5 w-full rounded-full bg-border/50">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-primary to-purple-400"
                          style={{ width: `${Math.min(100, (r.brMax / 90) * 100)}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Infra GPU */}
        <section className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-4 flex items-start gap-3">
            <Cpu className="mt-1 h-5 w-5 text-primary" />
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Hardware</div>
              <h2 className="font-display text-xl font-semibold">Custo de GPU/TPU on-demand (USD/hora)</h2>
              <p className="mt-1 text-xs text-muted-foreground">Para quem pensa em treinar ou rodar modelos próprios em vez de usar API.</p>
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {infraCosts.map((i) => (
              <div key={i.hardware} className="rounded-xl border border-border bg-background/60 p-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold">{i.hardware}</div>
                  <div className="font-display text-lg font-semibold text-primary">${i.hourly}/h</div>
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">{i.provider}</div>
                <p className="mt-2 text-xs text-muted-foreground">{i.use}</p>
                <div className="mt-2 text-[11px] text-muted-foreground">
                  Mensal contínuo (24×30):{" "}
                  <span className="font-semibold text-foreground">${(i.hourly * 720).toLocaleString("en-US")}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Casos concretos por orçamento */}
        <section className="rounded-2xl border border-primary/30 bg-gradient-surface p-5">
          <div className="mb-4 flex items-start gap-3">
            <Lightbulb className="mt-1 h-5 w-5 text-primary" />
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-primary">Casos concretos</div>
              <h2 className="font-display text-xl font-semibold">O que dá pra fazer em cada faixa de orçamento?</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Do chatbot de FAQ ao modelo próprio — cinco cenários reais incluindo OpenCode e Vibe Coding, com stack sugerida e ROI esperado.
              </p>
            </div>
          </div>
          <div className="space-y-3">
            {useCases.map((u, idx) => (
              <div key={u.title} className="rounded-xl border border-border bg-card p-4">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {u.budget}
                  </div>
                  <h3 className="font-display text-base font-semibold">{u.title}</h3>
                  <div className="ml-auto text-[10px] uppercase tracking-wider text-muted-foreground">
                    Caso {idx + 1}/{useCases.length}
                  </div>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{u.what}</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  <div className="rounded-lg border border-border/60 bg-background/60 p-2 text-xs">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      <Terminal className="h-3 w-3" /> Stack sugerida
                    </div>
                    <div className="mt-1 text-foreground">{u.stack}</div>
                  </div>
                  <div className="rounded-lg border border-primary/30 bg-primary/5 p-2 text-xs">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
                      <Sparkles className="h-3 w-3" /> Resultado esperado
                    </div>
                    <div className="mt-1 text-foreground">{u.outcome}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Adoption + Investment */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Mercado</div>
            <h3 className="font-display text-lg font-semibold">Adoção de IA por setor (%)</h3>
            <div className="mt-4 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={adoptionBySector} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.4} />
                  <XAxis type="number" tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} />
                  <YAxis dataKey="sector" type="category" tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} width={80} />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                  <Bar dataKey="adoption" radius={[0, 4, 4, 0]}>
                    {adoptionBySector.map((_, i) => (
                      <Cell key={i} fill={`hsl(${230 + i * 12} 70% 60%)`} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Investimento</div>
            <h3 className="font-display text-lg font-semibold">Investimento global em IA (US$ bi)</h3>
            <div className="mt-4 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={investmentByYear}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.4} />
                  <XAxis dataKey="year" tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} />
                  <YAxis tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                  <Line type="monotone" dataKey="billions" stroke="var(--primary)" strokeWidth={3} dot={{ fill: "var(--primary)", r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</label>
      {children}
    </div>
  );
}

function Line2({ label, value, fmt = 2 }: { label: string; value: number; fmt?: number }) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">${value.toLocaleString("pt-BR", { maximumFractionDigits: fmt })}</span>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-md bg-background/60 p-2 text-center">
      <div className="text-[9px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-0.5 font-mono text-[11px] font-semibold">${(value / 1000).toFixed(1)}k</div>
    </div>
  );
}

const benchMeta = [
  { key: "mmlu", label: "Conhecimento geral", short: "MMLU", color: "var(--primary)" },
  { key: "humanEval", label: "Programação", short: "HumanEval", color: "#a78bfa" },
  { key: "gpqa", label: "Raciocínio científico", short: "GPQA", color: "#34d399" },
  { key: "math", label: "Matemática", short: "MATH", color: "#fb923c" },
] as const;

function BenchmarkLeaderboard() {
  const { data: discovered } = useDiscoveredBenchmarks();
  const ranked = useMemo(() => {
    const byModel = new Map<string, (typeof benchmarks)[number] & { source?: string }>();
    for (const b of benchmarks) byModel.set(b.model, { ...b });
    for (const d of discovered ?? []) byModel.set(d.model, { ...d, source: "live" });
    return Array.from(byModel.values())
      .map((b) => ({
        ...b,
        avg: Math.round((b.mmlu + b.humanEval + b.gpqa + b.math) / 4),
      }))
      .sort((a, b) => b.avg - a.avg);
  }, [discovered]);
  const top = ranked[0].avg;

  return (
    <div className="space-y-2">
      {ranked.map((m, i) => {
        const medal =
          i === 0 ? { icon: Trophy, tint: "text-amber-500", bg: "bg-amber-500/10 border-amber-500/30" }
          : i === 1 ? { icon: Medal, tint: "text-slate-400", bg: "bg-slate-400/10 border-slate-400/30" }
          : i === 2 ? { icon: Award, tint: "text-orange-500", bg: "bg-orange-500/10 border-orange-500/30" }
          : null;
        return (
          <div
            key={m.model}
            className={`rounded-xl border p-3 transition hover:border-primary/40 ${i === 0 ? "border-amber-500/40 bg-amber-500/5" : "border-border bg-background/40"}`}
          >
            <div className="flex items-center gap-3">
              <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border text-sm font-semibold ${medal ? medal.bg : "border-border bg-card text-muted-foreground"}`}>
                {medal ? <medal.icon className={`h-4 w-4 ${medal.tint}`} /> : `#${i + 1}`}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-display text-sm font-semibold">{m.model}</span>
                  <span className="text-[11px] text-muted-foreground">{m.company} · {m.releaseYear}</span>
                  {m.source === "live" && (
                    <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      ao vivo
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right">
                <div className="font-display text-xl font-semibold text-gradient">{m.avg}%</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">média</div>
              </div>
            </div>
            <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
              {benchMeta.map((bm) => {
                const value = m[bm.key] as number;
                const pct = (value / 100) * 100;
                const rel = (value / top) * 100;
                return (
                  <div key={bm.key} className="flex items-center gap-2 text-[11px]">
                    <div className="w-32 shrink-0 text-muted-foreground">
                      <span className="font-medium text-foreground">{bm.label}</span>
                      <span className="ml-1 text-[10px] opacity-60">({bm.short})</span>
                    </div>
                    <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-muted/60">
                      <div
                        className="absolute inset-y-0 left-0 rounded-full transition-all"
                        style={{ width: `${pct}%`, background: bm.color, opacity: 0.4 + 0.6 * (rel / 100) }}
                      />
                    </div>
                    <div className="w-9 text-right font-mono font-semibold tabular-nums">{value}%</div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 text-[10px] text-muted-foreground">
        <span className="font-semibold uppercase tracking-wider">Legenda:</span>
        {benchMeta.map((bm) => (
          <span key={bm.key} className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: bm.color }} />
            <span className="font-medium text-foreground">{bm.short}</span>
            <span>— {bm.label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function BenchmarkFreshness() {
  const { data, isLoading } = useDiscoveredBenchmarks();
  const latest = data?.[0]?.updatedAt;
  const when = latest
    ? new Date(latest).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })
    : null;
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/5 px-3 py-1.5 text-[11px] text-emerald-700 dark:text-emerald-400">
      <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
      <span className="font-semibold uppercase tracking-wider">Atualização diária</span>
      {when && <span className="text-emerald-700/80 dark:text-emerald-400/80">· última: {when}</span>}
    </div>
  );
}

function BenchmarkMethodology() {
  const items = [
    {
      short: "MMLU",
      name: "Massive Multitask Language Understanding",
      what: "57 matérias acadêmicas (medicina, direito, matemática, história…) em múltipla escolha 5-opções.",
      how: "% de acertos no zero-shot ou few-shot. Aleatório acerta ~25%. Humano especialista ~90%.",
      source: "Hendrycks et al., 2021 · publicado em arXiv:2009.03300",
    },
    {
      short: "HumanEval",
      name: "Code Generation Benchmark",
      what: "164 problemas de programação em Python. O modelo gera código e os testes unitários decidem.",
      how: "pass@1: % das tarefas resolvidas em uma única tentativa. Sem half-credit.",
      source: "OpenAI Codex paper · arXiv:2107.03374",
    },
    {
      short: "GPQA Diamond",
      name: "Graduate-Level Google-Proof Q&A",
      what: "448 questões de pós-graduação em física, química e biologia, escritas por PhDs.",
      how: "% de acertos. Especialistas do domínio fazem ~65%. Não-especialistas com Google ~34%.",
      source: "Rein et al., 2023 · arXiv:2311.12022",
    },
    {
      short: "MATH",
      name: "Mathematics Competition Problems",
      what: "12.500 problemas das olimpíadas matemáticas (AMC, AIME). Requer raciocínio passo a passo.",
      how: "% de respostas finais corretas. Estudante mediano de competição ~40%; medalhistas ~90%.",
      source: "Hendrycks et al., 2021 · arXiv:2103.03874",
    },
  ];
  return (
    <details className="mt-6 group rounded-xl border border-border bg-background/40">
      <summary className="flex cursor-pointer items-center justify-between gap-2 rounded-xl px-4 py-3 text-sm font-semibold hover:bg-muted/40">
        <span className="flex items-center gap-2">
          <Info className="h-4 w-4 text-primary" />
          Como cada pontuação é calculada (metodologia)
        </span>
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground group-open:hidden">expandir</span>
        <span className="hidden text-[10px] uppercase tracking-wider text-muted-foreground group-open:inline">recolher</span>
      </summary>
      <div className="space-y-3 border-t border-border px-4 py-4 text-xs">
        <p className="text-muted-foreground leading-relaxed">
          Cada benchmark é um teste padronizado, público e auditável. O número que você vê é a porcentagem de acertos do modelo
          no conjunto oficial — quanto mais alto, melhor. As pontuações são compiladas a partir de divulgações oficiais das empresas
          e leaderboards independentes (Artificial Analysis, LMSYS, Papers With Code) e atualizadas automaticamente uma vez por dia.
        </p>
        <div className="grid gap-2 md:grid-cols-2">
          {items.map((it) => (
            <div key={it.short} className="rounded-lg border border-border/60 bg-card p-3">
              <div className="flex items-baseline gap-2">
                <span className="rounded-md bg-primary/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-primary">{it.short}</span>
                <span className="font-display text-sm font-semibold">{it.name}</span>
              </div>
              <div className="mt-2 space-y-1.5 text-[11px] text-muted-foreground">
                <p><strong className="text-foreground">O que mede:</strong> {it.what}</p>
                <p><strong className="text-foreground">Como pontua:</strong> {it.how}</p>
                <p className="italic opacity-80">Fonte: {it.source}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3 text-[11px] text-muted-foreground">
          <strong className="text-foreground">Importante:</strong> benchmarks são úteis para ranqueamento bruto, mas <em>não</em>
          medem todas as dimensões que importam num produto real (latência, custo por token, capacidade de seguir instruções,
          segurança, suporte a português, multimodalidade). Use o ranking como ponto de partida, não como veredito final.
        </div>
      </div>
    </details>
  );
}