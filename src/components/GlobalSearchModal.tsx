import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search, X, ArrowRight, Sparkles, BookA, Compass } from "lucide-react";
import { catalog } from "@/data/catalog";
import { glossary } from "@/data/glossary";
import { siteNav } from "@/lib/site-nav";

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function GlobalSearchModal({ open, onClose }: GlobalSearchModalProps) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const allPages = useMemo(() => siteNav.flatMap((s) => s.items), []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        ais: catalog.slice(0, 6),
        pages: allPages.slice(0, 5),
        terms: glossary.slice(0, 4),
      };
    }
    const ais = catalog
      .filter((a) =>
        [a.name, a.company, a.category, a.specialty, a.description]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 8);
    const pages = allPages
      .filter((p) => `${p.title} ${p.desc}`.toLowerCase().includes(q))
      .slice(0, 6);
    const terms = glossary
      .filter((t) => `${t.term} ${t.short ?? ""} ${t.long ?? ""}`.toLowerCase().includes(q))
      .slice(0, 5);
    return { ais, pages, terms };
  }, [query, allPages]);

  if (!open) return null;

  const go = (to: string) => {
    onClose();
    setQuery("");
    navigate({ to });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-3 pt-16 backdrop-blur-sm sm:pt-24"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Busca global do Atlas da IA"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar IA, tarefa, termo do glossário ou página..."
            className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="rounded p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
              aria-label="Limpar busca"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-border px-1.5 py-0.5 text-[11px] text-muted-foreground hover:text-foreground"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-3 space-y-4">
          {results.ais.length > 0 && (
            <div>
              <div className="mb-1.5 flex items-center gap-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5" /> Ferramentas Curadas
              </div>
              <div className="space-y-1">
                {results.ais.map((ai) => (
                  <button
                    key={ai.id}
                    type="button"
                    onClick={() => go(`/ia/${ai.id}`)}
                    className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-accent"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-foreground">
                        {ai.name} <span className="text-xs font-normal text-muted-foreground">· {ai.company}</span>
                      </div>
                      <div className="truncate text-xs text-muted-foreground">{ai.specialty}</div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.pages.length > 0 && (
            <div>
              <div className="mb-1.5 flex items-center gap-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <Compass className="h-3.5 w-3.5" /> Seções do App
              </div>
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {results.pages.map((p) => (
                  <button
                    key={p.url}
                    type="button"
                    onClick={() => go(p.url)}
                    className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm text-foreground transition-colors hover:bg-accent"
                  >
                    <p.icon className="h-4 w-4 shrink-0 text-primary" />
                    <span className="truncate">{p.title}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.terms.length > 0 && (
            <div>
              <div className="mb-1.5 flex items-center gap-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <BookA className="h-3.5 w-3.5" /> Glossário
              </div>
              <div className="space-y-1">
                {results.terms.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => go("/glossario")}
                    className="flex w-full flex-col rounded-lg px-2.5 py-1.5 text-left transition-colors hover:bg-accent"
                  >
                    <span className="text-sm font-medium text-foreground">{t.term}</span>
                    <span className="line-clamp-1 text-xs text-muted-foreground">{t.short || t.long}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.ais.length === 0 && results.pages.length === 0 && results.terms.length === 0 && (
            <div className="py-8 text-center text-sm text-muted-foreground">
              Nenhum resultado para "{query}". Tente buscar por tarefa (ex.: PDF, imagem, código) ou abra o{" "}
              <button type="button" onClick={() => go("/catalogo")} className="font-medium text-primary underline">
                Catálogo Curado
              </button>
              .
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
