import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/catalog';
import { SITE_MEDIA } from '../data/siteConfig';
import { AppLink } from '../components/RouterContext';
import { SeoHead } from '../components/SeoHead';
import { CtaBand, MediaFrame } from '../components/SharedUI';

const CATEGORIES: { id: 'all' | ServiceItem['category']; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'consultoria', label: 'Consultoria' },
  { id: 'dados-automacao', label: 'Dados e BI' },
  { id: 'desenvolvimento', label: 'Desenvolvimento' },
  { id: 'suporte', label: 'Suporte' },
];

export function ServicesPage() {
  const [filter, setFilter] = useState<'all' | ServiceItem['category']>('all');

  const visibleServices =
    filter === 'all' ? SERVICES : SERVICES.filter((s) => s.category === filter);

  return (
    <>
      <SeoHead
        title="Serviços – Consultoria em TI, BI, Automação e Desenvolvimento"
        description="Consultoria em TI, implantação de sistemas, Power BI, Excel/Power Query/VBA, automação de processos, APIs, banco de dados e desenvolvimento sob medida."
        path="/servicos"
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: 'Serviços', path: '/servicos' },
        ]}
        serviceSchema={{
          name: 'Serviços de Tecnologia, BI e Automação Beaver',
          description:
            'Consultoria em TI, implantação de sistemas, Power BI, desenvolvimento sob medida, integrações e suporte técnico.',
        }}
      />

      <section className="bg-white border-b border-slate-200 py-16 md:py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-blue-700">Serviços Especializados</p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-slate-950 leading-[1.1]">
              Engenharia, consultoria e dados para destravar sua operação.
            </h1>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-slate-600">
              Além de comercializar sistemas e desenvolver software próprio, atuamos lado a lado
              com sua equipe resolvendo gargalos operacionais, integrações e inteligência gerencial.
            </p>

            <div
              className="mt-8 flex flex-wrap gap-1.5 p-1.5 bg-slate-100 rounded-xl w-fit max-w-full"
              role="tablist"
              aria-label="Filtrar serviços por categoria"
            >
            {CATEGORIES.map((cat) => {
              const active = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[40px] ${
                    active ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <MediaFrame
              src={SITE_MEDIA.consultingTraining.src}
              alt={SITE_MEDIA.consultingTraining.alt}
              className="aspect-[11/10] w-full rounded-2xl border border-slate-200"
              imgClassName="object-center"
              priority
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              className="rounded-xl border border-slate-200 bg-white p-7 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {service.index}. {service.categoryLabel}
                </span>
                <h2 className="mt-2 text-xl font-bold text-slate-950 leading-snug">
                  {service.title}
                </h2>
                <div className="mt-4 space-y-3 text-sm leading-relaxed">
                  <div>
                    <span className="font-semibold text-slate-800">Problema que resolve: </span>
                    <span className="text-slate-600">{service.problem}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800">Resultado esperado: </span>
                    <span className="text-slate-600">{service.outcome}</span>
                  </div>
                </div>
                <ul className="mt-5 pt-4 border-t border-slate-100 space-y-1.5 text-sm text-slate-600">
                  {service.deliverables.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
              </div>

              <AppLink
                to={`/contato?assunto=${service.contactSubject}&origem=servico-${service.id}`}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors"
              >
                Solicitar proposta
                <ArrowRight className="w-4 h-4" />
              </AppLink>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        title="Precisa de um projeto sob medida ou diagnóstico de TI?"
        description="Converse com a Beaver para mapear escopo, prazo e impacto esperado antes de investir."
        primaryLabel="Quero automatizar minha empresa"
        primaryTo="/contato?assunto=desenvolvimento&origem=servicos-cta"
      />
    </>
  );
}
