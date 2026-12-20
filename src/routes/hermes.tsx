import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Bot, BookOpen, Check, Copy, ExternalLink, ShieldCheck, Terminal } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { T, useT } from "@/lib/i18n/context";
import { hermesItem, hermesInstall, hermesSources } from "@/data/hermes";

export const Route = createFileRoute("/hermes")({
  head: () => ({ meta: [
    { title: "Hermes Agent — instalação, skills e segurança | Atlas da IA" },
    { name: "description", content: "Guia do Hermes Agent da Nous Research: instalação oficial, memória, skills, automação, custos e diferenças para OpenClaw e OpenCode." },
    { property: "og:title", content: "Hermes Agent — guia prático | Atlas da IA" },
    { property: "og:description", content: "Instalação, funcionalidades, custos e cuidados do agente da Nous Research." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ], links: [{ rel: "canonical", href: "https://atlasdaia.com/hermes" }] }),
  component: HermesPage,
});

function HermesPage() {
  const [copied, setCopied] = useState<number | null>(null);
  const copyLabel = useT("Copiar comando");
  const copyError = useT("Não foi possível copiar. Selecione o comando e copie manualmente.");
  const copy = async (code: string, index: number) => {
    try { await navigator.clipboard.writeText(code); setCopied(index); }
    catch { toast.error(copyError); }
  };
  return <div>
    <PageHeader eyebrow="Agentes e automação" title="Hermes Agent" description="O assistente da Nous Research com memória, skills e ferramentas — em um guia próprio, separado de OpenClaw e OpenCode." />
    <div className="mx-auto max-w-6xl space-y-10 px-6 py-8">
      <section className="space-y-4">
        <div className="flex items-start gap-3"><div className="cat-teal cat-tile grid h-12 w-12 shrink-0 place-items-center rounded-lg"><Bot className="h-6 w-6" /></div><div><h2 className="font-display text-xl font-semibold"><T>O que é o Hermes Agent?</T></h2><p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground"><T>{hermesItem.description}</T></p></div></div>
        <div className="flex flex-wrap gap-2">
          <Button asChild><a href={hermesSources.site} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-4 w-4" /><T>Site oficial</T></a></Button>
          <Button variant="outline" asChild><a href={hermesSources.docs} target="_blank" rel="noopener noreferrer"><BookOpen className="h-4 w-4" /><T>Documentação</T></a></Button>
          <Button variant="outline" asChild><Link to="/catalogo" search={{ focus: "hermes-agent" }}><T>Ver no catálogo</T></Link></Button>
        </div>
        <p className="text-xs text-muted-foreground"><T>Fontes oficiais consultadas em 18/10/2026. Recursos e requisitos podem mudar; confirme a documentação antes de instalar.</T></p>
      </section>
      <section className="space-y-4"><h2 className="font-display text-xl font-semibold"><T>Hermes, OpenClaw ou OpenCode?</T></h2>
        <div className="grid gap-4 md:grid-cols-3">{[
          ["Hermes Agent", "Assistente geral com memória persistente, skills, terminal e automações. Útil para dar continuidade a procedimentos entre sessões."],
          ["OpenClaw", "Assistente pessoal com arquitetura Gateway e canais de mensagens. É outro projeto; integração ou migração não torna os agentes equivalentes."],
          ["OpenCode", "Agente voltado à programação: trabalha no repositório, edita código e executa tarefas de desenvolvimento. Não é um apelido de OpenClaw."],
        ].map(([name, text]) => <article key={name} className="rounded-lg border border-border bg-card p-4"><h3 data-no-translate className="font-semibold">{name}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground"><T>{text}</T></p></article>)}</div>
        <div className="flex flex-wrap gap-4 text-sm text-primary"><Link to="/opencode"><T>Guia do OpenCode</T> →</Link><a href="https://github.com/openclaw/openclaw" target="_blank" rel="noopener noreferrer"><T>OpenClaw — repositório oficial</T> ↗</a></div>
      </section>
      <section className="space-y-4"><h2 className="font-display text-xl font-semibold"><T>Funcionalidades e casos de uso</T></h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{hermesItem.features.map((feature, i) => <article key={feature} className="rounded-lg border border-border bg-card p-4"><h3 className="font-semibold"><T>{feature}</T></h3><p className="mt-2 text-sm text-muted-foreground"><T>{[
        "Converse no terminal ou use os pacotes desktop oficiais, conforme a plataforma.",
        "Retome informações entre sessões. Revise o que é armazenado e evite dados pessoais desnecessários.",
        "Empacote procedimentos para reutilização. Revise instruções e scripts de terceiros antes de habilitar.",
        "Pesquise e trabalhe com arquivos e comandos usando apenas as ferramentas autorizadas.",
        "Delegue etapas ou agende tarefas. Limite custo e permissões de atividades sem supervisão.",
        "Configure o Gateway e as credenciais de cada canal; o Atlas não conecta suas contas automaticamente.",
        "Escolha os modelos disponíveis no seu provedor. Recursos e preços variam por serviço.",
      ][i] ?? feature}</T></p></article>)}</div></section>
      <section className="space-y-4"><div className="flex items-center gap-2"><Terminal className="h-5 w-5 text-primary" /><h2 className="font-display text-xl font-semibold"><T>Instalação passo a passo</T></h2></div>
        <p className="text-sm text-muted-foreground"><T>Alternativa sem terminal: baixe o pacote desktop para Windows ou macOS no site oficial. No Linux, macOS ou WSL2, o instalador por código exige Git, curl, tar e utilitários SHA-256; ele prepara as dependências gerenciadas. Algumas ferramentas exigem bibliotecas do sistema.</T></p>
        <p className="text-sm text-destructive"><T>Os comandos abaixo executam código remoto no seu computador. Leia o script oficial antes de executar e comece em um ambiente de teste, sem arquivos sensíveis.</T></p>
        <div className="grid gap-4 md:grid-cols-2">{hermesInstall.map((step, i) => <article key={step.title} className="min-w-0 rounded-lg border border-border bg-card p-4"><div className="flex items-center justify-between gap-2"><h3 className="font-semibold"><T>{step.title}</T></h3><Button variant="ghost" size="icon" aria-label={copyLabel} title={copyLabel} onClick={() => copy(step.code, i)}>{copied === i ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}</Button></div><pre dir="ltr" data-no-translate className="my-3 overflow-x-auto rounded-md bg-muted p-3 text-xs leading-relaxed"><code>{step.code}</code></pre><p className="text-sm leading-relaxed text-muted-foreground"><T>{step.note}</T></p></article>)}</div>
        <a className="inline-flex items-center gap-2 text-sm text-primary hover:underline" href={hermesSources.installation} target="_blank" rel="noopener noreferrer"><T>Requisitos e instalação oficial</T><ExternalLink className="h-4 w-4" /></a>
      </section>
      <section className="space-y-4"><h2 className="font-display text-xl font-semibold"><T>Skills e loops na prática</T></h2><p className="text-sm leading-relaxed text-muted-foreground"><T>Uma skill é um procedimento reutilizável; um loop é o ciclo de planejar, executar, observar e corrigir. A memória ajuda na continuidade, mas não garante que o agente aprenda corretamente ou conclua a tarefa sem revisão.</T></p><blockquote className="border-l-2 border-primary pl-4 text-sm leading-relaxed"><T>Pesquise as fontes oficiais deste tema, registre os links, proponha uma skill reutilizável e peça minha aprovação antes de salvar ou executar scripts. Valide o resultado; pare se faltar evidência, houver erro de acesso ou custo não autorizado. Não repita uma ação destrutiva.</T></blockquote><p className="text-xs text-muted-foreground"><T>Exemplo de pedido, não uma função instalada no Atlas. Supervisione cada ação e defina os critérios de parada.</T></p></section>
      <section className="grid gap-8 md:grid-cols-2"><div><h2 className="font-display text-xl font-semibold"><T>É gratuito?</T></h2><p className="mt-3 text-sm leading-relaxed text-muted-foreground"><T>O código do agente é aberto. Isso não significa uso ilimitado gratuito: modelos por API, assinaturas, pesquisa, ferramentas externas, servidores e consumo do computador podem custar. Consulte seu provedor e estabeleça um limite de gastos antes de agendar tarefas.</T></p></div><div><h2 className="flex items-center gap-2 font-display text-xl font-semibold"><ShieldCheck className="h-5 w-5 text-primary" /><T>Segurança e privacidade</T></h2><ul className="mt-3 space-y-2 text-sm text-muted-foreground">{["Autorize apenas ferramentas e canais necessários; não use a conta de administrador sem necessidade.", "Proteja chaves, arquivos e memória. Instalação local não impede envio de dados a modelos ou serviços externos.", "Use isolamento, cópias de segurança e aprovação humana para comandos, envios e alterações importantes.", "Revise skills e conteúdo da web: instruções maliciosas podem tentar induzir ações indevidas."].map(text => <li key={text}>• <T>{text}</T></li>)}</ul></div></section>
      <section className="space-y-3 border-t border-border pt-6"><h2 className="font-display text-lg font-semibold"><T>Fontes e próximos passos</T></h2><div className="flex flex-wrap gap-4 text-sm text-primary"><a href={hermesSources.github} target="_blank" rel="noopener noreferrer"><T>Repositório Nous Research</T> ↗</a><a href={hermesSources.security} target="_blank" rel="noopener noreferrer"><T>Guia oficial de segurança</T> ↗</a><Link to="/laboratorio"><T>Experimentar prompts no Sandbox</T> →</Link><Link to="/fundamentos"><T>Revisar conceitos de agentes</T> →</Link></div></section>
    </div>
  </div>;
}