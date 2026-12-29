import { Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { ContactSubjectId } from '../data/catalog';
import { CONTACT_SUBJECTS } from '../data/catalog';
import { buildWhatsAppUrl, SITE_CONFIG, SITE_MEDIA } from '../data/siteConfig';
import { ContactForm } from '../components/ContactForm';
import { useRouter } from '../components/RouterContext';
import { SeoHead } from '../components/SeoHead';
import { MediaFrame, ShareBar } from '../components/SharedUI';

export function ContactPage() {
  const { getQueryParam } = useRouter();
  const rawSubject = getQueryParam('assunto') || 'erp-beaver';
  const origin = getQueryParam('origem') || 'pagina-contato';

  const validSubject = CONTACT_SUBJECTS.some((s) => s.id === rawSubject)
    ? (rawSubject as ContactSubjectId)
    : 'erp-beaver';

  return (
    <>
      <SeoHead
        title="Contato – Beaver Soluções em Tecnologia"
        description="Fale com a Beaver Soluções em Tecnologia pelo formulário, WhatsApp ou e-mail para demonstrações de ERP, CPlug, NexClin, consultoria em TI e treinamentos."
        path="/contato"
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: 'Contato', path: '/contato' },
        ]}
      />

      <section className="bg-white border-b border-slate-200 py-16 md:py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-blue-700">Contato Comercial e Suporte</p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight text-slate-950 leading-[1.1]">
              Converse com um especialista da Beaver.
            </h1>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-slate-600">
              Escolha o assunto de interesse para agilizar o direcionamento ou fale diretamente
              conosco pelo WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-7 space-y-5">
              <div className="flex items-center gap-4 pb-5 border-b border-slate-100">
                <MediaFrame
                  src={SITE_MEDIA.leaderCadu.src}
                  alt={SITE_MEDIA.leaderCadu.alt}
                  className="w-16 h-20 rounded-xl shrink-0 border border-slate-200"
                  imgClassName="object-top"
                  priority
                />
                <div>
                  <h2 className="text-lg font-bold text-slate-950">Atendimento direto</h2>
                  <p className="text-sm font-medium text-slate-800 mt-0.5">Eduardo Castor</p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Fundador e Diretor de Tecnologia da Beaver Soluções em Tecnologia
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-medium text-slate-500">Telefone / WhatsApp</div>
                  <a
                    href={buildWhatsAppUrl('Olá! Vim pela página de contato da Beaver.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-semibold text-slate-900 hover:text-blue-700 transition-colors tabular-nums"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-medium text-slate-500">E-mail</div>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="text-base font-semibold text-slate-900 hover:text-blue-700 transition-colors break-all"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-medium text-slate-500">Endereço</div>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {SITE_CONFIG.contact.addressLine}
                    <br />
                    {SITE_CONFIG.contact.cityState} · CEP {SITE_CONFIG.contact.postalCode}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <a
                  href={buildWhatsAppUrl(
                    'Olá! Gostaria de solicitar uma demonstração ou orçamento com a Beaver.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  Abrir conversa no WhatsApp
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-7">
              <h2 className="text-base font-bold text-slate-950 mb-4">Redes oficiais</h2>
              <div className="flex flex-col gap-3 text-sm">
                <a
                  href={SITE_CONFIG.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-700 hover:text-blue-700 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn · Beaver Consultoria e Treinamento
                </a>
                <a
                  href={SITE_CONFIG.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-700 hover:text-blue-700 transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  Instagram · {SITE_CONFIG.links.instagramHandle}
                </a>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100">
                <ShareBar title="Contato Beaver" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm
              defaultSubject={validSubject}
              origin={origin}
              submitLabel="Enviar solicitação"
            />
          </div>
        </div>
      </section>
    </>
  );
}
