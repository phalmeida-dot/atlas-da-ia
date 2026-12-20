import type { AICatalogItem } from "@/data/catalog";
import type { AIFacts } from "@/data/facts";

const SITE = "https://atlasdaia.com";
const PUBLISHER = { "@type": "Organization", name: "Atlas da IA", url: SITE };

/** Dados estruturados (schema.org) da ficha: só afirmam o que a ficha mostra. */
export function toolJsonLd(item: AICatalogItem, facts: AIFacts | undefined) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: item.name,
    description: item.description,
    applicationCategory: item.category,
    operatingSystem: item.access.join(", "),
    url: `${SITE}/ia/${item.id}`,
    sameAs: item.officialUrl,
    author: { "@type": "Organization", name: item.company },
    publisher: PUBLISHER,
    inLanguage: "pt-BR",
    // Só declaramos gratuidade quando o plano gratuito foi conferido na fonte oficial.
    ...(facts?.freePlan ? { isAccessibleForFree: true } : {}),
    ...(facts ? { dateModified: facts.verifiedAt } : {}),
  };
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((step, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: step.name,
      item: `${SITE}${step.path}`,
    })),
  };
}

export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Atlas da IA",
    url: SITE,
    inLanguage: "pt-BR",
    description:
      "Hub educacional independente e gratuito sobre inteligência artificial, em português.",
    publisher: PUBLISHER,
  };
}
