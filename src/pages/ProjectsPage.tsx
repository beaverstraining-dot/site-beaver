import { useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { AUTHORIZED_PROJECTS, type AuthorizedProject } from '../data/catalog';
import { AppLink } from '../components/RouterContext';
import { SeoHead } from '../components/SeoHead';
import { CtaBand } from '../components/SharedUI';

const PROJECT_FILTERS: { id: 'all' | AuthorizedProject['category']; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'erp-beaver', label: 'ERP Beaver' },
  { id: 'cplug', label: 'CPlug' },
  { id: 'nexclin', label: 'NexClin' },
  { id: 'servicos', label: 'Consultoria e BI' },
];

export function ProjectsPage() {
  const [filter, setFilter] = useState<'all' | AuthorizedProject['category']>('all');

  const items =
    filter === 'all'
      ? AUTHORIZED_PROJECTS
      : AUTHORIZED_PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <SeoHead
        title="Clientes e Projetos – Beaver Soluções em Tecnologia"
        description="Portfólio e política de confidencialidade da Beaver: publicamos apenas clientes, projetos e resultados formalmente autorizados."
        path="/clientes-e-projetos"
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: 'Clientes e Projetos', path: '/clientes-e-projetos' },
        ]}
      />

      <section className="bg-white border-b border-slate-200 py-16 md:py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-blue-700">Clientes e Projetos</p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-slate-950 leading-[1.1]">
              Portfólio pautado por autorização e confidencialidade.
            </h1>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-slate-600">
              Respeitamos rigorosamente os contratos de sigilo e a LGPD. Apenas nomes, logotipos e
              estudos de caso expressamente autorizados pelos clientes são publicados nesta página.
            </p>
          </div>

          <div
            className="mt-10 flex flex-wrap gap-1.5 p-1.5 bg-slate-100 rounded-xl w-fit max-w-full"
            role="tablist"
            aria-label="Filtrar projetos por solução"
          >
            {PROJECT_FILTERS.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={filter === cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap min-h-[38px] ${
                  filter === cat.id
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          {items.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((project) => (
                <article
                  key={project.id}
                  className="rounded-xl border border-slate-200 bg-white p-7"
                >
                  <p className="text-xs font-medium text-slate-500">
                    {project.segment} · {project.solutionLabel}
                  </p>
                  <h2 className="mt-2 text-xl font-bold text-slate-950">{project.clientName}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{project.summary}</p>
                  <p className="mt-4 pt-4 border-t border-slate-100 text-sm font-medium text-slate-800">
                    Resultado documentado: {project.documentedOutcome}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 md:p-12 max-w-3xl">
              <ShieldCheck className="w-8 h-8 text-blue-700" strokeWidth={1.75} />
              <h2 className="mt-4 text-2xl font-bold text-slate-950">
                Estudos de caso em atualização documental
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                Esta área não exibe nomes, logotipos ou depoimentos fictícios. Novos estudos de caso
                serão publicados assim que tiverem documentação consolidada e autorização formal de
                divulgação pelos respectivos clientes.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <AppLink
                  to="/contato?assunto=outros&origem=portfolio-referencias"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors min-h-[44px]"
                >
                  Solicitar apresentação comercial
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
                <AppLink
                  to="/solucoes"
                  className="inline-flex items-center px-5 py-3 text-sm font-semibold text-slate-800 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors min-h-[44px]"
                >
                  Conhecer soluções
                </AppLink>
              </div>
            </div>
          )}
        </div>
      </section>

      <CtaBand
        title="Quer avaliar como estruturar seu próximo projeto?"
        description="Converse com nossa equipe sobre implantação de ERP, automação comercial, NexClin, BI ou desenvolvimento sob medida."
      />
    </>
  );
}
