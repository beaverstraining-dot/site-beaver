import { SITE_CONFIG, SITE_MEDIA } from './siteConfig';

export type SolutionId = 'erp-beaver' | 'cplug' | 'nexclin';
export type SolutionOwnership = 'marca-beaver' | 'parceiro' | 'proprio';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ModuleGroup {
  id: string;
  title: string;
  summary: string;
  items: string[];
}

export interface SolutionDetail {
  id: SolutionId;
  slug: string;
  name: string;
  categoryLabel: string;
  ownership: SolutionOwnership;
  ownershipLabel: string;
  shortTagline: string;
  heroTitle: string;
  heroDescription: string;
  image: { src: string; alt: string };
  accentKey: 'blue' | 'amber' | 'teal';
  targetAudience: string[];
  outcomes: { title: string; description: string }[];
  moduleGroups: ModuleGroup[];
  faqs: FaqItem[];
  contactSubject: ContactSubjectId;
  primaryCtaLabel: string;
  externalLinks?: { label: string; url: string; variant: 'primary' | 'secondary' }[];
  seo: {
    title: string;
    description: string;
    applicationCategory: string;
  };
}

export type ContactSubjectId =
  | 'erp-beaver'
  | 'cplug'
  | 'nexclin'
  | 'consultoria-ti'
  | 'desenvolvimento'
  | 'treinamentos'
  | 'suporte'
  | 'outros';

export const CONTACT_SUBJECTS: { id: ContactSubjectId; label: string }[] = [
  { id: 'erp-beaver', label: 'ERP e gestão empresarial' },
  { id: 'cplug', label: 'CPlug e automação comercial' },
  { id: 'nexclin', label: 'NexClin (gestão de clínicas)' },
  { id: 'consultoria-ti', label: 'Consultoria em TI' },
  { id: 'desenvolvimento', label: 'Desenvolvimento de sistemas' },
  { id: 'treinamentos', label: 'Treinamentos corporativos' },
  { id: 'suporte', label: 'Suporte técnico' },
  { id: 'outros', label: 'Outros assuntos' },
];

