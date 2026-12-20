import { useEffect, useMemo, useState } from "react";

/**
 * Camada de fundo: chips coloridos com nomes de IAs deslizando suavemente
 * pela tela, simulando "as IAs passando atrás do conteúdo". Decorativo,
 * aria-hidden, pointer-events-none, e respeita prefers-reduced-motion via CSS.
 *
 * Cada chip tem: cor da marca, inicial (avatar) e nome curto. As cores e
 * dados são literais — não dependem do catálogo para evitar custo extra.
 */
const AIS: { name: string; initial: string; color: string; emoji?: string }[] = [
  { name: "ChatGPT",   initial: "G", color: "#10a37f", emoji: "💬" },
  { name: "Claude",    initial: "C", color: "#d97757", emoji: "🪶" },
  { name: "Gemini",    initial: "G", color: "#4285f4", emoji: "✨" },
  { name: "Llama",     initial: "L", color: "#7b3fe4", emoji: "🦙" },
  { name: "Midjourney",initial: "M", color: "#1c1c1c", emoji: "🎨" },
  { name: "Mistral",   initial: "M", color: "#ff7000", emoji: "🌬️" },
  { name: "DeepSeek",  initial: "D", color: "#2563eb", emoji: "🔎" },
  { name: "Perplexity",initial: "P", color: "#20808d", emoji: "🧭" },
  { name: "Copilot",   initial: "C", color: "#0a84ff", emoji: "👨‍💻" },
  { name: "Grok",      initial: "X", color: "#111111", emoji: "⚡" },
  { name: "Stable Diff.",initial: "S", color: "#ec4899", emoji: "🖼️" },
  { name: "Sora",      initial: "S", color: "#0ea5e9", emoji: "🎬" },
  { name: "Runway",    initial: "R", color: "#8b5cf6", emoji: "🎞️" },
  { name: "Suno",      initial: "S", color: "#f43f5e", emoji: "🎵" },
  { name: "ElevenLabs",initial: "E", color: "#0d9488", emoji: "🔊" },
  { name: "AlphaFold", initial: "A", color: "#16a34a", emoji: "🧬" },
  { name: "MedPaLM",   initial: "M", color: "#0284c7", emoji: "⚕️" },
  { name: "Fable",     initial: "F", color: "#e11d48", emoji: "📖" },
  { name: "Notebook LM",initial: "N", color: "#fbbf24", emoji: "📓" },
  { name: "Cursor",    initial: "C", color: "#0f172a", emoji: "⌨️" },
  { name: "v0",        initial: "0", color: "#000000", emoji: "🧩" },
  { name: "HeyGen",    initial: "H", color: "#7c3aed", emoji: "🎭" },
  { name: "Whisper",   initial: "W", color: "#22d3ee", emoji: "🎙️" },
  { name: "Pika",      initial: "P", color: "#f97316", emoji: "🪄" },
];

export function AIFloatingBackground() {
  // Detecta tela pequena para renderizar menos chips e aliviar a GPU no mobile.
  const [isSmall, setIsSmall] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setIsSmall(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  // Distribui chips em "faixas" verticais (rows) com delays/durações variados
  // para parecer orgânico. useMemo para não recomputar a cada render.
  const chips = useMemo(() => {
    const source = isSmall ? AIS.filter((_, i) => i % 3 === 0) : AIS;
    const rows = isSmall ? 4 : 6;
    return source.map((ai, i) => {
      const row = i % rows;
      const top = 6 + row * 14 + ((i * 37) % 7); // 6..96%
      const duration = 38 + ((i * 11) % 24); // 38..62s
      const delay = -((i * 5.7) % duration); // negativo para começar fora de fase
      const size = 0.85 + ((i * 13) % 5) / 10; // 0.85..1.25
      const direction = i % 2 === 0 ? "normal" : "reverse";
      return { ai, top, duration, delay, size, direction };
    });
  }, [isSmall]);

  return (
    <div aria-hidden className="ai-floating-bg">
      {chips.map(({ ai, top, duration, delay, size, direction }, idx) => (
        <div
          key={idx}
          className="ai-chip-track"
          style={{
            top: `${top}%`,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
            animationDirection: direction,
          }}
        >
          <div
            className="ai-chip"
            style={{
              transform: `scale(${size})`,
              ["--chip-color" as string]: ai.color,
            }}
          >
            <span className="ai-chip-avatar" aria-hidden>
              {ai.emoji ?? ai.initial}
            </span>
            <span className="ai-chip-name">{ai.name}</span>
          </div>
        </div>
      ))}
    </div>
  );
}