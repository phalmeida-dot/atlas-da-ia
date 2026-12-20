import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useAppStore, type UserLevel, type UserInterest, type UserGoal } from "@/lib/app-store";
import { Sparkles, Check, ArrowRight, ArrowLeft } from "lucide-react";
import { T } from "@/lib/i18n/context";
import { OPEN_ONBOARDING_EVENT } from "@/lib/onboarding";

const levels: { id: UserLevel; title: string; desc: string; emoji: string }[] = [
  { id: "iniciante", title: "Iniciante", desc: "Pouco ou nenhum contato com IA.", emoji: "🌱" },
  { id: "intermediário", title: "Intermediário", desc: "Já uso IA com frequência no trabalho.", emoji: "🚀" },
  { id: "avançado", title: "Avançado", desc: "Construo coisas com IA ou tomo decisões técnicas.", emoji: "🧠" },
  { id: "especialista", title: "Especialista", desc: "Pesquiso, desenvolvo ou ensino IA.", emoji: "🏆" },
];

const interests: { id: UserInterest; title: string; desc: string; emoji: string; cat: string }[] = [
  { id: "design", title: "Design e Imagem", desc: "Geração de imagem, vídeo, áudio.", emoji: "🎨", cat: "cat-fuchsia" },
  { id: "código", title: "Código e Dev", desc: "Programação assistida por IA.", emoji: "💻", cat: "cat-indigo" },
  { id: "negócios", title: "Negócios e Produtividade", desc: "Automação, escrita, planilhas.", emoji: "💼", cat: "cat-amber" },
  { id: "ética", title: "Ética e Regulação", desc: "LGPD, riscos, governança.", emoji: "⚖️", cat: "cat-rose" },
];

const goals: { id: UserGoal; title: string; desc: string; emoji: string }[] = [
  { id: "aprender", title: "Aprender do zero", desc: "Quero entender IA desde o básico.", emoji: "📚" },
  { id: "comparar", title: "Comparar ferramentas", desc: "Achar a melhor IA pra cada caso.", emoji: "⚖️" },
  { id: "atualizar", title: "Manter-se atualizado", desc: "Acompanhar novidades e benchmarks.", emoji: "📡" },
];

export function OnboardingDialog() {
  const { setOnboarded, setLevel, interests: chosenInterests, toggleInterest, setGoal } = useAppStore();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [lvl, setLvl] = useState<UserLevel | null>(null);

  // Não abre sozinho: a personalização é opcional e oferecida na home
  // ("Personalizar minha experiência"), depois que a pessoa já viu o conteúdo.
  // Assim a primeira visita não começa com a página escurecida por um diálogo.
  useEffect(() => {
    const onOpen = () => { setStep(1); setOpen(true); };
    window.addEventListener(OPEN_ONBOARDING_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_ONBOARDING_EVENT, onOpen);
  }, []);

  const finish = (g: UserGoal) => {
    if (lvl) setLevel(lvl);
    setGoal(g);
    setOnboarded(true);
    setOpen(false);
  };

  const skip = () => { setOnboarded(true); setOpen(false); };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary">
                <Sparkles className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground"><T>Bem-vindo ao Atlas</T></span>
            </div>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3].map((n) => (
                <span
                  key={n}
                  className={`h-1.5 rounded-full transition-all ${n === step ? "w-6 bg-primary" : n < step ? "w-3 bg-primary/60" : "w-3 bg-muted"}`}
                  aria-hidden
                />
              ))}
            </div>
          </div>
          <DialogTitle className="font-display text-2xl">
            {step === 1 && <T>Qual seu nível de conhecimento em IA?</T>}
            {step === 2 && <T>O que mais te interessa em IA?</T>}
            {step === 3 && <T>Qual é seu objetivo principal?</T>}
          </DialogTitle>
          <DialogDescription>
            {step === 1 && <T>Vamos personalizar sua jornada. Você pode mudar isso depois.</T>}
            {step === 2 && <T>Escolha uma ou mais áreas. Vamos destacar conteúdos relacionados.</T>}
            {step === 3 && <T>Última etapa! Vamos adaptar a página inicial para você.</T>}
          </DialogDescription>
        </DialogHeader>

        {step === 1 && (
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {levels.map((l) => (
              <button
                key={l.id}
                onClick={() => { setLvl(l.id); setStep(2); }}
                aria-label={`Nível ${l.title}`}
                className={`rounded-xl border p-4 text-left transition hover:border-primary/60 hover:shadow-elegant ${lvl === l.id ? "border-primary bg-primary/5" : "border-border bg-card"}`}
              >
                <div className="text-2xl" aria-hidden>{l.emoji}</div>
                <div className="mt-1 font-display font-semibold"><T>{l.title}</T></div>
                <div className="mt-1 text-xs text-muted-foreground"><T>{l.desc}</T></div>
              </button>
            ))}
          </div>
        )}

        {step === 2 && (
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {interests.map((i) => {
              const on = chosenInterests.includes(i.id);
              return (
                <button
                  key={i.id}
                  onClick={() => toggleInterest(i.id)}
                  aria-pressed={on}
                  aria-label={i.title}
                  className={`cat-tile ${i.cat} relative rounded-xl border p-4 text-left transition`}
                >
                  <div className="text-2xl" aria-hidden>{i.emoji}</div>
                  <div className="mt-1 font-display font-semibold"><T>{i.title}</T></div>
                  <div className="mt-1 text-xs text-muted-foreground"><T>{i.desc}</T></div>
                  {on && (
                    <span className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-primary text-primary-foreground">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {step === 3 && (
          <div className="mt-3 grid gap-2">
            {goals.map((g) => (
              <button
                key={g.id}
                onClick={() => finish(g.id)}
                aria-label={g.title}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-left transition hover:border-primary/60 hover:shadow-elegant"
              >
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-muted text-xl" aria-hidden>{g.emoji}</div>
                <div className="min-w-0 flex-1">
                  <div className="font-display font-semibold"><T>{g.title}</T></div>
                  <div className="text-xs text-muted-foreground"><T>{g.desc}</T></div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </button>
            ))}
          </div>
        )}

        <div className="mt-4 flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={skip}><T>Pular</T></Button>
          <div className="flex gap-2">
            {step > 1 && (
              <Button variant="outline" size="sm" onClick={() => setStep((s) => Math.max(1, s - 1))}>
                <ArrowLeft className="mr-1 h-3 w-3" /> <T>Voltar</T>
              </Button>
            )}
            {step === 2 && (
              <Button size="sm" onClick={() => setStep(3)}>
                <T>Continuar</T> <ArrowRight className="ml-1 h-3 w-3" />
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
