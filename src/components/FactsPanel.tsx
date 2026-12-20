import { CalendarCheck, CircleHelp, ExternalLink, TriangleAlert } from "lucide-react";
import { FACTS_SCOPE_TEXT, type AIFacts, type FactsScope } from "@/data/facts";
import { factsState, formatFactDate } from "@/lib/facts";
import { T } from "@/lib/i18n/context";

const UNKNOWN = "Não conferido";

/** Dados práticos da ficha: só o que foi lido na fonte oficial, com data e link. */
export function FactsPanel({
  facts,
  scope = null,
}: {
  facts: AIFacts | undefined;
  scope?: FactsScope | null;
}) {
  const state = factsState(facts);

  if (!facts && scope) {
    return (
      <section
        aria-labelledby="dados-praticos"
        className="mt-6 rounded-xl border border-border bg-muted/30 p-4"
      >
        <h2 id="dados-praticos" className="flex items-center gap-2 text-sm font-semibold">
          <CircleHelp className="h-4 w-4 text-muted-foreground" aria-hidden="true" />{" "}
          <T>Dados práticos</T>
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">
          <T>{FACTS_SCOPE_TEXT[scope]}</T>
        </p>
      </section>
    );
  }

  if (!facts) {
    return (
      <section
        aria-labelledby="dados-praticos"
        className="mt-6 rounded-xl border border-dashed border-border p-4"
      >
        <h2 id="dados-praticos" className="flex items-center gap-2 text-sm font-semibold">
          <CircleHelp className="h-4 w-4 text-muted-foreground" aria-hidden="true" />{" "}
          <T>Dados práticos</T>
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">
          <T>
            Preço, plano gratuito, idioma e idade mínima desta ferramenta ainda não foram conferidos
            na fonte oficial. Confira no site oficial antes de decidir.
          </T>
        </p>
      </section>
    );
  }

  const stale = state === "vencido";
  return (
    <section
      aria-labelledby="dados-praticos"
      className={`mt-6 rounded-xl border p-4 ${stale ? "border-amber-500/40 bg-amber-500/5" : "border-emerald-500/30 bg-emerald-500/5"}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="dados-praticos" className="text-sm font-semibold">
          <T>Dados práticos</T>
        </h2>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] ${stale ? "border-amber-500/40 text-amber-700 dark:text-amber-400" : "border-emerald-500/40 text-emerald-700 dark:text-emerald-400"}`}
        >
          {stale ? (
            <TriangleAlert className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <T>{stale ? "Conferido há mais de 6 meses, em" : "Conferido na fonte oficial em"}</T>{" "}
          {formatFactDate(facts.verifiedAt)}
        </span>
      </div>

      <dl className="mt-3 grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
        <Fact label="Plano pago de entrada" value={facts.price} note={facts.priceNote} />
        <Fact
          label="Plano gratuito"
          value={facts.freePlan === undefined ? undefined : facts.freePlan ? "Sim" : "Não"}
        />
        <Fact
          label="Site e planos em português"
          value={facts.portuguese === undefined ? undefined : facts.portuguese ? "Sim" : "Não"}
        />
        <Fact
          label="Idade mínima"
          value={facts.minAge === undefined ? undefined : `${facts.minAge} anos`}
          note={facts.minAgeNote}
        />
      </dl>

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
        <span>
          <T>Fontes:</T>
        </span>
        {facts.sources.map((source) => (
          <a
            key={source.url}
            href={source.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-foreground underline underline-offset-2"
          >
            <T>{source.label}</T> <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        ))}
      </div>
      <p className="mt-2 text-[11px] text-muted-foreground">
        <T>
          Preços e regras mudam sem aviso. Valores na moeda publicada pelo fornecedor, sem conversão
          nem impostos.
        </T>
      </p>
    </section>
  );
}

function Fact({ label, value, note }: { label: string; value: string | undefined; note?: string }) {
  return (
    <div>
      <dt className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
        <T>{label}</T>
      </dt>
      <dd className={`mt-1 ${value ? "font-medium" : "text-muted-foreground"}`}>
        {value ? <T>{value}</T> : <T>{UNKNOWN}</T>}
        {note && (
          <span className="mt-0.5 block font-normal text-muted-foreground">
            <T>{note}</T>
          </span>
        )}
      </dd>
    </div>
  );
}
