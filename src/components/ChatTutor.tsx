import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Send, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { answerLocally } from "@/lib/local-tutor";

const SUGGESTIONS = [
  "O que é IA generativa?",
  "Explique LGPD x IA em 1 min",
  "Diferença entre Claude e ChatGPT",
  "Como funciona um transformer?",
];

type Msg = { id: string; role: "user" | "assistant"; text: string };

export function ChatTutor() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const user: Msg = { id: crypto.randomUUID(), role: "user", text: trimmed };
    const assistant: Msg = { id: crypto.randomUUID(), role: "assistant", text: answerLocally(trimmed) };
    setMessages((current) => [...current, user, assistant]);
    setInput("");
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Abrir Tutor IA"
          className="fixed bottom-20 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow transition hover:scale-105 sm:bottom-4 sm:right-20"
        >
          <Sparkles className="h-6 w-6" />
        </button>
      )}
      {open && (
        <div className="fixed inset-x-2 bottom-2 z-50 flex h-[min(640px,90vh)] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-elegant animate-scale-in sm:inset-x-auto sm:right-4 sm:bottom-4 sm:w-[420px]">
          <div className="flex items-center justify-between border-b border-border bg-gradient-surface px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary">
                <Sparkles className="h-4 w-4 text-primary-foreground" />
              </div>
              <div>
                <div className="font-display text-sm font-semibold">Tutor IA</div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">No dispositivo</div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground" aria-label="Fechar">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4">
            {messages.length === 0 && (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Olá! Respondo com o glossário, os fundamentos e o catálogo que já estão neste aplicativo. Não consulto um modelo na internet.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="rounded-full border border-border bg-background px-2.5 py-1 text-xs text-muted-foreground transition hover:border-primary/60 hover:text-foreground"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((m) => {
              const isUser = m.role === "user";
              return (
                <div key={m.id} className={isUser ? "flex justify-end" : ""}>
                  <div
                    className={
                      isUser
                        ? "max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-3 py-2 text-sm text-primary-foreground"
                        : "prose prose-sm prose-invert max-w-none text-sm text-foreground prose-p:my-2 prose-pre:my-2 prose-pre:bg-muted prose-code:text-primary prose-strong:text-foreground prose-headings:text-foreground"
                    }
                  >
                    {isUser ? m.text : <ReactMarkdown>{m.text}</ReactMarkdown>}
                  </div>
                </div>
              );
            })}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-end gap-2 border-t border-border bg-background/60 p-3"
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              placeholder="Pergunte algo sobre IA…"
              rows={1}
              className="flex-1 resize-none rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary/60"
            />
            <Button type="submit" size="icon" disabled={!input.trim()} className="bg-gradient-primary" aria-label="Enviar">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      )}
    </>
  );
}
