import { useEffect, useState } from 'react';
import { Instagram, Linkedin, Mail, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { AppLink, useRouter } from './RouterContext';
import { BrandMark } from './SharedUI';

const NAV_LINKS = [
  { label: 'Soluções', to: '/solucoes' },
  { label: 'Serviços', to: '/servicos' },
  { label: 'Treinamentos', to: '/treinamentos' },
  { label: 'Segmentos', to: '/segmentos' },
  { label: 'Sobre', to: '/quem-somos' },
];

const COOKIE_STORAGE_KEY = 'beaver_cookie_consent_v1';

function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COOKIE_STORAGE_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => setVisible(true), 800);
        return () => window.clearTimeout(timer);
      }
    } catch {
      setVisible(false);
    }
  }, []);

  const handleChoice = (value: 'all' | 'essential') => {
    try {
      localStorage.setItem(
        COOKIE_STORAGE_KEY,
        JSON.stringify({ preference: value, updatedAt: new Date().toISOString() })
      );
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Preferências de cookies"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-40 rounded-xl border border-slate-200 bg-white p-4 shadow-lg"
    >
      <p className="text-xs leading-relaxed text-slate-600">
        Utilizamos cookies essenciais para o funcionamento do site e, com sua permissão, cookies de
        desempenho para melhorar sua experiência. Saiba mais na{' '}
        <AppLink to="/cookies" className="text-blue-700 underline underline-offset-2">
          Política de Cookies
        </AppLink>
        .
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => handleChoice('all')}
          className="px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap min-h-[36px]"
        >
          Aceitar todos
        </button>
        <button
          type="button"
          onClick={() => handleChoice('essential')}
          className="px-3.5 py-2 text-xs font-semibold text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap min-h-[36px]"
        >
          Apenas essenciais
        </button>
      </div>
    </div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (to: string) => {
    if (to === '/solucoes') return pathname === '/solucoes' || pathname.startsWith('/solucoes/');
    return pathname === to;
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between gap-8">
          <AppLink
            to="/"
            className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0"
          >
            <BrandMark className="w-7 h-7 shrink-0" />
            <span>Beaver</span>
          </AppLink>

          <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.to);
              return (
                <AppLink
                  key={link.to}
                  to={link.to}
                  ariaCurrent={active ? 'page' : undefined}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b-2 ${
                    active
                      ? 'text-blue-700 border-blue-700'
                      : 'text-slate-600 border-transparent hover:text-slate-950 hover:border-slate-300'
                  }`}
                >
                  {link.label}
                </AppLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <AppLink
              to="/contato"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              Falar com especialista
            </AppLink>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-800 hover:bg-slate-100 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-6 py-4 shadow-md">
            <nav aria-label="Navegação móvel" className="flex flex-col divide-y divide-slate-100">
              {NAV_LINKS.map((link) => (
                <AppLink
                  key={link.to}
                  to={link.to}
                  className={`py-3 text-base font-medium ${
                    isActive(link.to) ? 'text-blue-700' : 'text-slate-800'
                  }`}
                >
                  {link.label}
                </AppLink>
              ))}
              <AppLink to="/clientes-e-projetos" className="py-3 text-base font-medium text-slate-800">
                Clientes e Projetos
              </AppLink>
              <AppLink to="/contato" className="py-3 text-base font-semibold text-blue-700">
                Falar com especialista
              </AppLink>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-[#0B1220] text-slate-300 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <AppLink to="/" className="inline-flex items-center gap-2.5 text-lg font-bold text-white">
                <BrandMark className="w-7 h-7" tone="light" />
                <span>Beaver</span>
              </AppLink>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                {SITE_CONFIG.brandName}. {SITE_CONFIG.tagline} Atuação empresarial desde{' '}
                {SITE_CONFIG.foundedYear}.
              </p>
              <div className="mt-5 flex items-center gap-3">
                <a
                  href={SITE_CONFIG.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn da Beaver"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-slate-300 hover:text-white hover:border-white/40 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={SITE_CONFIG.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram da Beaver"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-slate-300 hover:text-white hover:border-white/40 transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={buildWhatsAppUrl('Olá! Vim pelo site da Beaver Soluções em Tecnologia.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp da Beaver"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-slate-300 hover:text-white hover:border-white/40 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Soluções</h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <AppLink to="/solucoes/erp-beaver" className="text-slate-400 hover:text-white transition-colors">
                    ERP Beaver (Gestão Empresarial)
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/solucoes/cplug" className="text-slate-400 hover:text-white transition-colors">
                    CPlug (Automação Comercial)
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/solucoes/nexclin" className="text-slate-400 hover:text-white transition-colors">
                    NexClin (Produto Próprio)
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/solucoes" className="text-slate-400 hover:text-white transition-colors">
                    Comparar soluções
                  </AppLink>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Institucional</h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <AppLink to="/quem-somos" className="text-slate-400 hover:text-white transition-colors">
                    Quem Somos
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/servicos" className="text-slate-400 hover:text-white transition-colors">
                    Serviços de TI e BI
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/treinamentos" className="text-slate-400 hover:text-white transition-colors">
                    Treinamentos Corporativos
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/segmentos" className="text-slate-400 hover:text-white transition-colors">
                    Segmentos Atendidos
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/clientes-e-projetos" className="text-slate-400 hover:text-white transition-colors">
                    Clientes e Projetos
                  </AppLink>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Contato</h3>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 mt-0.5 shrink-0 text-slate-500" />
                  <a
                    href={buildWhatsAppUrl('Olá! Gostaria de falar com a equipe da Beaver.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 mt-0.5 shrink-0 text-slate-500" />
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-slate-500" />
                  <span>
                    {SITE_CONFIG.contact.addressLine}, {SITE_CONFIG.contact.cityState} · CEP{' '}
                    {SITE_CONFIG.contact.postalCode}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-slate-500">
            <div>
              © {new Date().getFullYear()} {SITE_CONFIG.legalName} · CNPJ {SITE_CONFIG.cnpj}
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <AppLink to="/privacidade" className="hover:text-slate-300 transition-colors">
                Política de Privacidade
              </AppLink>
              <span aria-hidden="true">·</span>
              <AppLink to="/cookies" className="hover:text-slate-300 transition-colors">
                Política de Cookies
              </AppLink>
              <span aria-hidden="true">·</span>
              <AppLink to="/contato" className="hover:text-slate-300 transition-colors">
                Fale Conosco
              </AppLink>
            </div>
          </div>
        </div>
      </footer>

      <a
        href={buildWhatsAppUrl('Olá! Vim pelo site da Beaver e gostaria de conversar.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a Beaver pelo WhatsApp"
        className="fixed bottom-4 right-4 z-30 inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-700 text-white shadow-lg hover:bg-emerald-800 transition-transform duration-150 hover:-translate-y-0.5"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      <CookieNotice />
    </div>
  );
}
