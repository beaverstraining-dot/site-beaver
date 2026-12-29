export const SITE_CONFIG = {
  brandName: 'Beaver Soluções em Tecnologia',
  shortName: 'Beaver',
  tagline: 'Transformamos tecnologia em resultados para o seu negócio.',
  domain: 'https://www.beaverstraining.com.br',
  foundedYear: 2017,
  legalName: 'Beaver Soluções em Tecnologia Ltda.',
  cnpj: '28.410.730/0001-80',
  contact: {
    email: 'atendimento@beaversolucoes.com',
    phoneDisplay: '(21) 96745-8146',
    whatsappDigits: '5521967458146',
    addressLine: 'Rua Leonor Azevedo Santa Rosa, 36 - Sala 1, Jardim Flamboyant',
    cityState: 'Cabo Frio — RJ',
    postalCode: '28910-340',
  },
  links: {
    cplugResale: 'https://resale.cplug.com.br/lp?r=366&l=1',
    nexclinSite: 'https://www.nexclin.com.br',
    nexclinApp: 'https://app.nexclin.com.br',
    linkedin: 'https://www.linkedin.com/company/beaver-consultoria-e-treinamento/',
    instagram: 'https://www.instagram.com/beavertecnologia/',
    instagramHandle: '@beavertecnologia',
  },
} as const;

export const SITE_MEDIA = {
  logoEmblem: {
    src: '/assets/beaver-emblem.png',
    alt: 'Logotipo oficial da Beaver Soluções em Tecnologia',
  },
  heroInstitutional: {
    src: '/src/assets/images/hero_beaver_tech_1798568634025.jpg',
    alt: 'Ambiente corporativo moderno representando soluções tecnológicas empresariais da Beaver',
  },
  teamInstitutional: {
    src: '/assets/aistudio/Gemini_Generated_Image_ef0u00ef0u00ef0u_843044bc.png',
    alt: 'Equipe da Beaver Soluções em Tecnologia no escritório com a marca ao fundo',
  },
  leaderCadu: {
    src: '/assets/aistudio/Cadu_ae1b6af9.png',
    alt: 'Eduardo Castor, Fundador e Diretor de Tecnologia da Beaver Soluções em Tecnologia',
  },
  consultingTraining: {
    src: '/assets/aistudio/Gemini_Generated_Image_7cgx7l7cgx7l7cgx_71dc696a.png',
    alt: 'Apresentação de indicadores financeiros e alinhamento de equipe em sala de reunião da Beaver',
  },
  erpWorkspace: {
    src: '/src/assets/images/erp_beaver_workspace_1798568633745.jpg',
    alt: 'Estação de trabalho executiva com análise financeira e indicadores de gestão empresarial',
  },
  cplugHospitality: {
    src: '/src/assets/images/cplug_hospitality_pos_1798568633801.jpg',
    alt: 'Balcão comercial com terminal PDV e pagamento integrado para restaurantes e varejo',
  },
  nexclinClinic: {
    src: '/src/assets/images/nexclin_clinic_space_1798568635899.jpg',
    alt: 'Recepção de clínica moderna preparada para gestão digital de pacientes e agendas com o NexClin',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappDigits}?text=${encoded}`;
}