export const SOLUTIONS: SolutionDetail[] = [
  {
    id: 'erp-beaver',
    slug: '/solucoes/erp-beaver',
    name: 'ERP Beaver',
    categoryLabel: 'Gestão Empresarial',
    ownership: 'marca-beaver',
    ownershipLabel: 'Solução ERP comercializada pela Beaver',
    shortTagline: 'Controle financeiro, vendas, estoque, fiscal e BI integrados em nuvem.',
    heroTitle: 'Gestão empresarial completa para eliminar controles paralelos e decidir com segurança.',
    heroDescription:
      'O ERP Beaver centraliza finanças, vendas, estoque, compras, documentos fiscais, CRM, ordens de serviço e relatórios gerenciais em uma única plataforma em nuvem, com implantação e acompanhamento próximo da nossa equipe.',
    image: SITE_MEDIA.erpWorkspace,
    accentKey: 'blue',
    targetAudience: [
      'Comércio varejista e atacadista',
      'Distribuidoras e representantes',
      'Prestadores de serviços e assistências técnicas',
      'Pequenas e médias empresas em crescimento',
    ],
    outcomes: [
      {
        title: 'Menos retrabalho administrativo',
        description:
          'Cada venda realizada atualiza estoque, gera o lançamento financeiro e prepara o faturamento fiscal automaticamente, eliminando redigitação em planilhas.',
      },
      {
        title: 'Visão real do caixa e da lucratividade',
        description:
          'Acompanhe contas a pagar e receber, fluxo de caixa diário e projetado, conciliação bancária e resultados por centro de custo.',
      },
      {
        title: 'Conformidade fiscal sem complicação',
        description:
          'Emita NF-e, NFC-e, NFS-e, CT-e e MDF-e, gere arquivos fiscais (SPED e SINTEGRA) e mantenha a operação preparada para a Reforma Tributária (IBS e CBS).',
      },
      {
        title: 'Apoio à decisão com dados e IA',
        description:
          'Painéis gerenciais e recursos de inteligência artificial ajudam a diagnosticar rejeições fiscais, prever reposições e identificar clientes inativos.',
      },
    ],
    moduleGroups: [
      {
        id: 'financeiro',
        title: 'Financeiro',
        summary: 'Previsibilidade de caixa e cobranças organizadas.',
        items: [
          'Contas a pagar e a receber',
          'Fluxo de caixa realizado e projetado',
          'Conciliação bancária e recursos de Open Finance',
          'Emissão de boletos e contratos recorrentes',
          'Relatórios de lucros e controle de inadimplência',
        ],
      },
      {
        id: 'vendas-crm',
        title: 'Vendas, PDV e CRM',
        summary: 'Agilidade no balcão, na equipe comercial e no relacionamento.',
        items: [
          'PDV frente de caixa com operação offline e TEF',
          'CRM com funil de vendas e histórico do cliente',
          'Identificação de clientes inativos para reativação',
          'Aplicativo e ferramentas de apoio às vendas externas',
          'Loja virtual e catálogo online integrados ao estoque',
        ],
      },
      {
        id: 'estoque-operacao',
        title: 'Estoque, Compras e Operação',
        summary: 'Rastreabilidade da entrada de mercadoria até a entrega.',
        items: [
          'Múltiplos depósitos e transferências internas',
          'Alertas de estoque mínimo e inventário físico',
          'Cotações, ordens de compra e entrada por XML',
          'Ordens de serviço, produção e controle de expedição',
          'Leitura de código de barras e curva de giro',
        ],
      },
      {
        id: 'fiscal-bi-ia',
        title: 'Fiscal, BI e Inteligência Artificial',
        summary: 'Governança tributária e leitura estratégica dos números.',
        items: [
          'Emissão de NF-e, NFC-e, NFS-e, CT-e e MDF-e',
          'Suporte à adequação tributária (IBS e CBS)',
          'Geração de SPED e SINTEGRA para a contabilidade',
          'Dashboards de BI e rankings comerciais',
          'Assistente de IA para análise de rejeições e consultas gerenciais',
        ],
      },
    ],
    faqs: [
      {
        question: 'O ERP Beaver funciona na nuvem ou exige servidor próprio?',
        answer:
          'O ERP Beaver é 100% em nuvem, acessível pelo navegador de qualquer computador ou dispositivo autorizado, sem necessidade de manter servidores locais dedicados.',
      },
      {
        question: 'O PDV continua funcionando se a internet oscilar?',
        answer:
          'Sim. A frente de caixa conta com modo offline para garantir continuidade no atendimento de balcão e sincronizar as movimentações assim que a conexão retorna.',
      },
      {
        question: 'A Beaver apoia a implantação e o treinamento da equipe?',
        answer:
          'Sim. Estruturamos o cadastro inicial, parametrização fiscal junto ao seu contador, treinamento prático dos usuários e suporte contínuo.',
      },
      {
        question: 'É possível integrar com loja virtual e outros sistemas?',
        answer:
          'Sim. A solução disponibiliza loja virtual/catálogo online integrados ao estoque central, além de integrações com plataformas de e-commerce, logística e APIs conforme a necessidade da operação.',
      },
    ],
    contactSubject: 'erp-beaver',
    primaryCtaLabel: 'Solicitar demonstração do ERP',
    seo: {
      title: 'ERP Beaver – Sistema de Gestão Empresarial em Nuvem',
      description:
        'ERP completo em nuvem com financeiro, fluxo de caixa, estoque, compras, fiscal, PDV offline, CRM, OS, loja virtual, BI e IA. Solicite uma demonstração.',
      applicationCategory: 'BusinessApplication',
    },
  },
  {
    id: 'cplug',
    slug: '/solucoes/cplug',
    name: 'CPlug',
    categoryLabel: 'Automação Comercial',
    ownership: 'parceiro',
    ownershipLabel: 'Solução de parceiro comercializada pela Beaver',
    shortTagline: 'PDV ágil, mesas, comandas, delivery e controle de estoque para food service e varejo.',
    heroTitle: 'Agilidade do balcão à cozinha com automação comercial feita para o ritmo real do seu negócio.',
    heroDescription:
      'O CPlug (ConnectPlug) é comercializado pela Beaver por meio de parceria oficial. Ideal para restaurantes, bares, pizzarias, cafeterias, padarias, mercados e distribuidoras que precisam integrar atendimento presencial, delivery, estoque e emissão fiscal.',
    image: SITE_MEDIA.cplugHospitality,
    accentKey: 'amber',
    targetAudience: [
      'Restaurantes, pizzarias e bares',
      'Lanchonetes, hamburguerias e cafeterias',
      'Padarias e confeitarias',
      'Mercados, empórios e distribuidoras de bebidas',
    ],
    outcomes: [
      {
        title: 'Atendimento mais rápido no salão e no caixa',
        description:
          'Lançamento direto pelo app de garçons, cardápio digital via QR Code, totens de autoatendimento e divisão simples de contas reduzem filas e erros de pedido.',
      },
      {
        title: 'Delivery centralizado em uma única tela',
        description:
          'Receba pedidos de marketplaces (como iFood e Rappi) e do canal próprio de delivery em um único fluxo integrado diretamente à produção.',
      },
      {
        title: 'Custo real de cada prato controlado',
        description:
          'A ficha técnica dá baixa automática nos ingredientes a cada venda e alerta quando um insumo se aproxima do nível mínimo de reposição.',
      },
      {
        title: 'Gestão de múltiplas unidades em tempo real',
        description:
          'Acompanhe faturamento, produtos mais vendidos, fechamento de caixa e indicadores pelo aplicativo e painel gerencial na nuvem.',
      },
    ],
    moduleGroups: [
      {
        id: 'pdv-salao',
        title: 'PDV e Atendimento de Salão',
        summary: 'Operação híbrida e flexível em qualquer dispositivo.',
        items: [
          'PDV híbrido com continuidade offline',
          'Uso em PC, tablet, smartphone, totem e maquininha inteligente',
          'Integração TEF com principais adquirentes',
          'Controle visual de mesas e comandas',
          'App móvel para garçons e cardápio digital por QR Code',
        ],
      },
      {
        id: 'delivery-cozinha',
        title: 'Delivery e Produção (KDS)',
        summary: 'Pedidos organizados sem depender de papéis perdidos.',
        items: [
          'Hub de delivery integrando iFood, Rappi e outros canais',
          'Canal próprio de delivery sem comissão por pedido',
          'KDS (tela de cozinha e bar) por praça de preparo',
          'Impressão térmica automática por setor',
          'Acompanhamento de tempo de espera e expedição',
        ],
      },
      {
        id: 'estoque-fiscal-cplug',
        title: 'Estoque, Ficha Técnica e Fiscal',
        summary: 'Precisão operacional e conformidade no fechamento.',
        items: [
          'Baixa automática de insumos por ficha técnica',
          'Controle de grade (tamanhos, sabores e variações)',
          'Integração com balanças comerciais',
          'Emissão integrada de NFC-e e NF-e',
          'Alertas de estoque mínimo e reposição',
        ],
      },
      {
        id: 'gestao-cplug',
        title: 'Financeiro, BI e Fidelidade',
        summary: 'Visão clara do resultado e retenção de clientes.',
        items: [
          'Fluxo de caixa, contas a pagar e a receber',
          'Conciliação de cartões e meios de pagamento',
          'Relatórios gerenciais e aplicativo de gestão',
          'Painéis para redes e múltiplas lojas',
          'Programas de fidelidade e cashback',
        ],
      },
    ],
    faqs: [
      {
        question: 'Qual a diferença entre o CPlug e o ERP Beaver?',
        answer:
          'São soluções distintas e complementares. O CPlug é especializado em automação comercial, frente de caixa ágil, mesas, comandas, cozinha (KDS) e delivery para alimentação e varejo rápido. Já o ERP Beaver é focado em retaguarda empresarial completa, serviços, CRM, compras, expedição e gestão multiárea.',
      },
      {
        question: 'O CPlug funciona para restaurantes pequenos e também redes?',
        answer:
          'Sim. A estrutura modular atende desde lanchonetes, cafés e pequenos estabelecimentos até restaurantes de alto movimento e operações com múltiplas unidades.',
      },
      {
        question: 'Posso contratar ou testar pelo link oficial da Beaver?',
        answer:
          'Sim. O botão de experimentação direciona diretamente ao link oficial de revenda autorizada da Beaver no CPlug, e você também pode solicitar apoio consultivo da nossa equipe antes da implantação.',
      },
    ],
    contactSubject: 'cplug',
    primaryCtaLabel: 'Solicitar demonstração do CPlug',
    externalLinks: [
      {
        label: 'Experimentar o CPlug',
        url: SITE_CONFIG.links.cplugResale,
        variant: 'primary',
      },
    ],
    seo: {
      title: 'CPlug – Sistema PDV, Delivery e Gestão para Restaurantes',
      description:
        'Automação comercial CPlug comercializada pela Beaver: PDV offline, mesas, comandas, cardápio QR Code, KDS, Hub Delivery, estoque com ficha técnica e NFC-e.',
      applicationCategory: 'BusinessApplication',
    },
  },
  {
    id: 'nexclin',
    slug: '/solucoes/nexclin',
    name: 'NexClin',
    categoryLabel: 'Produto Próprio Beaver',
    ownership: 'proprio',
    ownershipLabel: 'Plataforma SaaS desenvolvida pela Beaver',
    shortTagline: 'Gestão inteligente para clínicas, consultórios e profissionais de saúde.',
    heroTitle: 'Tecnologia própria da Beaver pensada para a rotina real de clínicas e profissionais de saúde.',
    heroDescription:
      'O NexClin é uma plataforma SaaS criada e evoluída pela Beaver Soluções em Tecnologia. Organiza pacientes, agendas multiprofissionais, especialidades, serviços, prontuários e rotinas administrativas com integração ao Google Calendar e controle rigoroso de acessos.',
    image: SITE_MEDIA.nexclinClinic,
    accentKey: 'teal',
    targetAudience: [
      'Clínicas médicas e odontológicas',
      'Psicólogos, fisioterapeutas e nutricionistas',
      'Clínicas multiprofissionais e estúdios de estética',
      'Profissionais independentes de saúde e bem-estar',
    ],
    outcomes: [
      {
        title: 'Agenda organizada sem conflito de horários',
        description:
          'Controle disponibilidade por profissional, especialidade e serviço com visualização clara e sincronização integrada ao Google Calendar.',
      },
      {
        title: 'Histórico clínico e administrativo centralizado',
        description:
          'Mantenha dados cadastrais de pacientes, documentos e registros de atendimento reunidos em um ambiente único, rápido e seguro.',
      },
      {
        title: 'Gestão de equipe com permissões granulares',
        description:
          'Defina exatamente o que gestores, recepção e profissionais de saúde podem visualizar ou editar, alinhado às boas práticas da LGPD.',
      },
      {
        title: 'Evolução contínua com suporte de quem desenvolve',
        description:
          'Por ser um produto proprietário da Beaver, o NexClin oferece contato direto com a equipe de engenharia e roadmap focado nas necessidades reais das clínicas.',
      },
    ],
    moduleGroups: [
      {
        id: 'agenda-servicos',
        title: 'Agenda e Serviços',
        summary: 'Visibilidade total da operação diária da clínica.',
        items: [
          'Agendamento de consultas por dia, semana e profissional',
          'Controle de disponibilidade, horários e bloqueios',
          'Integração nativa com Google Calendar',
          'Gestão de serviços e especialidades atendidas',
          'Organização de atendimentos para profissionais independentes ou equipes',
        ],
      },
      {
        id: 'pacientes-clinica',
        title: 'Pacientes e Prontuário',
        summary: 'Atendimento ágil da recepção ao consultório.',
        items: [
          'Cadastro completo e centralizado de pacientes',
          'Registro de histórico de consultas e acompanhamentos',
          'Apoio às rotinas clínicas e registros administrativos',
          'Consulta rápida durante o atendimento',
          'Estrutura voltada a múltiplas especialidades',
        ],
      },
      {
        id: 'administrativo-seguranca',
        title: 'Administração e Permissões',
        summary: 'Governança, automação e privacidade de dados.',
        items: [
          'Gestão de clínicas, unidades e profissionais de saúde',
          'Controle de usuários e níveis de permissão',
          'Automação de rotinas administrativas',
          'Ambiente em nuvem com acesso seguro',
          'Boas práticas de proteção e tratamento de dados (LGPD)',
        ],
      },
    ],
    faqs: [
      {
        question: 'O NexClin é desenvolvido pela própria Beaver?',
        answer:
          'Sim. O NexClin é um produto SaaS desenvolvido e mantido pela Beaver Soluções em Tecnologia, com site e plataforma dedicados.',
      },
      {
        question: 'Como funciona a integração com o Google Calendar?',
        answer:
          'A integração permite sincronizar os agendamentos da clínica com o Google Calendar dos profissionais, facilitando o acompanhamento de horários pelo computador ou celular.',
      },
      {
        question: 'Serve tanto para consultórios individuais quanto para clínicas com equipe?',
        answer:
          'Sim. A estrutura de especialidades, profissionais, agendas e permissões de acesso foi desenhada para escalar do profissional autônomo à clínica multiprofissional.',
      },
      {
        question: 'Como acessar ou conhecer mais detalhes da plataforma?',
        answer:
          'Você pode visitar o site oficial do NexClin, acessar diretamente a aplicação ou solicitar uma demonstração guiada com a equipe da Beaver.',
      },
    ],
    contactSubject: 'nexclin',
    primaryCtaLabel: 'Solicitar demonstração do NexClin',
    externalLinks: [
      {
        label: 'Conheça o NexClin',
        url: SITE_CONFIG.links.nexclinSite,
        variant: 'secondary',
      },
      {
        label: 'Acesse a plataforma',
        url: SITE_CONFIG.links.nexclinApp,
        variant: 'primary',
      },
    ],
    seo: {
      title: 'NexClin – Sistema de Gestão para Clínicas | Produto Beaver',
      description:
        'NexClin é o software SaaS desenvolvido pela Beaver para gestão de clínicas: pacientes, profissionais, especialidades, agenda, Google Calendar e permissões.',
      applicationCategory: 'HealthApplication',
    },
  },
];

