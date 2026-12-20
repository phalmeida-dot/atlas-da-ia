import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { certifications, type CostType, type Level } from "@/data/certifications";
import { useMemo, useState } from "react";
import { ExternalLink, Award, Clock, Globe, BadgeCheck, Star, Filter } from "lucide-react";

export const Route = createFileRoute("/certificacoes")({
  head: () => ({
    meta: [
      { title: "Certificações de IA — Atlas da IA" },
      { name: "description", content: "Catálogo curado de certificações em IA: gratuitas e pagas, de Microsoft, Google, Harvard, MIT, FGV e mais." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
      { property: "og:title", content: "Certificações de IA — Atlas da IA" },
      { property: "og:description", content: "Os melhores cursos e certificados de IA do mundo, organizados por nível, custo e provedor." },
    ],
  }),
  component: Page,
});

const costLabels: Record<CostType, string> = {
  gratuito: "Gratuito",
  "gratuito-com-certificado-pago": "Grátis (certif. pago)",
  pago: "Pago",
  freemium: "Freemium",
};

const costStyles: Record<CostType, string> = {
  gratuito: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  "gratuito-com-certificado-pago": "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
  pago: "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30",
  freemium: "bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30",
};

function Page() {
  const [cost, setCost] = useState<CostType | "todos">("todos");
  const [level, setLevel] = useState<Level | "todos">("todos");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return certifications.filter((c) => {
      if (cost !== "todos" && c.cost !== cost) return false;
      if (level !== "todos" && c.level !== level && c.level !== "todos") return false;
      if (query) {
        const q = query.toLowerCase();
        const hay = `${c.title} ${c.provider} ${c.tags.join(" ")} ${c.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [cost, level, query]);

  const stats = useMemo(
    () => ({
      total: certifications.length,
      free: certifications.filter((c) => c.cost === "gratuito").length,
      paid: certifications.filter((c) => c.cost === "pago").length,
      hybrid: certifications.filter((c) => c.cost === "gratuito-com-certificado-pago").length,
    }),
    [],
  );

  return (
    <div>
      <PageHeader
        eyebrow="Carreira"
        title="Certificações de IA"
        description="Catálogo curado de cursos e certificados em IA — de gratuitos com badge oficial a provas pagas reconhecidas pelo mercado."
      />

      <div className="mx-auto max-w-6xl space-y-6 px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { label: "Certificações", value: stats.total },
            { label: "100% gratuitas", value: stats.free },
            { label: "Grátis + certif. pago", value: stats.hybrid },
            { label: "Provas pagas", value: stats.paid },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card p-4">
              <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{s.label}</div>
              <div className="mt-1 font-display text-2xl font-semibold">{s.value}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Filter className="h-3.5 w-3.5" /> Filtros
          </div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por título, provedor ou tag…"
            className="flex-1 min-w-[200px] rounded-md border border-border bg-background px-3 py-1.5 text-sm outline-none focus:border-primary"
          />
          <select
            value={cost}
            onChange={(e) => setCost(e.target.value as CostType | "todos")}
            className="rounded-md border border-border bg-background px-3 py-1.5 text-sm"
          >
            <option value="todos">Todos os custos</option>
            <option value="gratuito">Gratuito</option>
            <option value="gratuito-com-certificado-pago">Grátis com certif. pago</option>
            <option value="pago">Pago</option>
          </select>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as Level | "todos")}
            className="rounded-md border border-border bg-background px-3 py-1.5 text-sm"
          >
            <option value="todos">Todos os níveis</option>
            <option value="iniciante">Iniciante</option>
            <option value="intermediário">Intermediário</option>
            <option value="avançado">Avançado</option>
          </select>
        </div>

        {/* Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((c) => (
            <article
              key={c.id}
              className={`relative flex flex-col rounded-2xl border bg-card p-5 transition hover:border-primary/50 ${c.highlight ? "border-primary/40 shadow-glow" : "border-border"}`}
            >
              {c.highlight && (
                <div className="absolute -top-2 right-4 inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
                  <Star className="h-3 w-3" /> Destaque
                </div>
              )}
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{c.provider}</div>
                  <h3 className="mt-1 font-display text-lg font-semibold leading-tight">{c.title}</h3>
                </div>
                <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${costStyles[c.cost]}`}>
                  {costLabels[c.cost]}
                </span>
              </div>

              <p className="mt-3 text-sm text-muted-foreground">{c.description}</p>

              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-1.5 text-muted-foreground"><Clock className="h-3.5 w-3.5" /> {c.duration}</div>
                <div className="flex items-center gap-1.5 text-muted-foreground"><Award className="h-3.5 w-3.5" /> {c.level}</div>
                <div className="flex items-center gap-1.5 text-muted-foreground"><Globe className="h-3.5 w-3.5" /> {c.language.join(", ")}</div>
                <div className="flex items-center gap-1.5 text-muted-foreground"><BadgeCheck className="h-3.5 w-3.5" /> {c.format}</div>
              </div>

              {c.price && (
                <div className="mt-2 text-xs"><span className="text-muted-foreground">Preço:</span> <span className="font-medium">{c.price}</span></div>
              )}

              <div className="mt-2 text-xs">
                <span className="text-muted-foreground">Certificado:</span> <span className="font-medium">{c.certificate}</span>
              </div>

              <ul className="mt-3 space-y-1 text-xs">
                {c.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-1.5"><span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-primary" /> {h}</li>
                ))}
              </ul>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {c.tags.map((t) => (
                  <span key={t} className="rounded-md border border-border bg-muted/40 px-2 py-0.5 text-[10px] text-muted-foreground">{t}</span>
                ))}
              </div>

              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
              >
                Acessar curso <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="rounded-xl border border-dashed border-border bg-card p-8 text-center text-sm text-muted-foreground">
            Nenhuma certificação encontrada com esses filtros.
          </div>
        )}

        <div className="rounded-2xl border border-border bg-muted/40 p-5 text-xs text-muted-foreground">
          <strong className="text-foreground">Como escolher?</strong> Comece pelos gratuitos (Elements of AI, Microsoft + LinkedIn) para entender o panorama. Em seguida, mire em uma certificação reconhecida do mercado (Google, AWS, Azure) alinhada à sua área. Para perfil técnico, complete com CS50 AI, fast.ai ou Hugging Face.
        </div>
      </div>
    </div>
  );
}