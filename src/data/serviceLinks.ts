/**
 * Âncoras descritivas e mapeamento de serviços relacionados (linkagem interna SEO).
 */

export const SERVICE_LISTING_ANCHORS: Record<string, string> = {
  "construcao-de-casas-e-obras-do-zero": "Ver construção de casas e obras do zero",
  "reformas-residenciais-e-comerciais": "Ver reformas residenciais e comerciais",
  "pedreiro-e-mao-de-obra-qualificada": "Ver pedreiro e mão de obra qualificada",
  "alvenaria-estrutural-muros-e-reboco": "Ver alvenaria estrutural, muros e reboco",
  "reformas-de-telhados-e-coberturas": "Ver reforma de telhados e coberturas",
  "instalacoes-hidraulicas-e-esgoto": "Ver instalações hidráulicas e esgoto",
  "instalacoes-eletricas-e-iluminacao": "Ver instalações elétricas e iluminação",
  "impermeabilizacao-de-lajes-e-fundacoes": "Ver impermeabilização de lajes e fundações",
  "gesso-e-drywall": "Ver gesso e drywall",
  "assentamento-de-pisos-e-porcelanatos": "Ver assentamento de pisos e porcelanatos",
  "pintura-profissional-e-efeitos-decorativos": "Ver pintura profissional e efeitos decorativos",
  "construcao-e-reforma-de-piscinas-e-gourmet": "Ver construção e reforma de piscinas e áreas gourmet",
};

export const SERVICE_RELATED_ANCHORS: Record<string, string> = {
  "construcao-de-casas-e-obras-do-zero": "Construção de casas e obras do zero",
  "reformas-residenciais-e-comerciais": "Reformas residenciais e comerciais",
  "pedreiro-e-mao-de-obra-qualificada": "Pedreiro e mão de obra qualificada",
  "alvenaria-estrutural-muros-e-reboco": "Alvenaria estrutural, muros e reboco",
  "reformas-de-telhados-e-coberturas": "Reforma de telhados e coberturas",
  "instalacoes-hidraulicas-e-esgoto": "Instalações hidráulicas e esgoto",
  "instalacoes-eletricas-e-iluminacao": "Instalações elétricas e iluminação",
  "impermeabilizacao-de-lajes-e-fundacoes": "Impermeabilização de lajes e fundações",
  "gesso-e-drywall": "Gesso e drywall",
  "assentamento-de-pisos-e-porcelanatos": "Assentamento de pisos e porcelanatos",
  "pintura-profissional-e-efeitos-decorativos": "Pintura profissional e efeitos decorativos",
  "construcao-e-reforma-de-piscinas-e-gourmet": "Construção e reforma de piscinas e áreas gourmet",
};

/**
 * 3 serviços complementares por página, com grafo balanceado:
 * cada um dos 12 serviços envia 3 e recebe exatamente 3 links de relacionados.
 */
export const RELATED_SERVICES_MAP: Record<string, [string, string, string]> = {
  "construcao-de-casas-e-obras-do-zero": [
    "alvenaria-estrutural-muros-e-reboco",
    "reformas-de-telhados-e-coberturas",
    "instalacoes-eletricas-e-iluminacao",
  ],
  "reformas-residenciais-e-comerciais": [
    "gesso-e-drywall",
    "pedreiro-e-mao-de-obra-qualificada",
    "assentamento-de-pisos-e-porcelanatos",
  ],
  "pedreiro-e-mao-de-obra-qualificada": [
    "alvenaria-estrutural-muros-e-reboco",
    "construcao-de-casas-e-obras-do-zero",
    "impermeabilizacao-de-lajes-e-fundacoes",
  ],
  "alvenaria-estrutural-muros-e-reboco": [
    "impermeabilizacao-de-lajes-e-fundacoes",
    "pedreiro-e-mao-de-obra-qualificada",
    "construcao-de-casas-e-obras-do-zero",
  ],
  "reformas-de-telhados-e-coberturas": [
    "impermeabilizacao-de-lajes-e-fundacoes",
    "instalacoes-hidraulicas-e-esgoto",
    "pintura-profissional-e-efeitos-decorativos",
  ],
  "instalacoes-hidraulicas-e-esgoto": [
    "assentamento-de-pisos-e-porcelanatos",
    "construcao-e-reforma-de-piscinas-e-gourmet",
    "reformas-residenciais-e-comerciais",
  ],
  "instalacoes-eletricas-e-iluminacao": [
    "gesso-e-drywall",
    "reformas-residenciais-e-comerciais",
    "construcao-e-reforma-de-piscinas-e-gourmet",
  ],
  "impermeabilizacao-de-lajes-e-fundacoes": [
    "reformas-de-telhados-e-coberturas",
    "construcao-e-reforma-de-piscinas-e-gourmet",
    "alvenaria-estrutural-muros-e-reboco",
  ],
  "gesso-e-drywall": [
    "instalacoes-eletricas-e-iluminacao",
    "pintura-profissional-e-efeitos-decorativos",
    "reformas-residenciais-e-comerciais",
  ],
  "assentamento-de-pisos-e-porcelanatos": [
    "instalacoes-hidraulicas-e-esgoto",
    "pedreiro-e-mao-de-obra-qualificada",
    "pintura-profissional-e-efeitos-decorativos",
  ],
  "pintura-profissional-e-efeitos-decorativos": [
    "gesso-e-drywall",
    "assentamento-de-pisos-e-porcelanatos",
    "reformas-de-telhados-e-coberturas",
  ],
  "construcao-e-reforma-de-piscinas-e-gourmet": [
    "instalacoes-hidraulicas-e-esgoto",
    "instalacoes-eletricas-e-iluminacao",
    "construcao-de-casas-e-obras-do-zero",
  ],
};