export interface ServiceItem {
  id: string;
  index: string;
  category: 'consultoria' | 'dados-automacao' | 'desenvolvimento' | 'suporte';
  categoryLabel: string;
  title: string;
  problem: string;
  outcome: string;
  deliverables: string[];
  contactSubject: ContactSubjectId;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'consultoria-ti',
    index: '01',
    category: 'consultoria',
    categoryLabel: 'Consultoria',
    title: 'Consultoria em Tecnologia da Informação',
    problem: 'Decisões de tecnologia desconectadas do orçamento e dos objetivos do negócio.',
    outcome: 'Diagnóstico claro da operação e roadmap prático de ferramentas, infraestrutura e processos.',
    deliverables: ['Diagnóstico de processos e sistemas', 'Recomendação técnica neutra', 'Planejamento de evolução digital'],
    contactSubject: 'consultoria-ti',
  },
  {
    id: 'implantacao-sistemas',
    index: '02',
    category: 'consultoria',
    categoryLabel: 'Consultoria',
    title: 'Implantação de Sistemas Empresariais',
    problem: 'Softwares contratados que ficam subutilizados por falta de parametrização e adoção da equipe.',
    outcome: 'Implantação estruturada com migração organizada de dados e treinamento voltado à rotina real.',
    deliverables: ['Levantamento de requisitos e cadastros', 'Parametrização operacional e fiscal', 'Acompanhamento de virada assistida'],
    contactSubject: 'erp-beaver',
  },
  {
    id: 'power-bi-dashboards',
    index: '03',
    category: 'dados-automacao',
    categoryLabel: 'Dados e BI',
    title: 'Power BI e Dashboards Gerenciais',
    problem: 'Decisões tomadas no escuro ou com horas gastas consolidando planilhas manualmente.',
    outcome: 'Painéis visuais atualizados com indicadores de vendas, margem, financeiro e produtividade.',
    deliverables: ['Modelagem de dados e KPIs', 'Dashboards executivos em Power BI', 'Automação de atualização de relatórios'],
    contactSubject: 'consultoria-ti',
  },
  {
    id: 'automacao-processos',
    index: '04',
    category: 'dados-automacao',
    categoryLabel: 'Dados e BI',
    title: 'Automação de Processos e Fluxos',
    problem: 'Tarefas repetitivas consumindo tempo da equipe e gerando erros operacionais.',
    outcome: 'Fluxos automatizados conectando formulários, sistemas, alertas e rotinas administrativas.',
    deliverables: ['Mapeamento de gargalos repetitivos', 'Orquestração de fluxos e notificações', 'Padronização operacional'],
    contactSubject: 'desenvolvimento',
  },
  {
    id: 'desenvolvimento-sistemas',
    index: '05',
    category: 'desenvolvimento',
    categoryLabel: 'Desenvolvimento',
    title: 'Desenvolvimento de Sistemas Sob Medida',
    problem: 'Regras de negócio específicas que nenhum software genérico atende por completo.',
    outcome: 'Aplicações web e ferramentas internas criadas exatamente para o fluxo da sua empresa.',
    deliverables: ['Arquitetura e interface responsiva', 'Regras de negócio e permissões', 'Implantação e evolução assistida'],
    contactSubject: 'desenvolvimento',
  },
  {
    id: 'integracao-apis',
    index: '06',
    category: 'desenvolvimento',
    categoryLabel: 'Desenvolvimento',
    title: 'Integração de Sistemas e APIs',
    problem: 'Sistemas que não conversam entre si, obrigando a equipe a redigitar dados.',
    outcome: 'Troca segura e automatizada de informações entre ERP, plataformas web, agendas e ferramentas externas.',
    deliverables: ['Conectores entre plataformas', 'Sincronização via REST API e webhooks', 'Monitoramento de falhas'],
    contactSubject: 'desenvolvimento',
  },
  {
    id: 'excel-powerquery-vba',
    index: '07',
    category: 'dados-automacao',
    categoryLabel: 'Dados e BI',
    title: 'Excel Avançado, Power Query e VBA',
    problem: 'Planilhas lentas, frágeis e dependentes de consolidação manual toda semana.',
    outcome: 'Bases tratadas automaticamente, relatórios confiáveis e rotinas aceleradas com VBA.',
    deliverables: ['Tratamento de dados com Power Query', 'Automação de rotinas em VBA', 'Relatórios gerenciais estruturados'],
    contactSubject: 'consultoria-ti',
  },
  {
    id: 'banco-dados-relatorios',
    index: '08',
    category: 'desenvolvimento',
    categoryLabel: 'Desenvolvimento',
    title: 'Banco de Dados e Relatórios Gerenciais',
    problem: 'Informações dispersas sem estrutura confiável para auditoria e análise histórica.',
    outcome: 'Estruturas relacionais organizadas e consultas rápidas para dar base aos sistemas e ao BI.',
    deliverables: ['Modelagem e saneamento de dados', 'Consultas e relatórios sob demanda', 'Boas práticas de segurança e backup'],
    contactSubject: 'desenvolvimento',
  },
  {
    id: 'suporte-planejamento-ti',
    index: '09',
    category: 'suporte',
    categoryLabel: 'Suporte',
    title: 'Suporte Técnico e Gestão de TI',
    problem: 'Paradas inesperadas e ausência de acompanhamento técnico especializado.',
    outcome: 'Atendimento ágil, prevenção de falhas e alinhamento contínuo da tecnologia à operação.',
    deliverables: ['Orientação técnica e resolução de incidentes', 'Apoio à gestão de fornecedores de TI', 'Planejamento de melhorias contínuas'],
    contactSubject: 'suporte',
  },
];

