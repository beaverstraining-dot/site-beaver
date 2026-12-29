import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const PUBLIC_ROUTES = [
  '/',
  '/quem-somos',
  '/solucoes',
  '/solucoes/erp-beaver',
  '/solucoes/cplug',
  '/solucoes/nexclin',
  '/servicos',
  '/treinamentos',
  '/segmentos',
  '/clientes-e-projetos',
  '/contato',
  '/privacidade',
  '/cookies',
];

const ALLOWED_SUBJECTS = new Set([
  'erp-beaver',
  'cplug',
  'nexclin',
  'consultoria-ti',
  'desenvolvimento',
  'treinamentos',
  'suporte',
  'outros',
]);

interface RateEntry {
  count: number;
  resetAt: number;
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const rateBuckets = new Map<string, RateEntry>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const existing = rateBuckets.get(ip);
  if (!existing || now > existing.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  existing.count += 1;
  return existing.count > RATE_MAX_REQUESTS;
}

function getBaseUrl(req: Request): string {
  const envUrl = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (envUrl && /^https?:\/\//i.test(envUrl)) {
    return envUrl;
  }
  const proto = req.headers['x-forwarded-proto'];
  const scheme = typeof proto === 'string' && proto.includes('https') ? 'https' : req.protocol;
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'www.beaverstraining.com.br';
  const safeHost = typeof host === 'string' ? host.split(',')[0].trim() : 'www.beaverstraining.com.br';
  return `${scheme}://${safeHost}`;
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 160;
}

function getValidatedWebhookUrl(): string | null {
  const raw = (process.env.N8N_WEBHOOK_URL || '').trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    res
      .type('text/plain')
      .send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const today = new Date().toISOString().slice(0, 10);
    const urls = PUBLIC_ROUTES.map((route) => {
      const priority = route === '/' ? '1.0' : route.startsWith('/solucoes/') ? '0.9' : '0.8';
      const loc = `${baseUrl}${route === '/' ? '' : route}`;
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${today}</lastmod>`,
        '    <changefreq>monthly</changefreq>',
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    }).join('\n');

    res
      .type('application/xml')
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
      );
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        message: 'Recebemos muitas tentativas recentes. Aguarde alguns minutos ou fale conosco pelo WhatsApp.',
      });
      return;
    }

    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ ok: false, message: 'Dados inválidos.' });
      return;
    }

    // Silent anti-spam honeypot: respond positively without processing bot payloads.
    const honeypot = cleanText((body as Record<string, unknown>).website_url, 120);
    if (honeypot) {
      res.status(200).json({ ok: true, routedToWebhook: false });
      return;
    }

    const name = cleanText((body as Record<string, unknown>).name, 120);
    const company = cleanText((body as Record<string, unknown>).company, 120);
    const email = cleanText((body as Record<string, unknown>).email, 160);
    const phone = cleanText((body as Record<string, unknown>).phone, 40);
    const subjectRaw = cleanText((body as Record<string, unknown>).subject, 40);
    const subject = ALLOWED_SUBJECTS.has(subjectRaw) ? subjectRaw : 'outros';
    const message = cleanText((body as Record<string, unknown>).message, 2500);
    const origin = cleanText((body as Record<string, unknown>).origin, 100) || 'site-institucional';
    const consent = (body as Record<string, unknown>).consent === true;

    if (name.length < 2) {
      res.status(400).json({ ok: false, message: 'Informe seu nome completo.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ ok: false, message: 'Informe um e-mail válido.' });
      return;
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      res.status(400).json({ ok: false, message: 'Informe um telefone ou WhatsApp válido com DDD.' });
      return;
    }
    if (message.length < 10) {
      res.status(400).json({ ok: false, message: 'Descreva brevemente como podemos ajudar (mínimo 10 caracteres).' });
      return;
    }
    if (!consent) {
      res.status(400).json({
        ok: false,
        message: 'É necessário concordar com a Política de Privacidade para enviar o formulário.',
      });
      return;
    }

    const payload = {
      name,
      company,
      email,
      phone,
      subject,
      message,
      origin,
      consent: true,
      submittedAt: new Date().toISOString(),
      source: 'beaver-institutional-site',
    };

    const webhookUrl = getValidatedWebhookUrl();
    if (webhookUrl) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      try {
        const upstream = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        clearTimeout(timeout);
        if (!upstream.ok) {
          res.status(502).json({
            ok: false,
            message: 'Não foi possível encaminhar sua mensagem agora. Use o botão do WhatsApp para atendimento imediato.',
          });
          return;
        }
        res.status(200).json({ ok: true, routedToWebhook: true });
        return;
      } catch {
        clearTimeout(timeout);
        res.status(502).json({
          ok: false,
          message: 'Falha temporária de comunicação. Por favor, fale diretamente pelo WhatsApp.',
        });
        return;
      }
    }

    res.status(200).json({ ok: true, routedToWebhook: false });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Beaver institutional server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err instanceof Error ? err.message : 'Unknown error');
  process.exit(1);
});
