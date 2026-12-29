import { useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import { SeoHead } from '../components/SeoHead';

export function LegalPage({ type }: { type: 'privacidade' | 'cookies' }) {
  const [cookieStatus, setCookieStatus] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('beaver_cookie_consent_v1');
      if (!saved) return 'Nenhuma preferência salva ainda.';
      const parsed = JSON.parse(saved) as { preference?: string };
      return parsed.preference === 'all'
        ? 'Preferência atual: todos os cookies aceitos.'
        : 'Preferência atual: apenas cookies essenciais.';
    } catch {
      return 'Preferência indisponível no navegador.';
    }
  });

  const updateCookie = (pref: 'all' | 'essential') => {
    try {
      localStorage.setItem(
        'beaver_cookie_consent_v1',
        JSON.stringify({ preference: pref, updatedAt: new Date().toISOString() })
      );
      setCookieStatus(
        pref === 'all'
          ? 'Preferência atualizada: todos os cookies aceitos.'
          : 'Preferência atualizada: apenas cookies essenciais.'
      );
    } catch {
      setCookieStatus('Não foi possível salvar a preferência neste navegador.');
    }
  };

  if (type === 'cookies') {
    return (
      <>
        <SeoHead
          title="Política de Cookies – Beaver Soluções em Tecnologia"
          description="Entenda como a Beaver Soluções em Tecnologia utiliza cookies essenciais e gerencia suas preferências de privacidade."
          path="/cookies"
          breadcrumbs={[
            { name: 'Início', path: '/' },
            { name: 'Política de Cookies', path: '/cookies' },
          ]}
        />
        <section className="py-16 md:py-20 px-6 bg-white">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm font-medium text-blue-700">Privacidade e LGPD</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-950">
              Política de Cookies
            </h1>
            <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-slate-700">
              <p>
                Cookies e armazenamentos locais são pequenos registros usados para preservar
                escolhas de navegação e garantir o funcionamento adequado deste site.
              </p>
              <div>
                <h2 className="text-xl font-bold text-slate-950">1. Cookies essenciais</h2>
                <p className="mt-2">
                  Necessários para funções básicas do site, como registrar sua escolha de
                  consentimento de cookies e manter a estabilidade da navegação.
                </p>
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-950">
                  2. Cookies de desempenho e métricas (quando ativados)
                </h2>
                <p className="mt-2">
                  Eventuais ferramentas de análise agregada somente são consideradas mediante seu
                  consentimento prévio, com foco em melhorar desempenho e clareza do conteúdo.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="text-base font-bold text-slate-950">Gerenciar preferência</h3>
                <p className="mt-1.5 text-sm text-slate-600">{cookieStatus}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => updateCookie('all')}
                    className="px-4 py-2 text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 cursor-pointer min-h-[40px]"
                  >
                    Aceitar todos
                  </button>
                  <button
                    type="button"
                    onClick={() => updateCookie('essential')}
                    className="px-4 py-2 text-sm font-semibold text-slate-800 border border-slate-300 bg-white rounded-lg hover:bg-slate-100 cursor-pointer min-h-[40px]"
                  >
                    Apenas essenciais
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title="Política de Privacidade – Beaver Soluções em Tecnologia"
        description="Conheça como a Beaver Soluções em Tecnologia coleta, utiliza e protege dados pessoais em conformidade com a LGPD."
        path="/privacidade"
        breadcrumbs={[
          { name: 'Início', path: '/' },
          { name: 'Política de Privacidade', path: '/privacidade' },
        ]}
      />
      <section className="py-16 md:py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <p className="text-sm font-medium text-blue-700">Conformidade LGPD</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-950">
            Política de Privacidade
          </h1>
          <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-slate-700">
            <p>
              A <strong>{SITE_CONFIG.legalName}</strong> (CNPJ {SITE_CONFIG.cnpj}) trata os dados
              pessoais fornecidos neste site em conformidade com a Lei Geral de Proteção de Dados
              (Lei nº 13.709/2018 — LGPD).
            </p>
            <div>
              <h2 className="text-xl font-bold text-slate-950">1. Quais dados são coletados</h2>
              <p className="mt-2">
                Nos formulários comerciais e de treinamento coletamos nome, empresa (opcional),
                e-mail, telefone/WhatsApp, assunto de interesse e a mensagem enviada
                voluntariamente por você.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-950">2. Finalidade de uso</h2>
              <p className="mt-2">
                As informações são utilizadas exclusivamente para responder solicitações de
                demonstração, propostas comerciais, informações sobre treinamentos ou suporte técnico.
                Não comercializamos dados pessoais com terceiros.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-950">
                3. Armazenamento e segurança
              </h2>
              <p className="mt-2">
                Adotamos medidas técnicas de validação, proteção contra envio automatizado (spam),
                limitação de taxa e transmissão segura ao encaminhar mensagens para nossos canais
                oficiais ou fluxos de atendimento.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-950">4. Seus direitos</h2>
              <p className="mt-2">
                Você pode solicitar confirmação, correção ou exclusão dos seus dados pessoais a
                qualquer momento pelo e-mail{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="text-blue-700 underline underline-offset-2"
                >
                  {SITE_CONFIG.contact.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