export interface TrainingItem {
  id: string;
  title: string;
  category: string;
  audience: string;
  summary: string;
  topics: string[];
}

export const TRAININGS: TrainingItem[] = [
  {
    id: 'excel',
    title: 'Excel Empresarial',
    category: 'Produtividade e Dados',
    audience: 'Equipes administrativas, financeiras e comerciais',
    summary: 'Do uso produtivo no dia a dia à construção de controles confiáveis, fórmulas essenciais e tabelas dinâmicas.',
    topics: ['Organização de bases e validação', 'Funções de negócio e análise', 'Tabelas e gráficos dinâmicos'],
  },
  {
    id: 'power-bi',
    title: 'Power BI e Business Intelligence',
    category: 'Análise Gerencial',
    audience: 'Gestores, analistas e lideranças',
    summary: 'Transforme dados operacionais em painéis claros para acompanhamento de metas e tomada de decisão.',
    topics: ['Conexão e modelagem de dados', 'Indicadores e medidas de negócio', 'Publicação e leitura executiva'],
  },
  {
    id: 'power-query',
    title: 'Power Query',
    category: 'Automação de Dados',
    audience: 'Profissionais que consolidam relatórios recorrentes',
    summary: 'Automatize limpeza, padronização e cruzamento de arquivos sem retrabalho mensal.',
    topics: ['Importação de múltiplas fontes', 'Limpeza e transformação repetível', 'Atualização em um clique'],
  },
  {
    id: 'vba',
    title: 'Automação com VBA',
    category: 'Automação de Planilhas',
    audience: 'Equipes com rotinas complexas no Excel',
    summary: 'Desenvolvimento prático de macros estruturadas para eliminar tarefas repetitivas e reduzir falhas manuais.',
    topics: ['Lógica aplicada a rotinas de escritório', 'Formulários e validações internas', 'Geração automática de relatórios'],
  },
  {
    id: 'banco-de-dados',
    title: 'Banco de Dados e Fundamentos SQL',
    category: 'Tecnologia e Dados',
    audience: 'Equipes de TI, BI e analistas técnicos',
    summary: 'Boas práticas para estruturar, consultar e cruzar informações em bases relacionais com segurança.',
    topics: ['Modelagem relacional essencial', 'Consultas estruturadas de análise', 'Integridade e organização de registros'],
  },
  {
    id: 'informatica-empresarial',
    title: 'Informática Empresarial',
    category: 'Capacitação Base',
    audience: 'Equipes operacionais e atendimento',
    summary: 'Uso produtivo e seguro de recursos digitais, ferramentas colaborativas e rotina de escritório.',
    topics: ['Produtividade e organização de arquivos', 'Ferramentas em nuvem', 'Boas práticas de segurança digital'],
  },
  {
    id: 'sistemas-gestao',
    title: 'Capacitação em Sistemas de Gestão',
    category: 'Implantação',
    audience: 'Usuários de ERP, PDV e plataformas corporativas',
    summary: 'Treinamento prático adaptado aos processos da empresa para acelerar a adoção dos sistemas contratados.',
    topics: ['Fluxos diários de vendas, estoque e caixa', 'Rotinas fiscais básicas', 'Boas práticas de uso e conferência'],
  },
];

