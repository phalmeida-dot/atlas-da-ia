import { lazy, Suspense, useEffect, useRef, useState } from "react";

const HomeCharts = lazy(() => import("./HomeCharts"));

/**
 * Reserva o espaço do painel de gráficos (evita saltos de layout) e só baixa
 * o código dos gráficos quando a seção chega perto da tela.
 */
export function LazyHomeCharts() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setVisible(true); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setVisible(true); io.disconnect(); }
    }, { rootMargin: "600px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const placeholder = (
    <div className="mx-auto max-w-6xl px-6 pb-4" aria-busy="true">
      <div className="h-[1100px] animate-pulse rounded-2xl border border-border bg-card/40 lg:h-[760px]" role="status">
        <span className="sr-only">Carregando gráficos…</span>
      </div>
    </div>
  );
  return (
    <div ref={ref}>
      {visible ? <Suspense fallback={placeholder}><HomeCharts /></Suspense> : placeholder}
    </div>
  );
}
