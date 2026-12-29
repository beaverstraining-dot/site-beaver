import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  Copy,
  Layers,
  MessageCircle,
  Share2,
} from 'lucide-react';
import type { FaqItem, SolutionId } from '../data/catalog';
import { buildWhatsAppUrl, SITE_CONFIG, SITE_MEDIA } from '../data/siteConfig';
import { AppLink } from './RouterContext';

export function BrandMark({ className = 'w-7 h-7', tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const strokePrimary = tone === 'light' ? '#FFFFFF' : '#0B1220';
    const accent = tone === 'light' ? '#60A5FA' : '#1D4ED8';
    return (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <rect x="2" y="2" width="28" height="28" rx="6" stroke={strokePrimary} strokeWidth="2" />
        <path d="M9 10H18.5C20.433 10 22 11.567 22 13.5C22 15.433 20.433 17 18.5 17H9V10Z" fill={strokePrimary} />
        <path d="M9 17H19.5C21.433 17 23 18.567 23 20.5C23 22.433 21.433 24 19.5 24H9V17Z" fill={accent} />
      </svg>
    );
  }

  return (
    <img
      src={SITE_MEDIA.logoEmblem.src}
      alt={SITE_MEDIA.logoEmblem.alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-contain shrink-0 ${className}`}
    />
  );
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-500 p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-8 h-8 mb-3 text-slate-400" strokeWidth={1.5} />
        <span className="text-sm font-medium text-slate-600">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-slate-200 ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full py-5 flex items-center justify-between gap-4 text-left text-slate-900 hover:text-blue-700 transition-colors cursor-pointer"
            >
              <span className="text-base font-semibold leading-snug">{item.question}</span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-blue-700' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="pb-5 pr-8 text-[15px] leading-relaxed text-slate-600 max-w-[70ch]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function ShareBar({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const getCurrentUrl = () =>
    typeof window !== 'undefined' ? window.location.href : SITE_CONFIG.domain;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getCurrentUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const url = encodeURIComponent(getCurrentUrl());
  const text = encodeURIComponent(`${title} — Beaver Soluções em Tecnologia`);

  return (
    <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
      <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
        <Share2 className="w-4 h-4" />
        Compartilhar
      </span>
      <span aria-hidden="true" className="text-slate-300">
        ·
      </span>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 hover:text-blue-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
        {copied ? 'Link copiado' : 'Copiar link'}
      </button>
      <span aria-hidden="true" className="text-slate-300">
        ·
      </span>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`}
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
      >
        LinkedIn
      </a>
      <span aria-hidden="true" className="text-slate-300">
        ·
      </span>
      <a
        href={`https://wa.me/?text=${text}%20${url}`}
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
      >
        WhatsApp
      </a>
    </div>
  );
}

export function CtaBand({
  title = 'Pronto para simplificar sua operação com a tecnologia certa?',
  description = 'Converse com um especialista da Beaver para avaliar o ERP Beaver, o CPlug, o NexClin ou um projeto sob medida de automação, BI e capacitação.',
  primaryLabel = 'Falar com um especialista',
  primaryTo = '/contato',
  whatsappMessage = 'Olá! Gostaria de falar com um especialista da Beaver Soluções em Tecnologia.',
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  whatsappMessage?: string;
}) {
  return (
    <section className="bg-[#0B1220] text-white py-20 px-6">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            {description}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
          <AppLink
            to={primaryTo}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
          >
            {primaryLabel}
            <ArrowRight className="w-4 h-4" />
          </AppLink>
          <a
            href={buildWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white border border-white/25 rounded-lg hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <MessageCircle className="w-4 h-4" />
            Chamar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export function SolutionMockDiagram({ solutionId }: { solutionId: SolutionId }) {
  if (solutionId === 'nexclin') {
    return (
      <div className="rounded-xl border border-teal-200/80 bg-white p-5">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <span className="text-xs font-semibold text-teal-800">NexClin · Visão de Agenda</span>
          <span className="text-xs text-slate-500">Google Calendar sincronizado</span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
          <div className="rounded-lg bg-slate-50 p-3 border border-slate-100">
            <div className="text-slate-500">09:00</div>
            <div className="mt-1 font-semibold text-slate-900">Consulta inicial</div>
            <div className="text-slate-600 mt-0.5">Profissional A</div>
          </div>
          <div className="rounded-lg bg-teal-50/70 p-3 border border-teal-100">
            <div className="text-teal-800">10:30</div>
            <div className="mt-1 font-semibold text-slate-900">Retorno clínico</div>
            <div className="text-slate-600 mt-0.5">Especialidade B</div>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 border border-slate-100">
            <div className="text-slate-500">14:00</div>
            <div className="mt-1 font-semibold text-slate-900">Avaliação</div>
            <div className="text-slate-600 mt-0.5">Profissional C</div>
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Pacientes e histórico</span>
          <span>Permissões por perfil · LGPD</span>
        </div>
      </div>
    );
  }

  if (solutionId === 'cplug') {
    return (
      <div className="rounded-xl border border-amber-200/80 bg-white p-5">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <span className="text-xs font-semibold text-amber-800">CPlug · Fluxo de Operação</span>
          <span className="text-xs text-slate-500">Salão + Delivery</span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
          <div className="rounded-lg bg-slate-50 p-3 border border-slate-100">
            <div className="font-semibold text-slate-900">1. Pedido</div>
            <div className="text-slate-600 mt-1">PDV, mesa, QR Code ou Hub Delivery</div>
          </div>
          <div className="rounded-lg bg-amber-50/70 p-3 border border-amber-100">
            <div className="font-semibold text-slate-900">2. Cozinha</div>
            <div className="text-slate-600 mt-1">KDS organizado por praça de preparo</div>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 border border-slate-100">
            <div className="font-semibold text-slate-900">3. Fechamento</div>
            <div className="text-slate-600 mt-1">TEF, NFC-e e baixa da ficha técnica</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-blue-200/80 bg-white p-5">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <span className="text-xs font-semibold text-blue-800">ERP Beaver · Fluxo Integrado</span>
        <span className="text-xs text-slate-500">100% em nuvem</span>
      </div>
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        {[
          { step: 'Venda / CRM', detail: 'Pedido, PDV ou loja virtual' },
          { step: 'Estoque', detail: 'Baixa automática multidepósito' },
          { step: 'Fiscal', detail: 'NF-e, NFC-e, NFS-e e IBS/CBS' },
          { step: 'Financeiro', detail: 'Fluxo de caixa, boleto e BI' },
        ].map((item) => (
          <div key={item.step} className="rounded-lg bg-slate-50 p-3 border border-slate-100">
            <div className="flex items-center gap-1.5 font-semibold text-slate-900">
              <Layers className="w-3.5 h-3.5 text-blue-700" />
              {item.step}
            </div>
            <div className="text-slate-600 mt-1">{item.detail}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
