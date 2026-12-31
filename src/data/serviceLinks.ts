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
