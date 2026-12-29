import { useEffect, useState } from 'react';
import { ArrowLeft, Check, ExternalLink, MessageCircle } from 'lucide-react';
import { SOLUTIONS, type SolutionId } from '../data/catalog';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { ContactForm } from '../components/ContactForm';
import { AppLink } from '../components/RouterContext';
import { SeoHead } from '../components/SeoHead';
import { FaqAccordion, MediaFrame, ShareBar, SolutionMockDiagram } from '../components/SharedUI';

export function SolutionDetailPage({ solutionId }: { solutionId: SolutionId }) {
  const solution = SOLUTIONS.find((s) => s.id === solutionId) || SOLUTIONS[0];
  const [activeModuleId, setActiveModuleId] = useState(solution.moduleGroups[0].id);

  useEffect(() => {
    setActiveModuleId(solution.moduleGroups[0].id);
  }, [solution.id, solution.moduleGroups]);

  const activeModule =
    solution.moduleGroups.find((g) => g.id === activeModuleId) || solution.moduleGroups[0];

  const accentClasses =
    solution.accentKey === 'teal'
      ? {
          kicker: 'text-teal-800',
          primaryBtn: 'bg-teal-800 hover:bg-teal-900',
          check: 'text-teal-700',
          activeTab: 'bg-teal-800 text-white',
        }
      : solution.accentKey === 'amber'
      ? {
          kicker: 'text-amber-800',
          primaryBtn: 'bg-slate-900 hover:bg-slate-800',
          check: 'text-amber-700',
          activeTab: 'bg-slate-900 text-white',
        }
      : {
          kicker: 'text-blue-800',
          primaryBtn: 'bg-blue-700 hover:bg-blue-800',
          check: 'text-blue-700',
          activeTab: 'bg-blue-700 text-white',
        };

  return (
    <>
      <SeoHead
        title={solution.seo.title}
        description={solution.seo.description}
        path={solution.slug}
        faqs={solution.faqs}
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: 'Soluções', path: '/solucoes' },
          { name: solution.name, path: solution.slug },
        ]}
        softwareSchema={{
          name: solution.name,
          description: solution.seo.description,
          applicationCategory: solution.seo.applicationCategory,
        }}
      />

      {/* Hero */}
      <section className="bg-white border-b border-slate-200 py-14 md:py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <AppLink
            to="/solucoes"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Todas as soluções
          </AppLink>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className={`text-sm font-medium ${accentClasses.kicker}`}>
                {solution.categoryLabel} · {solution.ownershipLabel}
              </p>
              <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-slate-950 leading-[1.08]">
                {solution.name}
              </h1>
              <p className="mt-4 text-xl font-medium text-slate-800 leading-snug">
                {solution.heroTitle}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                {solution.heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                {solution.externalLinks?.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap min-h-[44px] ${
                      link.variant === 'primary'
                        ? `text-white ${accentClasses.primaryBtn}`
                        : 'text-slate-900 border border-slate-300 bg-white hover:bg-slate-50'
                    }`}
                  >
                    {link.label}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ))}

                <a
                  href="#solicitar-demonstracao"
                  className={`inline-flex items-center justify-center px-5 py-3 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap min-h-[44px] ${
                    !solution.externalLinks || solution.externalLinks.length === 0
                      ? `text-white ${accentClasses.primaryBtn}`
                      : 'text-slate-900 border border-slate-300 bg-white hover:bg-slate-50'
                  }`}
                >
                  {solution.primaryCtaLabel}
                </a>
              </div>

              <div className="mt-6">
                <ShareBar title={solution.name} />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <MediaFrame
                src={solution.image.src}
                alt={solution.image.alt}
                className="aspect-[4/3] rounded-2xl border border-slate-200"
                priority
              />
              <SolutionMockDiagram solutionId={solution.id} />
            </div>
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-slate-950">
              Benefícios práticos para a operação
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Mais do que uma lista de módulos: veja o que muda na rotina da equipe e da gestão.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {solution.outcomes.map((outcome, idx) => (
              <div
                key={outcome.title}
                className="rounded-xl border border-slate-200 bg-white p-7"
              >
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="mt-2 text-xl font-bold text-slate-900">{outcome.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
                  {outcome.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Modules Tabs */}
      <section className="py-20 px-6 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-slate-950">
              Principais recursos e áreas
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Selecione uma área para explorar as funcionalidades disponíveis.
            </p>
          </div>

          <div
            role="tablist"
            aria-label={`Áreas do ${solution.name}`}
            className="mt-8 flex flex-wrap gap-2 p-1.5 bg-slate-100 rounded-xl w-fit max-w-full"
          >
            {solution.moduleGroups.map((group) => {
              const active = group.id === activeModule.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveModuleId(group.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[40px] ${
                    active
                      ? accentClasses.activeTab
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  {group.title}
                </button>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4">
              <h3 className="text-2xl font-bold text-slate-950">{activeModule.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                {activeModule.summary}
              </p>
              <div className="mt-6 pt-6 border-t border-slate-200">
                <div className="text-xs font-semibold text-slate-700 mb-2">Público-alvo</div>
                <ul className="space-y-1.5 text-sm text-slate-600">
                  {solution.targetAudience.map((aud) => (
                    <li key={aud}>· {aud}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 content-start">
              {activeModule.items.map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-slate-200 bg-white p-4 flex items-start gap-3"
                >
                  <Check className={`w-4 h-4 shrink-0 mt-1 ${accentClasses.check}`} />
                  <span className="text-sm font-medium text-slate-800">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 mb-8">
            Perguntas frequentes sobre o {solution.name}
          </h2>
          <FaqAccordion items={solution.faqs} />
        </div>
      </section>

      {/* Demo Capture Form */}
      <section
        id="solicitar-demonstracao"
        className="py-20 px-6 bg-white border-t border-slate-200"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className={`text-sm font-medium ${accentClasses.kicker}`}>Demonstração guiada</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
              {solution.primaryCtaLabel}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
              Preencha o formulário ao lado para agendar uma conversa objetiva sobre o{' '}
              <strong>{solution.name}</strong> ou falar diretamente com a equipe da Beaver pelo
              WhatsApp.
            </p>
            <div className="mt-6">
              <a
                href={buildWhatsAppUrl(
                  `Olá! Gostaria de conhecer melhor o ${solution.name} e agendar uma demonstração.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-900"
              >
                <MessageCircle className="w-4 h-4" />
                Conversar agora pelo WhatsApp →
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ContactForm
              defaultSubject={solution.contactSubject}
              origin={`pagina-${solution.id}`}
              submitLabel={solution.primaryCtaLabel}
              messagePlaceholder={`Conte brevemente sobre sua operação e o que deseja ver no ${solution.name}.`}
            />
          </div>
        </div>
      </section>
    </>
  );
}
