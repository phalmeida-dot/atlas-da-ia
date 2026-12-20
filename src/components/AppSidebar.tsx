import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Sparkles, ChevronDown, LayoutGrid } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { ShareMenu } from "@/components/ShareMenu";
import { BadgesCard } from "@/components/BadgesCard";
import { useT } from "@/lib/i18n/context";
import { siteNav, type NavSection } from "@/lib/site-nav";

const mainNav = siteNav.filter((s) => s.tier === "main");
const moreNav = siteNav.filter((s) => s.tier === "more");
const MORE_KEY = "atlas-sidebar-more-open";

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const tHubLabel = useT("Hub de conhecimento");
  const tSocial = useT("Social");

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border">
        <Link to="/" className="flex items-center gap-2 px-2 py-3">
          <div className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary shadow-glow">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="leading-tight">
              <div className="font-display text-base font-semibold tracking-tight">Atlas da IA</div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{tHubLabel}</div>
            </div>
          )}
        </Link>
      </SidebarHeader>
      <SidebarContent>
        {mainNav.map((section) => (
          <NavGroup key={section.group} section={section} collapsed={collapsed} pathname={pathname} />
        ))}
        <MorePages collapsed={collapsed} pathname={pathname} />
        {/* Botão de compartilhamento abaixo de todos os grupos */}
        <SidebarGroup>
          {!collapsed && (
            <SidebarGroupLabel className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {tSocial}
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <ShareMenu />
              </SidebarMenuItem>
            </SidebarMenu>
            {!collapsed && <BadgesCard compact />}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

function NavGroup({ section, collapsed, pathname }: { section: NavSection; collapsed: boolean; pathname: string }) {
  const tGroup = useT(section.group);
  return (
    <SidebarGroup className={section.cat}>
            {!collapsed && (
              <SidebarGroupLabel className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: "var(--cat-color)" }} />
                {tGroup}
              </SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map((item) => {
                  const active = pathname === item.url;
                  return (
                    <NavItem key={item.url} item={item} active={active} collapsed={collapsed} />
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
    </SidebarGroup>
  );
}

function NavItem({ item, active, collapsed }: { item: NavSection["items"][number]; active: boolean; collapsed: boolean }) {
  const tTitle = useT(item.title);
  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild isActive={active} tooltip={tTitle}>
        <Link to={item.url} className="flex items-center gap-2">
          <span
            className="grid h-6 w-6 shrink-0 place-items-center rounded-md transition"
            style={{
              color: active ? "white" : "var(--cat-color)",
              background: active ? "var(--cat-color)" : "color-mix(in oklab, var(--cat-color) 14%, transparent)",
            }}
          >
            <item.icon className="h-3.5 w-3.5" />
          </span>
          {!collapsed && <span>{tTitle}</span>}
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

/**
 * "Mais páginas": as seções secundárias continuam no menu, agrupadas e
 * recolhidas por padrão. Abre sozinha quando a página atual está dentro dela
 * e lembra a escolha da pessoa.
 */
function MorePages({ collapsed, pathname }: { collapsed: boolean; pathname: string }) {
  const inside = moreNav.some((s) => s.items.some((i) => i.url === pathname));
  const [open, setOpen] = useState(false);
  const tMore = useT("Mais páginas");
  const tHint = useT("Ética, prática, comparações e guias");
  useEffect(() => {
    try { if (localStorage.getItem(MORE_KEY) === "1") setOpen(true); } catch { /* armazenamento indisponível */ }
  }, []);
  useEffect(() => { if (inside) setOpen(true); }, [inside]);
  const toggle = () => {
    setOpen((v) => {
      try { localStorage.setItem(MORE_KEY, v ? "0" : "1"); } catch { /* armazenamento indisponível */ }
      return !v;
    });
  };

  if (collapsed) {
    // Menu em modo ícone: um atalho para o índice completo.
    return (
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip={tMore} isActive={inside}>
                <Link to="/explorar"><LayoutGrid className="h-4 w-4" /></Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    );
  }

  return (
    <>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={toggle} aria-expanded={open} aria-controls="menu-mais-paginas" className="h-auto py-2">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground">
                  <LayoutGrid className="h-3.5 w-3.5" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col text-left leading-tight">
                  <span>{tMore}</span>
                  <span className="truncate text-[11px] text-muted-foreground">{tHint}</span>
                </span>
                <ChevronDown className={`h-4 w-4 shrink-0 transition ${open ? "rotate-180" : ""}`} aria-hidden />
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
      {open && (
        <div id="menu-mais-paginas">
          {moreNav.map((section) => (
            <NavGroup key={section.group} section={section} collapsed={false} pathname={pathname} />
          ))}
        </div>
      )}
    </>
  );
}
