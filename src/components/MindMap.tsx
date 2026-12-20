import { useMemo, useState } from "react";

type Node = { id: string; label: string; kind: "root" | "branch" | "leaf"; children?: Node[] };

const tree: Node = {
  id: "ia",
  label: "Inteligência Artificial",
  kind: "root",
  children: [
    {
      id: "gen", label: "Generativa", kind: "branch",
      children: [
        { id: "txt", label: "Texto (ChatGPT, Claude, Gemini)", kind: "leaf" },
        { id: "img", label: "Imagem (Midjourney, DALL·E, SDXL)", kind: "leaf" },
        { id: "vid", label: "Vídeo (Sora, Veo, Runway, Luma)", kind: "leaf" },
        { id: "aud", label: "Áudio (Suno, ElevenLabs)", kind: "leaf" },
      ],
    },
    {
      id: "pred", label: "Preditiva", kind: "branch",
      children: [
        { id: "ts", label: "Séries temporais / forecast", kind: "leaf" },
        { id: "clf", label: "Classificação e regressão", kind: "leaf" },
        { id: "rec", label: "Recomendação", kind: "leaf" },
      ],
    },
    {
      id: "agt", label: "Agentes & Automação", kind: "branch",
      children: [
        { id: "rep", label: "Replit Agent, Manus", kind: "leaf" },
        { id: "rag", label: "RAG (busca + LLM)", kind: "leaf" },
      ],
    },
    {
      id: "vis", label: "Visão & Multimodal", kind: "branch",
      children: [
        { id: "ocr", label: "OCR, detecção, segmentação", kind: "leaf" },
        { id: "mm", label: "Modelos multimodais (GPT-4o, Gemini)", kind: "leaf" },
      ],
    },
    {
      id: "law", label: "Ética & LGPD", kind: "branch",
      children: [
        { id: "art20", label: "Art. 20 — revisão de decisão automatizada", kind: "leaf" },
        { id: "ripd", label: "RIPD / DPIA", kind: "leaf" },
        { id: "anpd", label: "ANPD", kind: "leaf" },
      ],
    },
  ],
};

export function MindMap() {
  const [active, setActive] = useState<string | null>(null);
  const layout = useMemo(() => computeLayout(tree), []);

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card p-4">
      <svg viewBox="0 0 1200 780" className="w-full min-w-[900px]" preserveAspectRatio="xMidYMid meet">
        {layout.edges.map((e, i) => (
          <path
            key={i}
            d={`M${e.x1},${e.y1} C${(e.x1 + e.x2) / 2},${e.y1} ${(e.x1 + e.x2) / 2},${e.y2} ${e.x2},${e.y2}`}
            fill="none"
            stroke="oklch(0.55 0.18 270)"
            strokeOpacity={active && !e.path.includes(active) ? 0.15 : 0.55}
            strokeWidth={1.4}
          />
        ))}
        {layout.nodes.map((n) => {
          const isActive = active === n.id;
          const fill = n.kind === "root" ? "oklch(0.55 0.22 270)" : n.kind === "branch" ? "oklch(0.30 0.10 270)" : "oklch(0.22 0.04 270)";
          const r = n.kind === "root" ? 78 : n.kind === "branch" ? 14 : 9;
          return (
            <g key={n.id} onMouseEnter={() => setActive(n.id)} onMouseLeave={() => setActive(null)} className="cursor-pointer">
              <circle cx={n.x} cy={n.y} r={r} fill={fill} stroke="oklch(0.75 0.15 270)" strokeOpacity={isActive ? 0.9 : 0.35} strokeWidth={isActive ? 2 : 1} />
              {n.kind === "root" ? (
                <text x={n.x} y={n.y} textAnchor="middle" className="fill-primary-foreground" style={{ fontSize: 12, fontWeight: 700 }}>
                  <tspan x={n.x} dy="-0.2em">Inteligência</tspan>
                  <tspan x={n.x} dy="1.2em">Artificial</tspan>
                </text>
              ) : (
                <text x={n.x + (n.kind === "branch" ? 22 : 16)} y={n.y + 4} textAnchor="start" className="fill-foreground" style={{ fontSize: n.kind === "branch" ? 12 : 10.5, fontWeight: 500 }}>{n.label}</text>
              )}
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-center text-xs text-muted-foreground">Mapa mental — passe o mouse para destacar ramos. Generativa, Preditiva, Agentes, Visão e Ética/LGPD.</p>
    </div>
  );
}

function computeLayout(root: Node) {
  const nodes: Array<{ id: string; label: string; x: number; y: number; kind: Node["kind"] }> = [];
  const edges: Array<{ x1: number; y1: number; x2: number; y2: number; path: string[] }> = [];
  const cx = 200, cy = 390;
  nodes.push({ id: root.id, label: root.label, x: cx, y: cy, kind: "root" });
  const branches = root.children ?? [];
  const bx = 520;
  // Vertical extent reserved for branches inside the 780-tall viewBox.
  // Leaves can extend ~70px above the first branch and below the last,
  // so we keep branches between y=110 and y=670 to avoid clipping.
  const branchTop = 110;
  const branchBottom = 670;
  const bSpan = branchBottom - branchTop;
  branches.forEach((b, i) => {
    const by = branchTop + (i * bSpan) / Math.max(1, branches.length - 1);
    nodes.push({ id: b.id, label: b.label, x: bx, y: by, kind: "branch" });
    edges.push({ x1: cx + 78, y1: cy, x2: bx - 14, y2: by, path: [root.id, b.id] });
    const leaves = b.children ?? [];
    const lx = 860;
    const lSpan = Math.min(130, leaves.length * 34);
    leaves.forEach((l, j) => {
      const ly = leaves.length === 1
        ? by
        : by - lSpan / 2 + (j * lSpan) / (leaves.length - 1);
      nodes.push({ id: l.id, label: l.label, x: lx, y: ly, kind: "leaf" });
      edges.push({ x1: bx + 14, y1: by, x2: lx - 9, y2: ly, path: [root.id, b.id, l.id] });
    });
  });
  return { nodes, edges };
}