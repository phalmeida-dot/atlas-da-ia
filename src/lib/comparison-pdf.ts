import type { AICatalogItem } from "@/data/catalog";

/** Browser-only, loaded on demand to avoid adding PDF libraries to initial load. */
export async function downloadComparisonPdf(items: AICatalogItem[]) {
  if (!items.length) return;
  const [{ jsPDF }, { default: autoTable }] = await Promise.all([
    import("jspdf"), import("jspdf-autotable"),
  ]);
  const doc = new jsPDF({ orientation: "landscape" });
  const date = new Date().toISOString().slice(0, 10);
  doc.setFontSize(18);
  doc.text("Atlas da IA - Comparacao de ferramentas", 14, 18);
  doc.setFontSize(10);
  doc.text(`atlasdaia.com | ${date} | Dados catalogados; nao representam recomendacao.`, 14, 26);
  const rows: [string, (item: AICatalogItem) => string][] = [
    ["Empresa", c => c.company], ["Categoria", c => c.category],
    ["Especialidade", c => c.specialty], ["Descricao", c => c.description],
    ["Funcionalidades", c => c.features.join("\n")],
    ["Pontos fortes", c => c.strengths.join("\n")],
    ["Limitacoes", c => c.limitations.join("\n")],
    ["Casos de uso", c => c.useCases.join("\n")],
    ["Acesso", c => c.access.join(", ")],
    ["Estado editorial", c => c.editorialStatus ?? "publicado"],
    ["Site oficial", c => c.officialUrl],
    ["Documentacao", c => c.docsUrl ?? "Nao informada"],
  ];
  autoTable(doc, {
    startY: 32, head: [["Atributo", ...items.map(c => c.name)]],
    body: rows.map(([label, value]) => [label, ...items.map(value)]),
    theme: "grid", styles: { fontSize: 9, cellPadding: 3, overflow: "linebreak" },
    columnStyles: { 0: { cellWidth: 32 } },
    didDrawPage: () => {
      doc.setFontSize(8);
      doc.text("Fontes gerais do produto; nao sao citacoes de cada afirmacao.", 14, doc.internal.pageSize.height - 8);
    },
    margin: { bottom: 16 },
  });
  doc.save(`comparacao-ias-${date}.pdf`);
}