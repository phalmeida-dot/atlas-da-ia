import { Link } from "@tanstack/react-router";
import { APP_REPO_URL } from "@/lib/site-info";
import { useDataManifest, formatBrDate } from "@/lib/data-repo";

export function SiteFooter() {
  const { data: manifest } = useDataManifest();

  return (
    <footer className="mt-12 border-t border-border/60 pt-6 pb-8 text-xs text-muted-foreground">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="font-medium text-foreground">
            Atlas da IA — Aplicativo aberto e offline-first sobre Inteligência Artificial
          </p>
          <p>
            Base pública atualizada em {formatBrDate(manifest?.updatedAt)} · Dados pessoais ficam apenas no seu dispositivo.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link to="/privacidade" className="hover:text-foreground hover:underline">
            Privacidade
          </Link>
          <Link to="/termos" className="hover:text-foreground hover:underline">
            Termos
          </Link>
          <a
            href={APP_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground hover:underline"
          >
            Código aberto no GitHub ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
