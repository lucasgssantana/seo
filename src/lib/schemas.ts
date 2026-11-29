// Schemas JSON-LD reutilizáveis — centraliza dados estruturados do site
// Referência: schema.org + documentação Google Structured Data
// Conformidade CFP: hasCredential reflete apenas títulos registrados no CRP

export const SITE_URL = 'https://www.psideisyalmeida.com.br';
export const WHATSAPP_NUMBER = '5571996247640';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const professionalServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: 'Deisy Almeida — Psicologia Clínica',
  alternateName: 'Psi. Deisy Almeida',
  description:
    'Psicóloga clínica especializada em Neuropsicologia e Terapia Cognitivo-Comportamental. Atendimento presencial em Salvador/BA e online.',
  url: SITE_URL,
  telephone: `+${WHATSAPP_NUMBER}`,
  hasCredential: 'CRP 03/32796 — Especialista em Neuropsicologia',
  knowsAbout: [
    'Neuropsicologia',
    'Terapia Cognitivo-Comportamental',
    'Avaliação Neuropsicológica',
    'Reabilitação Neuropsicológica',
    'Orientação Parental',
    'Psicoterapia Infantil',
    'Psicoterapia de Adolescentes',
    'Psicoterapia de Adultos',
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Salvador',
    addressRegion: 'BA',
    addressCountry: 'BR',
  },
  areaServed: {
    '@type': 'Place',
    name: 'Salvador e região metropolitana',
  },
  priceRange: 'Sob consulta',
  serviceType: [
    'Psicoterapia individual',
    'Avaliação neuropsicológica',
    'Reabilitação neuropsicológica',
    'Orientação parental',
    'Psicoterapia online',
  ],
  availableLanguage: ['Portuguese'],
};

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Deisy Almeida',
  jobTitle: 'Psicóloga Clínica',
  hasCredential: 'CRP 03/32796 — Especialista em Neuropsicologia',
  knowsAbout: [
    'Neuropsicologia',
    'Terapia Cognitivo-Comportamental',
    'Avaliação Neuropsicológica',
    'Reabilitação Neuropsicológica',
    'Orientação Parental',
  ],
  worksFor: { '@id': `${SITE_URL}/#organization` },
  url: `${SITE_URL}/sobre`,
  // image: '/images/deisy-almeida.jpg', // TODO: adicionar quando foto (P8) for fornecida
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'Deisy Almeida — Psicologia Clínica',
  url: SITE_URL,
  inLanguage: 'pt-BR',
  publisher: { '@id': `${SITE_URL}/#organization` },
};

/**
 * Gera um schema BreadcrumbList a partir de uma lista de itens.
 * O último item recebe apenas "name" (página atual, sem link).
 */
export function breadcrumbSchema(
  items: Array<{ name: string; url?: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => {
      const position = index + 1;
      const isLast = index === items.length - 1;
      return {
        '@type': 'ListItem',
        position,
        name: item.name,
        ...(isLast ? {} : { item: `${SITE_URL}${item.url ?? '/'}` }),
      };
    }),
  };
}

/**
 * Gera schema FAQPage a partir de pares pergunta/resposta.
 */
export function faqPageSchema(
  questions: Array<{ question: string; answer: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: q.answer,
      },
    })),
  };
}

/**
 * Schema para página de serviço específico.
 */
export function medicalServiceSchema(opts: {
  name: string;
  description: string;
  url: string;
  specialty?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    '@id': `${SITE_URL}${opts.url}#service`,
    name: opts.name,
    description: opts.description,
    url: `${SITE_URL}${opts.url}`,
    provider: { '@id': `${SITE_URL}/#organization` },
    ...(opts.specialty ? { medicalSpecialty: opts.specialty } : {}),
    availableService: {
      '@type': 'MedicalTherapy',
      name: opts.name,
    },
  };
}