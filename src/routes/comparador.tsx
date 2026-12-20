import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { useCatalogItems } from "@/lib/use-catalog-items";
import { useAppStore } from "@/lib/app-store";
import { Check, Minus, X, Download } from "lucide-react";
import { T } from "@/lib/i18n/context";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export const Route = createFileRoute("/comparador")({
  head: () => ({ meta: [{ title: "Comparador de IAs — Atlas da IA" }, { name: "description", content: "Compare funcionalidades, limitações e fontes de IAs e exporte em CSV ou PDF." }, { property: "og:title", content: "Comparador de IAs — Atlas da IA" }, { property: "og:description", content: "Compare ferramentas com atributos qualitativos e fontes." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

/** Neutraliza fórmulas perigosas na exportação CSV (Excel/Sheets). */
function csvSafe(value: string): string {
  const v = value.replace(/"/g, '""');
  const dangerous = /^[=+\-@\t\r]/;
  return `"${dangerous.test(v) ? `'${v}` : v}"`;
}

function Page() {
  const [exporting, setExporting] = useState(false);
  const { compare, toggleCompare, clearCompare } = useAppStore();
  const { items: allItems } = useCatalogItems();
  const items = allItems.filter((c) => compare.includes(c.id));
  const exportPdf = async () => {
    setExporting(true);
    try {
      const { downloadComparisonPdf } = await import("@/lib/comparison-pdf");
      await downloadComparisonPdf(items);
    } catch {
      toast.error("Não foi possível exportar o PDF. Tente novamente.");
    } finally { setExporting(false); }
  };

  // Matriz qualitativa: apenas fatos presentes nos dados (Sim/Não/Não informado).
  // Nenhuma nota numérica arbitrária — números só com fonte, data e metodologia.
  const dims: { label: string; test: (c: (typeof items)[number]) => boolean | null }[] = [
    { label: "Texto", test: (c) => c.focus.includes("texto") },
    { label: "Código", test: (c) => c.focus.includes("código") },
    { label: "Imagem", test: (c) => c.focus.includes("imagem") },
    { label: "Vídeo", test: (c) => c.focus.includes("vídeo") },
    { label: "Áudio", test: (c) => c.focus.includes("áudio") },
    { label: "Busca/Pesquisa", test: (c) => c.focus.includes("busca") || c.focus.includes("pesquisa") },
    { label: "Automação", test: (c) => c.focus.includes("automação") },
    { label: "Multimodal", test: (c) => c.multimodal },
    { label: "Open-source", test: (c) => c.openSource },
    { label: "API", test: (c) => c.access.includes("api") },
    { label: "App móvel", test: (c) => c.access.includes("app") },
    { label: "Enterprise", test: (c) => c.access.includes("enterprise") },
  ];

  const exportCsv = () => {
    const header = ["Atributo", ...items.map((c) => c.name)];
    const lines: string[] = [header.map(csvSafe).join(",")];
    const addRow = (label: string, values: string[]) =>
      lines.push([label, ...values].map(csvSafe).join(","));
    addRow("Empresa", items.map((c) => c.company));
    addRow("Categoria", items.map((c) => c.category));
    addRow("Especialidade", items.map((c) => c.specialty));
    addRow("Acesso", items.map((c) => c.access.join(" | ")));
    for (const d of dims) {
      addRow(d.label, items.map((c) => {
        const v = d.test(c);
        return v === null ? "Não informado" : v ? "Sim" : "Não";
      }));
    }
    addRow("Site oficial", items.map((c) => c.officialUrl));
    addRow("Fonte", items.map(() => "Atlas da IA — atlasdaia.com"));
    addRow("Data da exportação", items.map(() => new Date().toISOString().slice(0, 10)));
    const blob = new Blob(["﻿" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `comparacao-ias-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV exportado com fontes e data.");
  };

  const rows: [string, (c: (typeof items)[number]) => React.ReactNode][] = [
    ["Empresa", (c) => c.company],
    ["Categoria", (c) => c.category],
    ["Especialidade", (c) => c.specialty],
    ["Funcionalidades", (c) => <ul className="space-y-0.5 text-xs">{c.features.map((f) => <li key={f}>· {f}</li>)}</ul>],
    ["Pontos fortes", (c) => <ul className="space-y-0.5 text-xs">{c.strengths.map((f) => <li key={f}>· {f}</li>)}</ul>],
    ["Limitações", (c) => <ul className="space-y-0.5 text-xs">{c.limitations.map((f) => <li key={f}>· {f}</li>)}</ul>],
    ["Perfil ideal", (c) => c.idealUser],
    ["Acesso", (c) => c.access.join(", ")],
    ["Site", (c) => <a href={c.officialUrl} target="_blank" rel="noreferrer" className="text-primary hover:underline">{c.officialUrl.replace(/^https?:\/\//, "")}</a>],
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Análise"
        title="Comparador de IAs"
        description="Selecione IAs no catálogo (até 4) e compare lado a lado. Capacidades são qualitativas (Sim/Não); números só com fonte nos Benchmarks."
        actions={
          <div className="flex flex-wrap gap-2">
            {items.length > 0 && (
              <Button variant="outline" size="sm" onClick={exportCsv}>
                <Download className="h-3 w-3" /> <T>Exportar CSV</T>
              </Button>
            )}
            {items.length > 0 && <Button variant="outline" size="sm" onClick={exportPdf} disabled={exporting}><Download /><T>{exporting ? "Gerando PDF…" : "Exportar PDF"}</T></Button>}
            <Button variant="outline" size="sm" onClick={clearCompare}><T>Limpar</T></Button>
          </div>
        }
      />
      <div className="mx-auto max-w-7xl px-6 py-8">
        {items.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
            Nada selecionado. Vá ao <Link to="/catalogo" className="text-primary hover:underline">catálogo</Link> e adicione IAs para comparar.
          </div>
        ) : (
          <>
            <div className="mb-6 overflow-x-auto rounded-2xl border border-border bg-card">
              <div className="p-5 pb-2">
                <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground"><T>Visão geral</T></div>
                <h3 className="font-display text-lg font-semibold"><T>Matriz de capacidades</T></h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  <T>Baseada apenas nos atributos catalogados de cada IA. Campos sem evidência aparecem como "Não informado".</T>
                </p>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="p-3 text-left text-[10px] uppercase tracking-[0.18em] text-muted-foreground"><T>Capacidade</T></th>
                    {items.map((c) => (
                      <th key={c.id} className="p-3 text-center font-display text-xs font-semibold">{c.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dims.map((d) => (
                    <tr key={d.label} className="border-b border-border/60">
                      <td className="p-3 text-xs text-muted-foreground"><T>{d.label}</T></td>
                      {items.map((c) => {
                        const v = d.test(c);
                        return (
                          <td key={c.id} className="p-3 text-center">
                            {v === null ? (
                              <span className="text-[10px] text-muted-foreground"><T>Não informado</T></span>
                            ) : v ? (
                              <Check className="mx-auto h-4 w-4 text-emerald-500" aria-label="Sim" />
                            ) : (
                              <Minus className="mx-auto h-4 w-4 text-muted-foreground/50" aria-label="Não" />
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="p-3 text-left text-[10px] uppercase tracking-[0.18em] text-muted-foreground"><T>Atributo</T></th>
                    {items.map((c) => (
                      <th key={c.id} className="p-3 text-left">
                        <div className="flex items-center justify-between gap-2">
                          <div><div className="font-display font-semibold">{c.name}</div><div className="text-[10px] text-muted-foreground">{c.company}</div></div>
                          <Button variant="ghost" size="icon" onClick={() => toggleCompare(c.id)} aria-label={`Remover ${c.name}`}><X className="h-3.5 w-3.5" /></Button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([label, render]) => (
                    <tr key={label} className="border-b border-border/60 align-top">
                      <td className="p-3 text-xs uppercase tracking-wider text-muted-foreground"><T>{label}</T></td>
                      {items.map((c) => <td key={c.id} className="p-3">{render(c)}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
