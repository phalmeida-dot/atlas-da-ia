import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search, GitCompare, Heart, CloudCheck } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAppStore } from "@/lib/app-store";
import { useDataManifest, formatBrDate } from "@/lib/data-repo";
import { GlobalSearchModal } from "@/components/GlobalSearchModal";

export function Topbar() {
  const { favorites, compare } = useAppStore();
  const { data: manifest } = useDataManifest();
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border/70 bg-background/90 px-3 backdrop-blur-md sm:px-5">
        <SidebarTrigger className="shrink-0" aria-label="Abrir ou recolher menu" />

        {/* Busca global SEMPRE visível em celular, tablet e PC */}
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          aria-label="Buscar no Atlas da IA"
          className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-lg border border-border/70 bg-card/70 px-3 text-left text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground sm:max-w-md sm:text-sm"
        >
          <Search className="h-4 w-4 shrink-0" />
          <span className="truncate">Buscar IA, tarefa ou termo...</span>
          <kbd className="ml-auto hidden rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline-block">
            ⌘K
          </kbd>
        </button>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <span
            title="Base pública sincronizada com o GitHub Pages e disponível offline"
            className="hidden items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 xl:inline-flex"
          >
            <CloudCheck className="h-3.5 w-3.5" />
            Atualizado em {formatBrDate(manifest?.updatedAt)}
          </span>

          <Link
            to="/comparador"
            title="Comparador de IAs"
            className="relative inline-flex h-9 items-center gap-1.5 rounded-lg border border-border/60 px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <GitCompare className="h-4 w-4" />
            <span className="hidden md:inline">Comparar</span>
            {compare.length > 0 && (
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                {compare.length}
              </span>
            )}
          </Link>

          <Link
            to="/catalogo"
            title="Favoritos salvos neste dispositivo"
            className="relative inline-flex h-9 items-center gap-1 rounded-lg border border-border/60 px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <Heart className="h-4 w-4" />
            {favorites.length > 0 && (
              <span className="text-[11px] font-semibold text-foreground">{favorites.length}</span>
            )}
          </Link>

          <ThemeToggle />
        </div>
      </header>

      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