export const CROSS_CITY_LINKS_SLUGS = ["cabo-frio", "araruama", "saquarema"] as const;

/**
 * Âncoras descritivas únicas por cidade apontando para /cidades/ (sem repetição).
 */
export const CITIES_INDEX_ANCHORS: Record<string, string> = {
  "sao-pedro-da-aldeia": "Todas as cidades atendidas na Região dos Lagos",
  "cabo-frio": "Área de atendimento completa no litoral fluminense",
  "armacao-dos-buzios": "Veja onde atendemos na Região dos Lagos",
  "arraial-do-cabo": "Mapa completo das cidades atendidas",
  "iguaba-grande": "Outras regiões e municípios atendidos",
  "araruama": "Confira a cobertura regional de obras",
  "saquarema": "Conheça todos os municípios com atendimento",
};

/**
 * Variações naturais de texto-âncora por serviço e por cidade (reduz repetição de âncora exata).
 */
const SERVICE_VARIATIONS_BY_CITY: Record<string, Record<string, string>> = {
  "sao-pedro-da-aldeia": {
    "construcao-de-casas-e-obras-do-zero": "Construção residencial do zero",
    "reformas-residenciais-e-comerciais": "Reforma de casas e comércios",
    "pedreiro-e-mao-de-obra-qualificada": "Pedreiro de confiança",
    "alvenaria-estrutural-muros-e-reboco": "Muros, alvenaria e reboco",
    "reformas-de-telhados-e-coberturas": "Telhadista e reforma de telhados",
    "instalacoes-hidraulicas-e-esgoto": "Encanador e rede hidráulica",
    "instalacoes-eletricas-e-iluminacao": "Eletricista e quadros elétricos",
    "impermeabilizacao-de-lajes-e-fundacoes": "Impermeabilização de lajes",
    "gesso-e-drywall": "Forros de gesso e drywall",
    "assentamento-de-pisos-e-porcelanatos": "Colocação de pisos e porcelanato",
    "pintura-profissional-e-efeitos-decorativos": "Pintura residencial e fachadas",
    "construcao-e-reforma-de-piscinas-e-gourmet": "Piscinas e área gourmet",
  },
  "cabo-frio": {
    "construcao-de-casas-e-obras-do-zero": "Casas do zero em Cabo Frio e Tamoios",
    "reformas-residenciais-e-comerciais": "Modernização de imóveis e pousadas",
    "pedreiro-e-mao-de-obra-qualificada": "Mão de obra de pedreiro",
    "alvenaria-estrutural-muros-e-reboco": "Alvenaria e muros reforçados",
    "reformas-de-telhados-e-coberturas": "Troca de telhas e coberturas",
    "instalacoes-hidraulicas-e-esgoto": "Redes de água e esgoto",
    "instalacoes-eletricas-e-iluminacao": "Instalação elétrica e iluminação LED",
    "impermeabilizacao-de-lajes-e-fundacoes": "Manta asfáltica em lajes e vigas",
    "gesso-e-drywall": "Teto rebaixado e divisórias drywall",
    "assentamento-de-pisos-e-porcelanatos": "Porcelanato retificado na orla",
    "pintura-profissional-e-efeitos-decorativos": "Pintura contra maresia e texturas",
    "construcao-e-reforma-de-piscinas-e-gourmet": "Área de lazer e piscina de alvenaria",
  },
  "armacao-dos-buzios": {
    "construcao-de-casas-e-obras-do-zero": "Obras residenciais de alto padrão",
    "reformas-residenciais-e-comerciais": "Reformas em condomínios e pousadas",
    "pedreiro-e-mao-de-obra-qualificada": "Equipe própria de pedreiros",
    "alvenaria-estrutural-muros-e-reboco": "Muros de arrimo e alvenaria",
    "reformas-de-telhados-e-coberturas": "Coberturas e telhados coloniais",
    "instalacoes-hidraulicas-e-esgoto": "Hidráulica predial e cisternas",
    "instalacoes-eletricas-e-iluminacao": "Projeto elétrico e luminotécnico",
    "impermeabilizacao-de-lajes-e-fundacoes": "Proteção contra umidade em encostas",
    "gesso-e-drywall": "Rebaixamento de gesso e drywall",
    "assentamento-de-pisos-e-porcelanatos": "Assentamento de pedras e porcelanato",
    "pintura-profissional-e-efeitos-decorativos": "Acabamento e pintura emborrachada",
    "construcao-e-reforma-de-piscinas-e-gourmet": "Piscinas, decks e área gourmet",
  },
  "arraial-do-cabo": {
    "construcao-de-casas-e-obras-do-zero": "Construção em restinga e encosta",
    "reformas-residenciais-e-comerciais": "Ampliação de pavimentos e reformas",
    "pedreiro-e-mao-de-obra-qualificada": "Oficiais de alvenaria e acabamento",
    "alvenaria-estrutural-muros-e-reboco": "Contenção, blocos e reboco forte",
    "reformas-de-telhados-e-coberturas": "Amarração de telhados contra ventos",
    "instalacoes-hidraulicas-e-esgoto": "Tubulações e drenagem pluvial",
    "instalacoes-eletricas-e-iluminacao": "Quadros DR/DPS e fiação segura",
    "impermeabilizacao-de-lajes-e-fundacoes": "Impermeabilização de lajes expostas",
    "gesso-e-drywall": "Forro de gesso e sancas",
    "assentamento-de-pisos-e-porcelanatos": "Pisos cerâmicos e porcelanatos",
    "pintura-profissional-e-efeitos-decorativos": "Pintura elastomérica externa",
    "construcao-e-reforma-de-piscinas-e-gourmet": "Churrasqueiras e piscinas de concreto",
  },
  "iguaba-grande": {
    "construcao-de-casas-e-obras-do-zero": "Casas térreas e sobrados do zero",
    "reformas-residenciais-e-comerciais": "Reforma completa de residências",
    "pedreiro-e-mao-de-obra-qualificada": "Mestre de obras e pedreiros",
    "alvenaria-estrutural-muros-e-reboco": "Muros de divisa e reboco desempenado",
    "reformas-de-telhados-e-coberturas": "Telhados ventilados e calhas",
    "instalacoes-hidraulicas-e-esgoto": "Instalações de água fria e quente",
    "instalacoes-eletricas-e-iluminacao": "Manutenção elétrica e tomadas",
    "impermeabilizacao-de-lajes-e-fundacoes": "Vedação de baldrames e lajes",
    "gesso-e-drywall": "Paredes e forros em drywall",
    "assentamento-de-pisos-e-porcelanatos": "Nivelamento a laser de porcelanato",
    "pintura-profissional-e-efeitos-decorativos": "Pintura interna e grafiato",
    "construcao-e-reforma-de-piscinas-e-gourmet": "Quiosques, varandas e piscinas",
  },
  "araruama": {
    "construcao-de-casas-e-obras-do-zero": "Obras em condomínios fechados",
    "reformas-residenciais-e-comerciais": "Reformas de casas e lojas",
    "pedreiro-e-mao-de-obra-qualificada": "Empreitada de pedreiro qualificado",
    "alvenaria-estrutural-muros-e-reboco": "Fechamento de lotes e emboço",
    "reformas-de-telhados-e-coberturas": "Manutenção e reforma de telhados",
    "instalacoes-hidraulicas-e-esgoto": "Caixas de gordura e pressurização",
    "instalacoes-eletricas-e-iluminacao": "Circuitos de ar-condicionado e luz",
    "impermeabilizacao-de-lajes-e-fundacoes": "Argamassa polimérica e manta",
    "gesso-e-drywall": "Sancas iluminadas em gesso",
    "assentamento-de-pisos-e-porcelanatos": "Grandes formatos e corte 45°",
    "pintura-profissional-e-efeitos-decorativos": "Cimento queimado e pintura externa",
    "construcao-e-reforma-de-piscinas-e-gourmet": "Piscinas e espaços gourmet",
  },
  "saquarema": {
    "construcao-de-casas-e-obras-do-zero": "Casas de praia e obras completas",
    "reformas-residenciais-e-comerciais": "Reformas em Itaúna, Vilatur e Bacaxá",
    "pedreiro-e-mao-de-obra-qualificada": "Serviços de pedreiro e contrapiso",
    "alvenaria-estrutural-muros-e-reboco": "Alvenaria protegida contra salitre",
    "reformas-de-telhados-e-coberturas": "Reforma de coberturas e rufos",
    "instalacoes-hidraulicas-e-esgoto": "Encanamento, esgoto e reservatórios",
    "instalacoes-eletricas-e-iluminacao": "Aterramento e fiação anti-chama",
    "impermeabilizacao-de-lajes-e-fundacoes": "Impermeabilização dupla de alicerces",
    "gesso-e-drywall": "Divisórias acústicas e forro drywall",
    "assentamento-de-pisos-e-porcelanatos": "Revestimentos antiderrapantes e pisos",
    "pintura-profissional-e-efeitos-decorativos": "Tintas acrílicas e hidrorrepelentes",
    "construcao-e-reforma-de-piscinas-e-gourmet": "Lazer completo com piscina",
  },
};

