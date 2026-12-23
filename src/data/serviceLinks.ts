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
 * 3 serviços complementares por página, priorizando:
 * telhados, hidráulica, elétrica, impermeabilização, gesso/drywall e pintura.
 */
export const RELATED_SERVICES_MAP: Record<string, [string, string, string]> = {
  "construcao-de-casas-e-obras-do-zero": [
    "impermeabilizacao-de-lajes-e-fundacoes",
    "reformas-de-telhados-e-coberturas",
    "instalacoes-eletricas-e-iluminacao",
  ],
  "reformas-residenciais-e-comerciais": [
    "gesso-e-drywall",
    "pintura-profissional-e-efeitos-decorativos",
    "instalacoes-hidraulicas-e-esgoto",
  ],
  "pedreiro-e-mao-de-obra-qualificada": [
    "impermeabilizacao-de-lajes-e-fundacoes",
    "instalacoes-hidraulicas-e-esgoto",
    "reformas-de-telhados-e-coberturas",
  ],
  "alvenaria-estrutural-muros-e-reboco": [
    "impermeabilizacao-de-lajes-e-fundacoes",
    "pintura-profissional-e-efeitos-decorativos",
    "instalacoes-eletricas-e-iluminacao",
  ],
  "reformas-de-telhados-e-coberturas": [
    "impermeabilizacao-de-lajes-e-fundacoes",
    "gesso-e-drywall",
    "pintura-profissional-e-efeitos-decorativos",
  ],
  "instalacoes-hidraulicas-e-esgoto": [
    "impermeabilizacao-de-lajes-e-fundacoes",
    "instalacoes-eletricas-e-iluminacao",
    "gesso-e-drywall",
  ],
  "instalacoes-eletricas-e-iluminacao": [
    "gesso-e-drywall",
    "pintura-profissional-e-efeitos-decorativos",
    "instalacoes-hidraulicas-e-esgoto",
  ],
  "impermeabilizacao-de-lajes-e-fundacoes": [
    "reformas-de-telhados-e-coberturas",
    "pintura-profissional-e-efeitos-decorativos",
    "instalacoes-hidraulicas-e-esgoto",
  ],
  "gesso-e-drywall": [
    "instalacoes-eletricas-e-iluminacao",
    "pintura-profissional-e-efeitos-decorativos",
    "reformas-de-telhados-e-coberturas",
  ],
  "assentamento-de-pisos-e-porcelanatos": [
    "impermeabilizacao-de-lajes-e-fundacoes",
    "instalacoes-hidraulicas-e-esgoto",
    "pintura-profissional-e-efeitos-decorativos",
  ],
  "pintura-profissional-e-efeitos-decorativos": [
    "gesso-e-drywall",
    "impermeabilizacao-de-lajes-e-fundacoes",
    "reformas-de-telhados-e-coberturas",
  ],
  "construcao-e-reforma-de-piscinas-e-gourmet": [
    "impermeabilizacao-de-lajes-e-fundacoes",
    "instalacoes-hidraulicas-e-esgoto",
    "instalacoes-eletricas-e-iluminacao",
  ],
};

export const CROSS_CITY_LINKS_SLUGS = ["cabo-frio", "araruama", "saquarema"] as const;
