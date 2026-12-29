import { Check } from 'lucide-react';
import { TRAININGS } from '../data/catalog';
import { SITE_MEDIA } from '../data/siteConfig';
import { ContactForm } from '../components/ContactForm';
import { SeoHead } from '../components/SeoHead';
import { MediaFrame, ShareBar } from '../components/SharedUI';

export function TrainingsPage() {
  return (
    <>
      <SeoHead
        title="Treinamentos Corporativos – Excel, Power BI, VBA e Sistemas"
        description="Capacitação prática para equipes: Excel, Power BI, Power Query, automação com VBA, banco de dados, informática empresarial e sistemas de gestão."
        path="/treinamentos"
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: 'Treinamentos', path: '/treinamentos' },
        ]}
        serviceSchema={{
          name: 'Treinamentos Corporativos em Tecnologia Beaver',
          description:
            'Treinamentos sob medida para equipes em Excel, Power BI, Power Query, VBA, banco de dados e sistemas de gestão.',
        }}
      />

      <section className="bg-white border-b border-slate-200 py-16 md:py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-blue-700">Capacitação Corporativa</p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-slate-950 leading-[1.1]">
              Equipes preparadas extraem mais resultado de cada ferramenta.
            </h1>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-slate-600">
              Estruturamos treinamentos práticos sob medida para a realidade da sua empresa —
              conectando teoria direta ao ponto com exemplos reais da rotina administrativa,
              financeira e comercial.
            </p>
            <div className="mt-6">
              <ShareBar title="Treinamentos Corporativos Beaver" />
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
          {TRAININGS.map((training, idx) => (
            <article
              key={training.id}
              className="rounded-xl border border-slate-200 bg-white p-7 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  0{idx + 1}. {training.category}
                </span>
                <h2 className="mt-2 text-xl font-bold text-slate-950">{training.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{training.summary}</p>
                <p className="mt-3 text-xs text-slate-500">Público: {training.audience}</p>
                <ul className="mt-5 pt-4 border-t border-slate-100 space-y-2 text-sm text-slate-700">
                  {training.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="#solicitar-treinamento"
                className="mt-6 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors"
              >
                Solicitar turma personalizada →
              </a>
            </article>
          ))}
        </div>
      </section>

      <section
        id="solicitar-treinamento"
        className="py-20 px-6 bg-white border-t border-slate-200"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-blue-700">Treinamento sob demanda</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
              Solicite uma proposta para sua equipe.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
              Informe os temas de interesse, quantidade estimada de participantes e se prefere
              formato presencial ou online. Montamos o conteúdo programático alinhado aos objetivos
              da empresa.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              Nota: turmas e conteúdos específicos são confirmados na proposta comercial conforme
              disponibilidade de agenda e nível técnico da equipe.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ContactForm
              defaultSubject="treinamentos"
              origin="pagina-treinamentos"
              submitLabel="Solicitar treinamento corporativo"
              messagePlaceholder="Ex.: Precisamos capacitar 12 pessoas em Excel e Power BI aplicados ao financeiro e vendas."
            />
          </div>
        </div>
      </section>
    </>
  );
}
