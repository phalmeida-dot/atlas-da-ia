import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { T } from "@/lib/i18n/context";
import { siteNav, institutionalNav, type NavItem } from "@/lib/site-nav";

export const Route = createFileRoute("/explorar")({
  head: () => ({
    meta: [
      { title: "Explorar tudo — índice do Atlas da IA" },
      { name: "description", content: "Índice com todas as páginas do Atlas da IA: aprender, encontrar uma IA, novidades, praticar e contexto." },
      { property: "og:title", content: "Explorar tudo — Atlas da IA" },
      { property: "og:description", content: "Todas as páginas do Atlas da IA em um só lugar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://atlasdaia.com/explorar" }],
  }),
  component: ExplorarPage,
});

function ExplorarPage() {
  const sections = siteNav.filter((s) => s.items.some((i) => i.url !== "/explorar"));
  return (
    <div>
      <PageHeader
        eyebrow="Índice completo"
        title="Explorar tudo"
        description="Todas as páginas do Atlas, agrupadas por assunto. Use quando quiser ir além dos caminhos da página inicial."
      />
      <div className="mx-auto max-w-6xl space-y-10 px-6 py-8">
        {sections.map((section) => (
          <section key={section.group} className={section.cat} aria-labelledby={`grupo-${section.group}`}>
            <h2 id={`grupo-${section.group}`} className="mb-3 flex items-center gap-2 font-display text-xl font-semibold">
              <span className="inline-block h-2 w-2 rounded-full" style={{ background: "var(--cat-color)" }} aria-hidden />
              <T>{section.group}</T>
            </h2>
            <ItemGrid items={section.items.filter((i) => i.url !== "/explorar")} />
          </section>
        ))}
        <section aria-labelledby="grupo-institucional">
          <h2 id="grupo-institucional" className="mb-3 font-display text-xl font-semibold"><T>Conta e informações</T></h2>
          <ItemGrid items={institutionalNav} />
        </section>
      </div>
    </div>
  );
}

function ItemGrid({ items }: { items: NavItem[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.url}>
          <Link
            to={item.url}
            className="group flex min-h-[44px] items-start gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg" style={{ color: "var(--cat-color, var(--primary))", background: "color-mix(in oklab, var(--cat-color, var(--primary)) 14%, transparent)" }} aria-hidden>
              <item.icon className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-medium"><T>{item.title}</T></span>
              <span className="mt-0.5 block text-sm text-muted-foreground"><T>{item.desc}</T></span>
            </span>
            <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