export interface SegmentItem {
  id: string;
  name: string;
  challenge: string;
  recommendedSolutions: SolutionId[];
  recommendedServices: string[];
  summary: string;
}

export const SEGMENTS: SegmentItem[] = [
  {
    id: 'comercio-varejista',
    name: 'Comércio Varejista',
    challenge: 'Controle de estoque em tempo real, agilidade no caixa e visão clara de margem por produto.',
    recommendedSolutions: ['erp-beaver', 'cplug'],
    recommendedServices: ['Implantação de sistemas', 'Capacitação em sistemas de gestão'],
    summary: 'Unifica frente de caixa, emissão fiscal, estoque e financeiro para acabar com divergências entre loja e retaguarda.',
  },
  {
    id: 'distribuidoras',
    name: 'Distribuidoras',
    challenge: 'Gestão de múltiplos depósitos, compras, faturamento NF-e/CT-e e controle de expedição.',
    recommendedSolutions: ['erp-beaver'],
    recommendedServices: ['Implantação de sistemas', 'Power BI e Dashboards', 'Integração de APIs'],
    summary: 'Organiza pedidos, carteira de clientes, reposição e análise de giro para proteger o capital de giro.',
  },
  {
    id: 'restaurantes-alimentacao',
    name: 'Restaurantes e Alimentação',
    challenge: 'Filas no salão, pedidos espalhados em aplicativos e falta de controle de insumos por receita.',
    recommendedSolutions: ['cplug'],
    recommendedServices: ['Implantação e parametrização', 'Treinamento da equipe de caixa e salão'],
    summary: 'Integra PDV, mesas, comandas, cardápio QR Code, cozinha (KDS), Hub Delivery e ficha técnica em um fluxo contínuo.',
  },
  {
    id: 'clinicas-saude',
    name: 'Clínicas e Profissionais de Saúde',
    challenge: 'Agendas conflitantes, informações de pacientes dispersas e falta de controle de permissões.',
    recommendedSolutions: ['nexclin'],
    recommendedServices: ['Consultoria em TI', 'Automação de processos'],
    summary: 'Com o NexClin (produto próprio Beaver), centraliza pacientes, especialidades, agendas com Google Calendar e gestão administrativa.',
  },
  {
    id: 'prestadores-servicos',
    name: 'Prestadores de Serviços',
    challenge: 'Controle de ordens de serviço, contratos recorrentes, faturamento NFS-e e inadimplência.',
    recommendedSolutions: ['erp-beaver'],
    recommendedServices: ['Consultoria em TI', 'Automação de processos', 'Excel, Power Query e VBA'],
    summary: 'Padroniza o ciclo da proposta até a emissão da nota de serviço e o acompanhamento financeiro mensal.',
  },
  {
    id: 'pmes',
    name: 'Pequenas e Médias Empresas',
    challenge: 'Crescer de forma organizada sem multiplicar planilhas paralelas e tarefas manuais.',
    recommendedSolutions: ['erp-beaver'],
    recommendedServices: ['Consultoria em TI', 'Treinamentos corporativos', 'Suporte técnico'],
    summary: 'Combina sistema de gestão acessível com apoio próximo de implantação e capacitação da equipe.',
  },
  {
    id: 'automacao-comercial',
    name: 'Empresas com Foco em Automação Comercial',
    challenge: 'Padronizar pontos de venda, meios de pagamento integrados e operação resiliente mesmo offline.',
    recommendedSolutions: ['cplug', 'erp-beaver'],
    recommendedServices: ['Implantação de sistemas', 'Integração de APIs'],
    summary: 'Entrega frente de caixa moderna com TEF, emissão fiscal ágil e integração com a retaguarda.',
  },
  {
    id: 'inteligencia-dados',
    name: 'Inteligência de Dados e Gestão',
    challenge: 'Consolidar dados de diferentes áreas e sistemas para enxergar tendências rapidamente.',
    recommendedSolutions: ['erp-beaver'],
    recommendedServices: ['Power BI e Dashboards', 'Banco de Dados', 'Excel, Power Query e VBA'],
    summary: 'Estrutura bases confiáveis e capacita lideranças a tomar decisões baseadas em evidências.',
  },
];

