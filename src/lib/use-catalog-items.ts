import { useMemo } from "react";
import { catalog, type AICatalogItem } from "@/data/catalog";
import { useDiscoveredAis } from "@/lib/discovered";
import { withCanonicalCategory } from "@/data/categories";

/**
 * Fonte de dados normalizada e compartilhada: catálogo estático + descobertas
 * da varredura diária. Precedência: o item estático (revisado) vence quando o
 * ID colide; descobertas entram marcadas como não verificadas.
 * Use este hook em catálogo, busca, comparador e explorador — nunca
 * `catalog` direto — para que um item publicado apareça de forma coerente
 * nos quatro recursos.
 */
export function useCatalogItems() {
  const { data: discovered = [], isLoading } = useDiscoveredAis();
  const items = useMemo<AICatalogItem[]>(() => {
    const seen = new Set(catalog.map((c) => c.id));
    return [...catalog, ...discovered.filter((d) => !seen.has(d.id)).map(withCanonicalCategory)];
  }, [discovered]);
  return { items, discovered, isLoading };
}
