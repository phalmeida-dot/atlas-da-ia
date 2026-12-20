import { useMemo } from "react";
import { Bar, BarChart, CartesianGrid, Cell, LabelList, PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { T, useT } from "@/lib/i18n/context";
import { documentedFeatures, comparisonFeatures, getComparisonCoverage, type ComparisonFocus } from "@/data/comparison-metrics";
import { competitors } from "@/data/competitors";

const seriesColors = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)", "var(--foreground)"];
const chartConfig: ChartConfig = Object.fromEntries(competitors.map((c, i) => [c.id, { label: c.name, color: seriesColors[i] }]));
chartConfig.count = { label: <T>Recursos documentados</T>, color: "var(--chart-1)" };
const shortLabels = ["Catálogo", "Busca", "Cursos", "Exercícios", "Notícias", "Guias", "Prompts"];

export function CoverageChart({ focus, selected }: { focus: ComparisonFocus; selected: string[] }) {
  const data = useMemo(() => getComparisonCoverage(focus).filter(c => selected.includes(c.id)).map(c => ({ ...c, name: c.id === "theresanai" ? "TAAFT" : c.id === "huggingface" ? "Hugging Face" : c.name })), [focus, selected]);
  const chartLabel = useT("Comparação de recursos documentados por plataforma");
  return <section className="min-w-0 space-y-3 rounded-lg bg-background/85 p-4" aria-label={chartLabel}>
    <h2 className="font-display text-xl font-semibold"><T>O que cada plataforma reúne</T></h2>
    <p className="text-sm text-muted-foreground"><T>Recursos documentados no recorte, não uma nota de qualidade.</T></p>
    <ChartContainer config={chartConfig} className="h-[360px] w-full aspect-auto" aria-label={chartLabel}>
      <BarChart accessibilityLayer data={data} layout="vertical" margin={{ left: 0, right: 28, top: 12, bottom: 0 }}>
        <CartesianGrid horizontal={false} stroke="var(--border)" />
        <XAxis type="number" domain={[0, data[0]?.total ?? 8]} allowDecimals={false} tickLine={false} axisLine={false} />
        <YAxis type="category" dataKey="name" width={100} tickLine={false} axisLine={false} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent labelFormatter={(_, payload) => payload[0]?.payload?.name} />} />
        <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={28} isAnimationActive={false}>
          {data.map(c => <Cell key={c.id} fill={`var(--color-${c.id})`} />)}
          <LabelList dataKey="count" position="right" fill="var(--foreground)" />
        </Bar>
      </BarChart>
    </ChartContainer>
    <p className="sr-only"><T>Contagem atual:</T> {data.map(c => `${c.name}: ${c.count}/${c.total}`).join(" · ")}</p>
  </section>;
}

export function ProfileChart({ selected }: { selected: string[] }) {
  const catalog = useT(shortLabels[0]);
  const search = useT(shortLabels[1]);
  const courses = useT(shortLabels[2]);
  const exercises = useT(shortLabels[3]);
  const news = useT(shortLabels[4]);
  const guides = useT(shortLabels[5]);
  const prompts = useT(shortLabels[6]);
  const labels = [catalog, search, courses, exercises, news, guides, prompts];
  const chartLabel = useT("Comparação por recurso das plataformas selecionadas");
  const confirmed = useT("Documentado");
  const unconfirmed = useT("Não confirmado");
  const data = comparisonFeatures.map((feature, index) => ({ name: labels[index], ...Object.fromEntries(selected.map(id => [id, documentedFeatures[id]?.includes(feature.id) ? 1 : 0])) }));
  return <section className="min-w-0 space-y-3 rounded-lg bg-background/85 p-4" aria-label={chartLabel}>
    <h2 className="font-display text-xl font-semibold"><T>Perfil de recursos</T></h2>
    <p className="text-sm text-muted-foreground"><T>Recursos documentados de cada plataforma.</T></p>
    <ChartContainer config={chartConfig} className="h-[360px] w-full aspect-auto" aria-label={chartLabel}>
      <RadarChart accessibilityLayer data={data} outerRadius="62%">
        <PolarGrid stroke="var(--border)" gridType="polygon" />
        <PolarAngleAxis dataKey="name" tick={{ fill: "var(--foreground)", fontSize: 11 }} />
        <PolarRadiusAxis domain={[0, 1]} tick={false} axisLine={false} />
        {competitors.filter(c => selected.includes(c.id)).map(c => <Radar key={c.id} name={c.name} dataKey={c.id} stroke={`var(--color-${c.id})`} fill={`var(--color-${c.id})`} fillOpacity={0.22} strokeWidth={2.5} dot={{ r: 4, fill: `var(--color-${c.id})`, strokeWidth: 1 }} isAnimationActive={false} />)}
        <ChartTooltip content={<ChartTooltipContent formatter={(value, name) => <div className="flex w-full flex-wrap justify-between gap-x-3 gap-y-1"><span data-no-translate>{chartConfig[String(name)]?.label ?? String(name)}</span><span>{Number(value) === 1 ? confirmed : unconfirmed}</span></div>} />} />
      </RadarChart>
    </ChartContainer>
    <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs">{competitors.filter(c => selected.includes(c.id)).map(c => <span key={c.id} className="flex items-center gap-2"><svg width="10" height="10" aria-hidden="true"><circle cx="5" cy="5" r="5" fill={seriesColors[competitors.findIndex(platform => platform.id === c.id)]} /></svg><span data-no-translate>{c.name}</span></span>)}</div>
    <p className="sr-only">{comparisonFeatures.map((f, index) => `${labels[index]}: ${selected.map(id => `${competitors.find(c => c.id === id)?.name}: ${documentedFeatures[id]?.includes(f.id) ? confirmed : unconfirmed}`).join("; ")}`).join(" · ")}</p>
  </section>;
}
