import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { glossary } from "@/data/glossary";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useT, T } from "@/lib/i18n/context";

export const Route = createFileRoute("/glossario")({
  head: () => ({ meta: [{ title: "Glossário — Atlas da IA" }, { name: "description", content: "Glossário interativo com termos de IA." }, { property: "og:title", content: "Glossário — Atlas da IA" }, { property: "og:description", content: "Glossário interativo com termos de IA." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

function Page() {
  const [q, setQ] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const tPh = useT("Buscar termo…");
  const tRel = useT("Termos relacionados");
  const items = useMemo(() => glossary.filter((g) => !q || `${g.term} ${g.short}`.toLowerCase().includes(q.toLowerCase())), [q]);
  const active = glossary.find((g) => g.id === openId);
  const related = active ? glossary.filter((g) => active.related.includes(g.id)) : [];
  return (
    <div>
      <PageHeader eyebrow="Referência" title="Glossário inteligente" description="Termos essenciais de IA com explicações e termos relacionados." />
      <div className="mx-auto max-w-5xl px-6 py-8">
        <Input placeholder={tPh} value={q} onChange={(e) => setQ(e.target.value)} className="mb-6 max-w-md" />
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {items.map((g) => (
            <button key={g.id} onClick={() => setOpenId(g.id)} className="rounded-xl border border-border bg-card p-4 text-left transition hover:border-primary/60 hover:shadow-elegant">
              <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground"><T>{g.category}</T></div>
              <div className="mt-1 font-display font-semibold"><T>{g.term}</T></div>
              <div className="mt-1 text-xs text-muted-foreground"><T>{g.short}</T></div>
            </button>
          ))}
        </div>
      </div>
      <Dialog open={!!active} onOpenChange={(o) => !o && setOpenId(null)}>
        <DialogContent>
          {active && (
            <div>
              <DialogHeader>
                <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground"><T>{active.category}</T></div>
                <DialogTitle className="font-display text-2xl"><T>{active.term}</T></DialogTitle>
              </DialogHeader>
              <p className="mt-2 text-sm"><T>{active.long}</T></p>
              {related.length > 0 && (
                <div className="mt-4">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{tRel}</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {related.map((r) => (
                      <button key={r.id} onClick={() => setOpenId(r.id)} className="rounded-md border border-border bg-card px-2 py-1 text-xs hover:border-primary/60"><T>{r.term}</T></button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}