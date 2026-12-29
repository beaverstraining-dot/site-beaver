import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, MessageCircle, Send } from 'lucide-react';
import { CONTACT_SUBJECTS, type ContactSubjectId } from '../data/catalog';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { AppLink } from './RouterContext';

interface ContactFormProps {
  defaultSubject?: ContactSubjectId;
  origin?: string;
  submitLabel?: string;
  compact?: boolean;
  messagePlaceholder?: string;
}

function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function ContactForm({
  defaultSubject = 'erp-beaver',
  origin = 'pagina-contato',
  submitLabel = 'Enviar mensagem',
  compact = false,
  messagePlaceholder = 'Conte brevemente sobre sua empresa e o desafio ou solução que deseja avaliar.',
}: ContactFormProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState<ContactSubjectId>(defaultSubject);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [websiteUrl, setWebsiteUrl] = useState('');

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorText, setErrorText] = useState('');
  const [routedToWebhook, setRoutedToWebhook] = useState(false);

  useEffect(() => {
    setSubject(defaultSubject);
  }, [defaultSubject]);

  const subjectLabel =
    CONTACT_SUBJECTS.find((s) => s.id === subject)?.label || 'Contato comercial';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');

    if (name.trim().length < 2) {
      setErrorText('Informe seu nome completo.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setErrorText('Informe um endereço de e-mail válido.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setErrorText('Informe um telefone ou WhatsApp válido com DDD.');
      return;
    }
    if (message.trim().length < 10) {
      setErrorText('Descreva brevemente sua necessidade (mínimo de 10 caracteres).');
      return;
    }
    if (!consent) {
      setErrorText('Para enviar, confirme a leitura e concordância com a Política de Privacidade.');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          subject,
          message: message.trim(),
          origin,
          consent,
          website_url: websiteUrl,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string; routedToWebhook?: boolean }
        | null;

      if (!response.ok || !data?.ok) {
        setStatus('error');
        setErrorText(
          data?.message || 'Não foi possível concluir o envio agora. Tente pelo WhatsApp.'
        );
        return;
      }

      setRoutedToWebhook(Boolean(data.routedToWebhook));
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorText(
        'Sem resposta do servidor no momento. Você pode falar diretamente conosco pelo WhatsApp.'
      );
    }
  };

  const whatsappSummary = `Olá! Meu nome é ${name || '[Nome]'}${
    company ? ` (${company})` : ''
  }. Tenho interesse em: ${subjectLabel}. ${message}`;

  if (status === 'success') {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-xl font-bold text-slate-900">Solicitação registrada com sucesso</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
              {routedToWebhook
                ? 'Sua mensagem foi encaminhada automaticamente ao nosso fluxo comercial. Em breve nossa equipe entrará em contato.'
                : 'Seus dados foram validados com sucesso. Para garantir atendimento imediato enquanto o fluxo automático de CRM/n8n estiver em modo local, clique abaixo para abrir o resumo direto no WhatsApp da Beaver.'}
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={buildWhatsAppUrl(whatsappSummary)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" />
                Continuar no WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  setStatus('idle');
                  setName('');
                  setCompany('');
                  setEmail('');
                  setPhone('');
                  setMessage('');
                  setConsent(false);
                }}
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer min-h-[44px]"
              >
                Enviar nova mensagem
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-xl border border-slate-200 bg-white ${compact ? 'p-6' : 'p-6 md:p-8'}`}
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`website_url_${origin}`}>Não preencha este campo</label>
        <input
          id={`website_url_${origin}`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`name_${origin}`} className="block text-sm font-medium text-slate-800 mb-1.5">
            Nome completo *
          </label>
          <input
            id={`name_${origin}`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Seu nome"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none min-h-[44px]"
          />
        </div>

        <div>
          <label htmlFor={`company_${origin}`} className="block text-sm font-medium text-slate-800 mb-1.5">
            Empresa
          </label>
          <input
            id={`company_${origin}`}
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Nome da empresa"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none min-h-[44px]"
          />
        </div>

        <div>
          <label htmlFor={`email_${origin}`} className="block text-sm font-medium text-slate-800 mb-1.5">
            E-mail *
          </label>
          <input
            id={`email_${origin}`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="voce@empresa.com.br"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none min-h-[44px]"
          />
        </div>

        <div>
          <label htmlFor={`phone_${origin}`} className="block text-sm font-medium text-slate-800 mb-1.5">
            Telefone / WhatsApp *
          </label>
          <input
            id={`phone_${origin}`}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(formatPhone(e.target.value))}
            placeholder="(21) 99999-9999"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none min-h-[44px] tabular-nums"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor={`subject_${origin}`} className="block text-sm font-medium text-slate-800 mb-1.5">
          Assunto *
        </label>
        <select
          id={`subject_${origin}`}
          value={subject}
          onChange={(e) => setSubject(e.target.value as ContactSubjectId)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none min-h-[44px]"
        >
          {CONTACT_SUBJECTS.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4">
        <label htmlFor={`message_${origin}`} className="block text-sm font-medium text-slate-800 mb-1.5">
          Mensagem *
        </label>
        <textarea
          id={`message_${origin}`}
          rows={compact ? 3 : 4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={messagePlaceholder}
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none resize-y"
        />
      </div>

      <div className="mt-4">
        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700 shrink-0"
          />
          <span>
            Concordo com o tratamento dos meus dados pessoais para retorno comercial, conforme a{' '}
            <AppLink to="/privacidade" className="text-blue-700 underline underline-offset-2 hover:text-blue-800">
              Política de Privacidade
            </AppLink>{' '}
            da Beaver Soluções em Tecnologia (LGPD).
          </span>
        </label>
      </div>

      {errorText && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800"
        >
          {errorText}
        </div>
      )}

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:opacity-70 transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
        >
          {status === 'submitting' ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
          {status === 'submitting' ? 'Enviando...' : submitLabel}
        </button>

        <a
          href={buildWhatsAppUrl(whatsappSummary)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap min-h-[44px]"
        >
          <MessageCircle className="w-4 h-4 text-emerald-700" />
          Prefiro WhatsApp
        </a>
      </div>
    </form>
  );
}