export interface AuthorizedProject {
  id: string;
  clientName: string;
  segment: string;
  solutionLabel: string;
  summary: string;
  documentedOutcome: string;
  category: 'erp-beaver' | 'cplug' | 'nexclin' | 'servicos';
}

// Keep strictly empty until explicit client publication authorization is provided.
export const AUTHORIZED_PROJECTS: AuthorizedProject[] = [];

export const COMPARISON_ROWS: {
  feature: string;
  erp: string;
  cplug: string;
  nexclin: string;
}[] = [
  {
    feature: 'Origem da solução',
    erp: 'Marca Beaver (White Label)',
    cplug: 'Parceiro autorizado (Revenda)',
    nexclin: 'Produto próprio Beaver',
  },
  {
    feature: 'Perfil principal',
    erp: 'Comércio, serviços, distribuidoras e PMEs',
    cplug: 'Restaurantes, bares, delivery e varejo ágil',
    nexclin: 'Clínicas, consultórios e saúde',
  },
  {
    feature: 'Frente de caixa / Agenda',
    erp: 'PDV offline + TEF',
    cplug: 'PDV híbrido, mesas, comandas, QR Code e KDS',
    nexclin: 'Agenda multiprofissional + Google Calendar',
  },
  {
    feature: 'Diferencial central',
    erp: 'Gestão integrada + Fiscal (IBS/CBS) + BI e IA',
    cplug: 'Hub Delivery + ficha técnica + múltiplos canais',
    nexclin: 'Pacientes, especialidades e permissões LGPD',
  },
  {
    feature: 'Acompanhamento Beaver',
    erp: 'Implantação, treinamento e suporte',
    cplug: 'Link oficial + apoio consultivo',
    nexclin: 'Evolução e suporte direto de quem desenvolve',
  },
];
