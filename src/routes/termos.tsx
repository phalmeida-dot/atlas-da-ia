import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { FileText, AlertTriangle, Scale, Sparkles } from "lucide-react";
import { APP_REPO_URL } from "@/lib/site-info";

export const Route = createFileRoute("/termos")({
  head: () => ({
    meta: [
      { title: "Termos de Uso — Atlas da IA" },
      { name: "description", content: "Termos de Uso do Atlas da IA: regras, limites de responsabilidade e propriedade intelectual." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
      { property: "og:title", content: "Termos de Uso — Atlas da IA" },
      { property: "og:description", content: "Regras de uso, disclaimers de IA e propriedade intelectual do Atlas da IA." },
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
        eyebrow="Jurídico"
        title="Termos de Uso"
        description="Última atualização: 11 de novembro de 2026. Ao utilizar o Atlas da IA você concorda com os termos abaixo."
      />
      <div className="mx-auto max-w-3xl space-y-4 px-6 py-8">
        <Section icon={FileText} title="1. Objeto">
          <p>O Atlas da IA é um hub educacional gratuito e independente sobre inteligência artificial, que reúne conteúdos, catálogos, comparadores, trilhas, glossários e um chat tutor experimental. O serviço é oferecido "como está", em caráter informativo, sem garantia de exaustividade ou atualidade absoluta.</p>
          <p>O Atlas é <strong className="text-foreground">adequado para todas as idades</strong> e pode ser usado em escolas. Por isso, o catálogo não inclui ferramentas voltadas a conteúdo adulto, sexual ou "sem censura", nem serviços de namoro ou companhia romântica virtual. Se encontrar algo com esse viés, avise por meio de uma issue no <a href={APP_REPO_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline">repositório aberto no GitHub</a> para remoção imediata.</p>
          <p>Fichas do catálogo levam a sites de terceiros, que têm termos e idade mínima próprios. Professores e responsáveis devem conferir essas regras antes de indicar uma ferramenta a menores de idade.</p>
        </Section>

        <Section icon={AlertTriangle} title="2. Uso aceitável">
          <p>Você concorda em não utilizar a plataforma para: (i) inserir dados pessoais sensíveis ou de terceiros sem base legal; (ii) fins ilícitos, discriminatórios, fraudulentos ou que violem direitos de terceiros; (iii) tentar contornar limites técnicos, sobrecarregar a infraestrutura ou extrair dados em massa sem autorização; (iv) publicar conteúdo ofensivo no contador de visitantes ou em qualquer canal aberto à comunidade.</p>
        </Section>

        <Section icon={Sparkles} title="3. Conteúdo gerado por IA">
          <p>O <strong className="text-foreground">Chat Tutor</strong> desta versão responde com trechos do próprio acervo, sem um modelo externo. Descrições do catálogo dinâmico e benchmarks vieram de um retrato gravado no aplicativo e <strong className="text-foreground">não se atualizam sozinhos</strong>. Esse conteúdo pode conter erros, imprecisões ou desatualizações.</p>
          <p>O Atlas <strong className="text-foreground">não substitui aconselhamento jurídico, médico, financeiro, contábil, psicológico ou profissional</strong> de qualquer natureza. Decisões tomadas com base no conteúdo são de responsabilidade exclusiva do usuário.</p>
        </Section>

        <Section icon={Scale} title="4. Propriedade intelectual e marcas de terceiros">
          <p>O código desta edição local é disponibilizado sob a licença MIT. Logos, nomes comerciais e marcas registradas de empresas mencionadas (OpenAI, Google, Anthropic, Meta, Microsoft, xAI, Mistral, entre outras) pertencem aos respectivos titulares e são citados em caráter <strong className="text-foreground">nominativo e descritivo</strong>, sem qualquer sugestão de parceria, endosso ou afiliação.</p>
          <p>As fichas usam a inicial do nome em vez de buscar ícones num serviço externo. Caso seja titular de uma marca aqui referenciada e deseje retificação ou remoção, abra uma issue no <a href={APP_REPO_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline">repositório aberto no GitHub</a>.</p>
        </Section>

        <Section icon={Scale} title="5. Limitação de responsabilidade">
          <p>Na máxima extensão permitida pela legislação aplicável, o Atlas da IA não se responsabiliza por danos diretos, indiretos, lucros cessantes, perda de dados ou prejuízos decorrentes do uso ou da impossibilidade de uso do serviço, de conteúdos gerados por IA, de links externos ou de integrações com terceiros.</p>
        </Section>

        <Section icon={FileText} title="6. Alterações e foro">
          <p>Estes termos podem ser atualizados a qualquer momento, com aviso na própria página. O uso continuado após a publicação implica aceitação da nova versão. Fica eleito o foro da Comarca do domicílio do usuário, no Brasil, para dirimir eventuais controvérsias, observada a legislação brasileira, em especial a Lei nº 13.709/2018 (LGPD) e o Marco Civil da Internet (Lei nº 12.965/2014).</p>
        </Section>
      </div>
    </div>
  );
}
