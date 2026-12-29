import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SEGMENTS, SOLUTIONS } from '../data/catalog';
import { AppLink } from '../components/RouterContext';
import { SeoHead } from '../components/SeoHead';
import { CtaBand } from '../components/SharedUI';

export function SegmentsPage() {
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleSegments =
    selectedId === 'all' ? SEGMENTS : SEGMENTS.filter((s) => s.id === selectedId);

  return (
    <>
      <SeoHead
        title="Segmentos Atendidos – Beaver Soluções em Tecnologia"
        description="Veja quais soluções Beaver (ERP Beaver, CPlug, NexClin, BI e automação) melhor atendem varejo, distribuidoras, restaurantes, clínicas, serviços e PMEs."
        path="/segmentos"
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: 'Segmentos Atendidos', path: '/segmentos' },
        ]}
      />

      <section className="bg-white border-b border-slate-200 py-16 md:py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-blue-700">Segmentos Atendidos</p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-slate-950 leading-[1.1]">
              Cada setor enfrenta gargalos próprios. Nossa entrega acompanha isso.
            </h1>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-slate-600">
              Filtre pelo seu segmento para ver a combinação recomendada de plataforma e serviços da
              Beaver.
            </p>
          </div>

          <div
            className="mt-10 flex flex-wrap gap-2 p-1.5 bg-slate-100 rounded-xl w-fit max-w-full"
            role="tablist"
            aria-label="Filtrar por segmento"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedId === 'all'}
              onClick={() => setSelectedId('all')}
              className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[38px] ${
                selectedId === 'all'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Todos os segmentos
            </button>
            {SEGMENTS.map((segment) => {
              const active = selectedId === segment.id;
              return (
                <button
                  key={segment.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(segment.id)}
                  className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[38px] ${
                    active
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {segment.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleSegments.map((segment) => {
            const matchedSolutions = segment.recommendedSolutions
              .map((id) => SOLUTIONS.find((s) => s.id === id))
              .filter((s): s is (typeof SOLUTIONS)[number] => Boolean(s));

            return (
              <article
                key={segment.id}
                className="rounded-xl border border-slate-200 bg-white p-8 flex flex-col justify-between"
              >
                <div>
                  <h2 className="text-2xl font-bold text-slate-950">{segment.name}</h2>
                  <p className="mt-2 text-sm font-medium text-slate-500">
                    Desafio típico: {segment.challenge}
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                    {segment.summary}
                  </p>

                  <div className="mt-6 pt-5 border-t border-slate-100">
                    <div className="text-xs font-semibold text-slate-800 mb-2">
                      Serviços complementares
                    </div>
                    <p className="text-sm text-slate-600">
                      {segment.recommendedServices.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {matchedSolutions.map((sol) => (
                    <AppLink
                      key={sol.id}
                      to={sol.slug}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap min-h-[40px]"
                    >
                      Conhecer {sol.name}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </AppLink>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CtaBand
        title="Seu segmento não está listado acima?"
        description="Atendemos empresas com fluxos específicos por meio de consultoria, integrações e desenvolvimento sob medida."
      />
    </>
  );
}
