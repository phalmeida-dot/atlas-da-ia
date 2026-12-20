import { Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { TrendingUp } from "lucide-react";
import {
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip,
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  BarChart, Bar, LineChart, Line,
} from "recharts";
import { catalog } from "@/data/catalog";
import { timeline } from "@/data/timeline";
import { benchmarks, investmentByYear, adoptionBySector } from "@/data/benchmarks";
import { T } from "@/lib/i18n/context";

/** Painel "A IA em números" da home. Carregado sob demanda por LazyHomeCharts. */
export default function HomeCharts() {
  const categoryCounts = Array.from(
    catalog.reduce((acc, c) => {
      acc.set(c.category, (acc.get(c.category) ?? 0) + 1);
      return acc;
    }, new Map<string, number>())
  )
    .sort((a, b) => b[1] - a[1]);

  const categoryData = categoryCounts.map(([name, value]) => ({ name, value }));
  const pieColors = [
    "var(--primary)",
    "oklch(0.72 0.18 200)",
    "oklch(0.74 0.18 145)",
    "oklch(0.78 0.18 80)",
    "oklch(0.7 0.2 30)",
    "oklch(0.7 0.2 320)",
    "oklch(0.72 0.16 260)",
    "oklch(0.78 0.14 110)",
    "oklch(0.68 0.18 15)",
    "oklch(0.72 0.15 230)",
  ];

  const eventsByDecade = useMemo(() => {
    const m = new Map<string, number>();
    for (const e of timeline) m.set(e.decade, (m.get(e.decade) ?? 0) + 1);
    return Array.from(m.entries())
      .sort((a, b) => Number(a[0]) - Number(b[0]))
      .map(([decade, n]) => ({ decade: `${decade}s`, eventos: n }));
  }, []);

  const topBench = useMemo(
    () =>
      [...benchmarks]
        .sort((a, b) => b.mmlu - a.mmlu)
        .slice(0, 6)
        .map((b) => ({ name: b.model, MMLU: b.mmlu, HumanEval: b.humanEval, GPQA: b.gpqa })),
    []
  );

  return (
    <>
      {/* Interactive dashboard */}
      <section className="mx-auto max-w-6xl px-6 pb-4">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Panorama interativo</div>
            <h2 className="font-display text-2xl font-semibold md:text-3xl">A IA em números</h2>
          </div>
          <Link to="/benchmarks" className="text-sm font-medium text-primary hover:underline">Ver benchmarks →</Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {/* Pie: catálogo por categoria */}
          <div className="rounded-2xl border border-border bg-card p-5 lg:col-span-1">
            <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Distribuição do catálogo curado</div>
            <h3 className="mt-1 font-display text-lg font-semibold">IAs por categoria</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              <T>{`Fichas revisadas (${catalog.length}), sem as descobertas da varredura. Legenda: as 6 maiores de ${categoryData.length} categorias.`}</T>
            </p>
            <div className="mt-3 h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} dataKey="value" nameKey="name" innerRadius={48} outerRadius={88} paddingAngle={2} stroke="var(--background)">
                    {categoryData.map((c, i) => (
                      <Cell key={i} fill={pieColors[i % pieColors.length]} aria-label={`${c.name}: ${c.value}`} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5 text-[10px]">
              {categoryData.slice(0, 6).map((c, i) => (
                <span key={c.name} className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2 py-0.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: pieColors[i % pieColors.length] }} />
                  {c.name} · {c.value}
                </span>
              ))}
            </div>
          </div>

          {/* Area: investimento global */}
          <div className="rounded-2xl border border-border bg-card p-5 lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Investimento global em IA</div>
                <h3 className="mt-1 font-display text-lg font-semibold">Bilhões de USD por ano</h3>
              </div>
              <div className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                <TrendingUp className="h-3 w-3" /> 8,4× desde 2018
              </div>
            </div>
            <div className="mt-3 h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={investmentByYear} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="invGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.6} />
                      <stop offset="100%" stopColor="var(--primary)" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="year" tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 }}
                    formatter={(v: number) => [`US$ ${v} bi`, "Investimento"]}
                  />
                  <Area type="monotone" dataKey="billions" stroke="var(--primary)" strokeWidth={2} fill="url(#invGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {/* Bar: top benchmarks */}
          <div className="rounded-2xl border border-border bg-card p-5 lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Referência histórica</div>
                <h3 className="mt-1 font-display text-lg font-semibold">Modelos de 2024 e 2025 por benchmark</h3>
              </div>
              <Link to="/benchmarks" className="text-xs text-primary hover:underline">Detalhes →</Link>
            </div>
            <div className="mt-3 h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topBench} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} axisLine={false} tickLine={false} interval={0} angle={-15} textAnchor="end" height={50} />
                  <YAxis domain={[0, 100]} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 }} />
                  <Bar dataKey="MMLU" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="HumanEval" fill="oklch(0.72 0.18 200)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="GPQA" fill="oklch(0.74 0.18 145)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Line: eventos por década */}
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Linha do tempo</div>
            <h3 className="mt-1 font-display text-lg font-semibold">Marcos por década</h3>
            <div className="mt-3 h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={eventsByDecade} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="decade" tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 }} />
                  <Line type="monotone" dataKey="eventos" stroke="var(--primary)" strokeWidth={2.5} dot={{ r: 3, fill: "var(--primary)" }} activeDot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Adoção por setor */}
        <div className="mt-4 rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Adoção corporativa</div>
              <h3 className="mt-1 font-display text-lg font-semibold">IA por setor (%)</h3>
            </div>
            <Link to="/uso" className="text-xs text-primary hover:underline">Casos de uso →</Link>
          </div>
          <div className="mt-3 h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={adoptionBySector} layout="vertical" margin={{ top: 5, right: 16, left: 16, bottom: 0 }}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis dataKey="sector" type="category" tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} width={80} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 }} formatter={(v: number) => [`${v}%`, "Adoção"]} />
                <Bar dataKey="adoption" fill="var(--primary)" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

    </>
  );
}
