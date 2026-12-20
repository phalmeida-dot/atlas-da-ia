import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { ShieldCheck, Database, Cookie, Globe2, UserCheck, Mail, Server } from "lucide-react";
import { APP_REPO_URL } from "@/lib/site-info";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Política de Privacidade — Atlas da IA" },
      { name: "description", content: "Como o Atlas da IA coleta, utiliza e protege seus dados, em conformidade com a LGPD." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
      { property: "og:title", content: "Política de Privacidade — Atlas da IA" },
      { property: "og:description", content: "Tratamento de dados, cookies, direitos do titular e transferência internacional no Atlas da IA." },
    ],
  }),
  component: Page,
});

function Section({ icon: Icon, title, children }: { icon: any; title: string; children: React.ReactNode }) {
  return (
    <section className="glass rounded-2xl border border-border p-5">
      <div className="flex items-center gap-2">
        <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary text-primary-foreground">
          <Icon className="h-4 w-4" />
        </div>
        <h2 className="font-display text-lg font-semibold">{title}</h2>
      </div>
      <div className="mt-3 space-y-2 text-sm text-muted-foreground leading-relaxed">{children}</div>
    </section>
  );
}

function Page() {
  return (
    <div>
      <PageHeader
        eyebrow="LGPD · Lei 13.709/2018"
        title="Política de Privacidade"
        description="Última atualização: 17 de dezembro de 2026. Esta política descreve o aplicativo local do Atlas da IA, que roda no seu dispositivo."
      />
      <div className="mx-auto max-w-3xl space-y-4 px-6 py-8">
        <Section icon={ShieldCheck} title="1. Quem somos e papel sob a LGPD">
          <p>O Atlas da IA é um hub educacional independente sobre inteligência artificial, nesta versão distribuído como aplicativo que roda no seu dispositivo. Para fins da LGPD, quem mantém o projeto atua como <strong className="text-foreground">controlador</strong> apenas do contato que você nos enviar por e-mail. O uso do aplicativo em si não envia dados a um servidor nosso.</p>
        </Section>

        <Section icon={Database} title="2. Dados coletados e finalidades">
          <ul className="list-disc space-y-1 pl-5">
            <li><strong className="text-foreground">Visitas neste dispositivo</strong> — data e hora de aberturas do aplicativo, guardadas só localmente. Não há contador público nem endereço IP.</li>
            <li><strong className="text-foreground">Preferências locais</strong> (tema, idioma, modo leve, favoritos, progresso, nome do perfil) — armazenadas exclusivamente no seu dispositivo via <code>localStorage</code>.</li>
            <li><strong className="text-foreground">Tutor</strong> — a pergunta é respondida com o texto que já está no aplicativo. Ela não é enviada a um modelo de IA.</li>
            <li><strong className="text-foreground">Links externos</strong> — fichas, notícias e vídeos podem abrir o site original. Aí vale a política de quem recebe a visita, e só se você tiver internet.</li>
          </ul>
          <p>Não solicitamos CPF, telefone, dados financeiros, biométricos ou de saúde. Não vendemos dados a terceiros.</p>
        </Section>

        <Section icon={Cookie} title="3. Cookies e armazenamento local">
          <p>Utilizamos apenas armazenamento local (<code>localStorage</code>) estritamente necessário ao funcionamento da aplicação: preferências de tema, idioma, modo leve, status do onboarding e dados anônimos de sessão. Não usamos cookies de rastreamento publicitário nem trackers de terceiros para marketing.</p>
        </Section>

        <Section icon={Server} title="4. Serviços de terceiros (operadores)">
          <p>O aplicativo não depende de hospedagem, banco, fontes remotas nem de um gateway de IA para abrir. Nenhum serviço de terceiros, banco externo ou login obrigatório recebe dados desta versão.</p>
          <ul className="list-disc space-y-1 pl-5">
            <li><strong className="text-foreground">Sites de terceiros</strong> — só se você abrir um link de ficha, notícia ou vídeo. O YouTube, quando o link existe, abre fora do aplicativo.</li>
            <li><strong className="text-foreground">Imagens que não vieram no pacote</strong> — alguns retratos da linha do tempo ainda apontam para a Wikimedia. Se a rede estiver desligada, a imagem simplesmente não aparece.</li>
          </ul>
        </Section>

        <Section icon={Globe2} title="5. Transferência internacional de dados">
          <p>O uso do aplicativo no dispositivo não transfere seus favoritos, perguntas ou perfil para fora do aparelho. Uma transferência internacional só acontece se você mesmo abrir um site de terceiro.</p>
        </Section>

        <Section icon={UserCheck} title="6. Seus direitos como titular (Art. 18)">
          <p>Você pode, a qualquer momento, solicitar: confirmação de tratamento; acesso aos dados; correção; anonimização, bloqueio ou eliminação; portabilidade; informação sobre compartilhamentos; revogação de consentimento; e revisão de decisões automatizadas (Art. 20).</p>
          <p>Como a maior parte dos dados está no seu próprio dispositivo, você pode limpá-los a qualquer momento esvaziando o armazenamento do navegador. Para os demais, utilize o canal de contato abaixo.</p>
        </Section>

        <Section icon={Mail} title="7. Encarregado (DPO) e contato">
          <p>Pedidos relacionados a privacidade, exercício de direitos da LGPD, retificação de informações sobre empresas/marcas mencionadas ou denúncia de incidentes devem ser registrados via issue no <a href={APP_REPO_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline">repositório aberto no GitHub</a>. Responderemos em prazo razoável, observados os limites de um projeto educacional gratuito.</p>
        </Section>

        <Section icon={ShieldCheck} title="8. Segurança">
          <p>Os dados de uso ficam no aparelho. Uma cópia em arquivo JSON só sai de lá se você a baixar. O acervo embutido passa pelo mesmo filtro familiar do catálogo. Nenhum sistema é 100% seguro; em caso de incidente relevante no canal de contato, comunicaremos a ANPD e os titulares afetados nos termos da Resolução CD/ANPD nº 15/2024.</p>
        </Section>
      </div>
    </div>
  );
}