export function getCityServiceCardAnchor(
  citySlug: string,
  cityName: string,
  serviceSlug: string,
  serviceName: string
): string {
  const base = SERVICE_VARIATIONS_BY_CITY[citySlug]?.[serviceSlug] || serviceName;
  return base.toLowerCase().includes(cityName.toLowerCase()) ? base : `${base} em ${cityName}`;
}

export function getServiceCityCardAnchor(
  serviceSlug: string,
  serviceName: string,
  citySlug: string,
  cityName: string
): string {
  const base = SERVICE_VARIATIONS_BY_CITY[citySlug]?.[serviceSlug] || serviceName;
  return base.toLowerCase().includes(cityName.toLowerCase()) ? base : `${base} em ${cityName}`;
}

/**
 * Links contextuais em prosa dentro da descrição dos serviços fortes (somente quando há suporte real no texto).
 */
export const SERVICE_PROSE_LINKS: Record<
  string,
  { term: string; href: string; anchor?: string }[]
> = {
  "construcao-de-casas-e-obras-do-zero": [
    {
      term: "telhados",
      href: "/servicos/reformas-de-telhados-e-coberturas/",
      anchor: "execução de telhados e coberturas",
    },
    {
      term: "fundações em brocas e sapatas",
      href: "/servicos/impermeabilizacao-de-lajes-e-fundacoes/",
      anchor: "fundações em brocas e sapatas impermeabilizadas",
    },
  ],
  "reformas-residenciais-e-comerciais": [
    {
      term: "revitalização total",
      href: "/servicos/instalacoes-eletricas-e-iluminacao/",
      anchor: "revitalização elétrica e de ambientes",
    },
    {
      term: "alterações de layout arquitetônico",
      href: "/servicos/instalacoes-hidraulicas-e-esgoto/",
      anchor: "adaptação de layout e pontos hidráulicos",
    },
  ],
  "assentamento-de-pisos-e-porcelanatos": [
    {
      term: "rejunte epóxi ou acrílico",
      href: "/servicos/pintura-profissional-e-efeitos-decorativos/",
      anchor: "rejunte epóxi ou acrílico antes da pintura final",
    },
    {
      term: "nichos e quinas",
      href: "/servicos/gesso-e-drywall/",
      anchor: "nichos, quinas e forros de gesso",
    },
  ],
  "construcao-e-reforma-de-piscinas-e-gourmet": [
    {
      term: "bombas, filtros, hidromassagem e cascatas",
      href: "/servicos/instalacoes-hidraulicas-e-esgoto/",
      anchor: "hidráulica de bombas, filtros e cascatas",
    },
    {
      term: "pergolados de madeira ou alumínio",
      href: "/servicos/instalacoes-eletricas-e-iluminacao/",
      anchor: "pergolados com iluminação elétrica em LED",
    },
  ],
};
