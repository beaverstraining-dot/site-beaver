import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import { SEGMENTS, SERVICES, SOLUTIONS } from '../data/catalog';
import { buildWhatsAppUrl, SITE_CONFIG, SITE_MEDIA } from '../data/siteConfig';
import { AppLink } from '../components/RouterContext';
import { SeoHead } from '../components/SeoHead';
import { CtaBand, MediaFrame, SolutionMockDiagram } from '../components/SharedUI';

export function HomePage() {
  const erp = SOLUTIONS.find((s) => s.id === 'erp-beaver')!;
  const cplug = SOLUTIONS.find((s) => s.id === 'cplug')!;
  const nexclin = SOLUTIONS.find((s) => s.id === 'nexclin')!;

  return (
    <>
      <SeoHead
        title="Beaver Soluções em Tecnologia – Gestão, Automação e Software"
        description="Da gestão empresarial à automação de processos: ERP Beaver, CPlug, NexClin, consultoria em TI, BI, desenvolvimento e treinamentos corporativos."
        path="/"
      />

      {/* Hero Section */}
      <section className="relative bg-[#0B1220] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={SITE_MEDIA.heroInstitutional.src}
            alt={SITE_MEDIA.heroInstitutional.alt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B1220] via-[#0B1220]/90 to-[#0B1220]/55"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32 lg:py-36">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-blue-300 tracking-wide">
              Beaver Soluções em Tecnologia · Desde {SITE_CONFIG.foundedYear}
            </p>
            <h1 className="mt-5 text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white">
              Seu negócio mais inteligente começa com a tecnologia certa.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300 max-w-2xl">
              Da gestão empresarial à automação de processos, oferecemos soluções tecnológicas para
              simplificar sua operação, aumentar sua produtividade e impulsionar seus resultados.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <AppLink
                to="/solucoes"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap shrink-0 min-h-[46px]"
              >
                Conheça nossas soluções
                <ArrowRight className="w-4 h-4" />
              </AppLink>
              <AppLink
                to="/contato"
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white border border-white/25 rounded-lg hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 min-h-[46px]"
              >
                Fale com um especialista
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      {/* Three Core Solution Pillars Strip */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-200">
          <div className="md:pr-8">
            <div className="text-xs font-medium text-slate-500">01 · Gestão Empresarial</div>
            <h2 className="mt-1.5 text-lg font-bold text-slate-900">ERP Beaver</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Controle financeiro, estoque, compras, fiscal, CRM e BI em nuvem sob a marca Beaver.
            </p>
          </div>
          <div className="pt-6 md:pt-0 md:px-8">
            <div className="text-xs font-medium text-slate-500">02 · Automação Comercial</div>
            <h2 className="mt-1.5 text-lg font-bold text-slate-900">CPlug</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              PDV ágil, mesas, comandas, cozinha (KDS) e delivery para alimentação e varejo.
            </p>
          </div>
          <div className="pt-6 md:pt-0 md:pl-8">
            <div className="text-xs font-medium text-slate-500">03 · Software Próprio</div>
            <h2 className="mt-1.5 text-lg font-bold text-slate-900">NexClin</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Plataforma SaaS desenvolvida pela Beaver para gestão de clínicas e profissionais de saúde.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Solutions — Asymmetric Editorial Showcase */}
      <section className="py-20 md:py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-700">Soluções em destaque</p>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-slate-950">
              Três frentes distintas para cada perfil de operação.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Trabalhamos com software próprio, plataforma ERP sob nossa marca e solução parceira de
              automação comercial — sempre indicando o que faz sentido real para o seu negócio.
            </p>
          </div>

          {/* Highlight 1: NexClin (Proprietary Software) */}
          <div className="mt-14 rounded-2xl border border-slate-200 bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 p-8 md:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-teal-800">
                  Produto próprio · Desenvolvido pela Beaver
                </p>
                <h3 className="mt-2 text-2xl md:text-3xl font-bold tracking-tight text-slate-950">
                  {nexclin.name}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                  {nexclin.heroDescription}
                </p>
                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                  {[
                    'Cadastro de pacientes e profissionais',
                    'Especialidades e serviços',
                    'Agenda multiprofissional inteligente',
                    'Integração com Google Calendar',
                    'Automação administrativa',
                    'Permissões e conformidade LGPD',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <AppLink
                  to={nexclin.slug}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-800 rounded-lg hover:bg-teal-900 transition-colors whitespace-nowrap min-h-[42px]"
                >
                  Conheça o NexClin
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
                <a
                  href={SITE_CONFIG.links.nexclinApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-slate-800 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap min-h-[42px]"
                >
                  Acesse a plataforma
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-6 min-h-[280px]">
              <MediaFrame
                src={nexclin.image.src}
                alt={nexclin.image.alt}
                className="w-full h-full"
              />
            </div>
          </div>

          {/* Highlight 2 & 3: ERP Beaver + CPlug */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <article className="rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col">
              <MediaFrame
                src={erp.image.src}
                alt={erp.image.alt}
                className="aspect-[16/10] w-full"
              />
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-blue-800">
                    Gestão empresarial · Marca Beaver
                  </p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
                    {erp.name}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                    Reúna financeiro, vendas, estoque, compras, fiscal completo (incluindo
                    adequação a IBS e CBS), PDV offline, CRM, loja virtual, BI e assistência de IA
                    em uma só plataforma.
                  </p>
                  <div className="mt-6">
                    <SolutionMockDiagram solutionId="erp-beaver" />
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <AppLink
                    to={erp.slug}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap min-h-[42px]"
                  >
                    Quero conhecer o ERP
                    <ArrowRight className="w-4 h-4" />
                  </AppLink>
                  <AppLink
                    to="/contato?assunto=erp-beaver&origem=home-erp"
                    className="text-sm font-semibold text-slate-700 hover:text-blue-700 transition-colors px-2 py-2 whitespace-nowrap"
                  >
                    Solicitar demonstração
                  </AppLink>
                </div>
              </div>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col">
              <MediaFrame
                src={cplug.image.src}
                alt={cplug.image.alt}
                className="aspect-[16/10] w-full"
              />
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-amber-800">
                    Automação comercial · Parceiro oficial
                  </p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
                    {cplug.name}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                    Ideal para restaurantes, bares, pizzarias, cafeterias, padarias, mercados e
                    distribuidoras que precisam de PDV ágil, mesas, comandas, delivery centralizado e
                    ficha técnica integrada.
                  </p>
                  <div className="mt-6">
                    <SolutionMockDiagram solutionId="cplug" />
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <AppLink
                    to={cplug.slug}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap min-h-[42px]"
                  >
                    Quero conhecer o CPlug
                    <ArrowRight className="w-4 h-4" />
                  </AppLink>
                  <a
                    href={SITE_CONFIG.links.cplugResale}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-800 hover:text-amber-900 transition-colors px-2 py-2 whitespace-nowrap"
                  >
                    Experimentar sistema
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Services Section — Numbered Editorial Grid with Consulting & BI visual */}
      <section className="py-20 md:py-24 px-6 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-blue-700">Além dos sistemas</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-slate-950">
                Consultoria, engenharia, dados e capacitação corporativa.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 max-w-2xl">
                Alinhamos indicadores financeiros, automação de processos e capacitação das equipes
                para que gestor e time joguem juntos com informações confiáveis.
              </p>
              <div className="mt-6">
                <AppLink
                  to="/servicos"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
                >
                  Ver todos os serviços
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
              </div>
            </div>
            <div className="lg:col-span-5">
              <MediaFrame
                src={SITE_MEDIA.consultingTraining.src}
                alt={SITE_MEDIA.consultingTraining.alt}
                className="aspect-[11/10] w-full rounded-2xl border border-slate-200"
                imgClassName="object-center"
              />
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 border-t border-slate-200 pt-10">
            {SERVICES.slice(0, 6).map((service) => (
              <div key={service.id} className="flex flex-col">
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {service.index}. {service.categoryLabel}
                </span>
                <h3 className="mt-2 text-lg font-bold text-slate-900">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentials, Team & Segments */}
      <section className="py-20 px-6 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-blue-700">Por que a Beaver</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                Experiência prática em gestão e tecnologia desde {SITE_CONFIG.foundedYear}.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                Não entregamos apenas uma licença de software. Combinamos conhecimento empresarial,
                implantação orientada a processos, desenvolvimento próprio, automação e treinamento
                para que a tecnologia gere retorno no dia a dia da equipe.
              </p>
            </div>
            <MediaFrame
              src={SITE_MEDIA.teamInstitutional.src}
              alt={SITE_MEDIA.teamInstitutional.alt}
              className="aspect-[11/10] w-full rounded-2xl border border-slate-200"
              imgClassName="object-top"
            />
            <div className="flex flex-wrap gap-4">
              <AppLink
                to="/quem-somos"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                Conhecer nossa história
                <ArrowRight className="w-4 h-4" />
              </AppLink>
              <AppLink
                to="/treinamentos"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-950"
              >
                Ver treinamentos corporativos
                <ArrowRight className="w-4 h-4" />
              </AppLink>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SEGMENTS.slice(0, 6).map((segment) => (
              <AppLink
                key={segment.id}
                to="/segmentos"
                className="rounded-xl border border-slate-200 bg-white p-5 hover:border-blue-300 transition-colors flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base font-bold text-slate-900">{segment.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {segment.challenge}
                  </p>
                </div>
                <span className="mt-4 text-xs font-medium text-blue-700">
                  Ver solução recomendada →
                </span>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Projects Bridge */}
      <section className="py-16 px-6 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-slate-500">Clientes e Projetos</p>
            <h2 className="mt-2 text-2xl md:text-3xl font-bold tracking-tight text-slate-950">
              Compromisso com transparência e confidencialidade.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              Divulgamos publicamente apenas projetos e clientes com autorização formal. Conheça
              como estruturamos implantações, projetos de automação e capacitações empresariais.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <AppLink
              to="/clientes-e-projetos"
              className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-slate-900 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap min-h-[44px]"
            >
              Ver portfólio e critérios
            </AppLink>
            <a
              href={buildWhatsAppUrl(
                'Olá! Gostaria de entender como a Beaver pode ajudar minha empresa.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors whitespace-nowrap min-h-[44px]"
            >
              Solicitar apresentação
            </a>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
