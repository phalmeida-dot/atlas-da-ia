import { ShieldAlert, ShieldCheck, Clock, type LucideIcon } from "lucide-react";

export type EditorialStatus = "publicado" | "descoberto" | "em_revisao" | "desatualizado";

/**
 * Selos de verificação editorial — fonte única para fichas (/ia/$slug) e
 * capítulos especiais (ex.: /agentes), para que o mesmo estado tenha sempre
 * o mesmo rótulo, ícone e cor em todo o site.
 */
export const STATUS_META: Record<EditorialStatus, { label: string; icon: LucideIcon; cls: string }> = {
  publicado: { label: "Ficha escrita pela curadoria", icon: ShieldCheck, cls: "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
  descoberto: { label: "Detectado pela varredura — ainda não verificado", icon: ShieldAlert, cls: "border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400" },
  em_revisao: { label: "Em revisão editorial", icon: Clock, cls: "border-sky-500/40 bg-sky-500/10 text-sky-600 dark:text-sky-400" },
  desatualizado: { label: "Informação possivelmente desatualizada", icon: ShieldAlert, cls: "border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-400" },
};

export function statusMeta(status?: string) {
  return STATUS_META[(status ?? "publicado") as EditorialStatus] ?? STATUS_META.publicado;
}
