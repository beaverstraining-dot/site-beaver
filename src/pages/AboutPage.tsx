import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG, SITE_MEDIA } from '../data/siteConfig';
import { AppLink } from '../components/RouterContext';
import { SeoHead } from '../components/SeoHead';
import { CtaBand, MediaFrame, ShareBar } from '../components/SharedUI';

const PILLARS = [
  {
    index: '01',
    title: 'Tecnologia aplicada ao negócio',
    description:
      'Cada recomendação parte do processo real da empresa — nunca da venda isolada de ferramentas sem aderência operacional.',
  },
  {
    index: '02',
    title: 'Produtos próprios e soluções consolidadas',
    description:
      'Desenvolvemos software próprio (NexClin), comercializamos nossa plataforma ERP em nuvem e atuamos como parceiro autorizado CPlug.',
  },
  {
    index: '03',
    title: 'Consultoria, dados e automação',
    description:
      'Estruturamos integrações, APIs, dashboards em Power BI e rotinas de automação que eliminam tarefas manuais recorrentes.',
  },
  {
    index: '04',
    title: 'Capacitação para adoção real',
    description:
      'Treinamos equipes em sistemas de gestão, Excel, Power Query, VBA e BI para que a tecnologia seja usada em seu potencial máximo.',
  },
];

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="Quem Somos – Beaver Soluções em Tecnologia"
        description="Conheça a Beaver Soluções em Tecnologia: atuação desde 2017 em gestão empresarial, desenvolvimento de software, consultoria em TI, BI e treinamentos."
        path="/quem-somos"
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: 'Quem Somos', path: '/quem-somos' },
        ]}
      />

      <section className="bg-white border-b border-slate-200 py-16 md:py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-blue-700">
              Quem Somos · Desde {SITE_CONFIG.foundedYear}
            </p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-slate-950 leading-[1.1]">
              Transformamos tecnologia em resultados práticos para empresas.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-slate-600">
              A <strong>{SITE_CONFIG.brandName}</strong> nasceu com o propósito de aproximar gestão
              empresarial, tecnologia da informação e capacitação profissional. Com atuação
              empresarial documentada desde {SITE_CONFIG.foundedYear} e base em{' '}
              {SITE_CONFIG.contact.cityState}, apoiamos empresas de diferentes portes e segmentos no
              Brasil.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Ao longo dessa trajetória, consolidamos uma atuação multidisciplinar que une
              implantação de sistemas de gestão, automação comercial, desenvolvimento de produto
              próprio (NexClin), consultoria em TI, inteligência de dados e treinamentos
              corporativos.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <AppLink
                to="/solucoes"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors min-h-[44px]"
              >
                Explorar soluções
                <ArrowRight className="w-4 h-4" />
              </AppLink>
              <ShareBar title="Quem Somos" />
            </div>
          </div>

          <div className="lg:col-span-6">
            <MediaFrame
              src={SITE_MEDIA.teamInstitutional.src}
              alt={SITE_MEDIA.teamInstitutional.alt}
              className="aspect-[11/10] rounded-2xl border border-slate-200"
              imgClassName="object-top"
              priority
            />
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-slate-950">
              Nossa forma de atuar
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Princípios que guiam cada projeto, implantação ou treinamento conduzido pela Beaver.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="rounded-xl border border-slate-200 bg-white p-8"
              >
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {pillar.index}.
                </span>
                <h3 className="mt-2 text-xl font-bold text-slate-900">{pillar.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4">
            <MediaFrame
              src={SITE_MEDIA.leaderCadu.src}
              alt={SITE_MEDIA.leaderCadu.alt}
              className="aspect-[3/4] max-w-sm rounded-2xl border border-slate-200"
              imgClassName="object-top"
            />
          </div>
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-blue-700">Liderança</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
              Eduardo Castor
            </h2>
            <p className="mt-1.5 text-base font-semibold text-slate-800">
              Fundador e Diretor de Tecnologia da Beaver Soluções em Tecnologia.
            </p>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600 max-w-2xl">
              <p>
                Profissional de Tecnologia da Informação com mais de 30 anos de experiência, graduado
                em Banco de Dados, com sólida atuação em gestão de TI, desenvolvimento de sistemas,
                consultoria tecnológica e transformação digital.
              </p>
              <p>
                Possui experiência em bancos de dados, automação de processos, desenvolvimento de
                soluções empresariais, Excel, Power Query, Power BI e criação de dashboards e
                ferramentas de apoio à gestão.
              </p>
              <p>
                À frente da Beaver Soluções em Tecnologia, trabalha no desenvolvimento e na
                implantação de soluções que conectam tecnologia e negócios, ajudando empresas a
                otimizar processos, melhorar sua gestão e alcançar melhores resultados.
              </p>
            </div>
            <div className="mt-6">
              <AppLink
                to="/contato?assunto=consultoria-ti&origem=sobre-lideranca"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors min-h-[44px]"
              >
                Conversar com a Beaver
                <ArrowRight className="w-4 h-4" />
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-slate-50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-200">
          <div className="md:pr-6">
            <div className="text-xs font-medium text-slate-500">Razão social</div>
            <div className="mt-1 text-base font-semibold text-slate-900">
              {SITE_CONFIG.legalName}
            </div>
            <div className="mt-1 text-sm text-slate-600 tabular-nums">CNPJ {SITE_CONFIG.cnpj}</div>
          </div>
          <div className="pt-6 md:pt-0 md:px-6">
            <div className="text-xs font-medium text-slate-500">Base institucional</div>
            <div className="mt-1 text-base font-semibold text-slate-900">
              {SITE_CONFIG.contact.cityState}
            </div>
            <div className="mt-1 text-sm text-slate-600">
              Atendimento presencial e remoto em todo o Brasil
            </div>
          </div>
          <div className="pt-6 md:pt-0 md:pl-6">
            <div className="text-xs font-medium text-slate-500">Atuação integrada</div>
            <div className="mt-1 text-base font-semibold text-slate-900">
              Desde {SITE_CONFIG.foundedYear}
            </div>
            <div className="mt-1 text-sm text-slate-600">
              Sistemas · Consultoria · Software · Treinamentos
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
