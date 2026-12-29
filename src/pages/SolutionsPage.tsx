import { ArrowRight, ExternalLink } from 'lucide-react';
import { COMPARISON_ROWS, SOLUTIONS } from '../data/catalog';
import { AppLink } from '../components/RouterContext';
import { SeoHead } from '../components/SeoHead';
import { CtaBand, MediaFrame } from '../components/SharedUI';

export function SolutionsPage() {
  return (
    <>
      <SeoHead
        title="Soluções – ERP Beaver, CPlug e NexClin"
        description="Conheça os três pilares de software da Beaver: ERP Beaver para gestão empresarial, CPlug para automação comercial e NexClin para clínicas e saúde."
        path="/solucoes"
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: 'Soluções', path: '/solucoes' },
        ]}
      />

      <section className="bg-white border-b border-slate-200 py-16 md:py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-blue-700">Portfólio de Sistemas</p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-slate-950 leading-[1.1]">
              Cada operação pede uma plataforma específica.
            </h1>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-slate-600">
              Apresentamos com transparência a origem e o foco de cada sistema: nossa plataforma ERP
              sob marca própria, a automação comercial CPlug por parceria oficial e o NexClin,
              desenvolvido integralmente pela equipe Beaver.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SOLUTIONS.map((solution) => {
            const accentText =
              solution.accentKey === 'teal'
                ? 'text-teal-800'
                : solution.accentKey === 'amber'
                ? 'text-amber-800'
                : 'text-blue-800';
            const btnClass =
              solution.accentKey === 'teal'
                ? 'bg-teal-800 hover:bg-teal-900'
                : solution.accentKey === 'amber'
                ? 'bg-slate-900 hover:bg-slate-800'
                : 'bg-blue-700 hover:bg-blue-800';

            return (
              <article
                key={solution.id}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col"
              >
                <MediaFrame
                  src={solution.image.src}
                  alt={solution.image.alt}
                  className="aspect-[4/3] w-full"
                />
                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <p className={`text-xs font-medium ${accentText}`}>
                      {solution.categoryLabel} · {solution.ownershipLabel}
                    </p>
                    <h2 className="mt-2 text-2xl font-bold text-slate-950">{solution.name}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {solution.shortTagline}
                    </p>

                    <div className="mt-5 pt-5 border-t border-slate-100">
                      <div className="text-xs font-semibold text-slate-800 mb-2">Indicada para</div>
                      <ul className="space-y-1.5 text-sm text-slate-600">
                        {solution.targetAudience.slice(0, 3).map((audience) => (
                          <li key={audience}>· {audience}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-2.5">
                    <AppLink
                      to={solution.slug}
                      className={`inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white rounded-lg transition-colors min-h-[44px] ${btnClass}`}
                    >
                      Ver detalhes completos
                      <ArrowRight className="w-4 h-4" />
                    </AppLink>
                    {solution.externalLinks && solution.externalLinks[0] && (
                      <a
                        href={solution.externalLinks[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors min-h-[42px]"
                      >
                        {solution.externalLinks[0].label}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Comparison Matrix */}
      <section className="py-20 px-6 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-slate-950">
              Comparativo rápido entre as plataformas
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Entenda rapidamente o papel de cada solução para escolher o melhor caminho.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-sm border-collapse min-w-[680px]">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="py-4 px-5 font-semibold text-slate-900">Critério</th>
                  <th className="py-4 px-5 font-semibold text-blue-800">ERP Beaver</th>
                  <th className="py-4 px-5 font-semibold text-amber-800">CPlug</th>
                  <th className="py-4 px-5 font-semibold text-teal-800">NexClin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-4 px-5 font-medium text-slate-900">{row.feature}</td>
                    <td className="py-4 px-5 text-slate-600">{row.erp}</td>
                    <td className="py-4 px-5 text-slate-600">{row.cplug}</td>
                    <td className="py-4 px-5 text-slate-600">{row.nexclin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBand
        title="Não tem certeza de qual sistema se encaixa melhor?"
        description="Nossa equipe faz uma conversa diagnóstica objetiva para recomendar a solução mais adequada ao porte e à rotina da sua operação."
        primaryLabel="Solicitar diagnóstico"
      />
    </>
  );
}
