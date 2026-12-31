/**
 * Dados da Galeria de Imagens de Obras e Reformas
 * Construtor legalizado em São Pedro da Aldeia RJ com mais de 35 anos de experiência
 */

export interface GalleryItem {
  id: string;
  title: string;
  category: "construcao" | "reforma" | "telhado" | "acabamento" | "gesso" | "lazer";
  description: string;
  imageUrl: string;
  alt: string;
  width?: number;
  height?: number;
  serviceSlug: string;
  serviceAnchor: string;
  secondaryService?: {
    slug: string;
    anchor: string;
  };
}

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "obra-casa-alto-padrao-sao-pedro",
    title: "Construção Residencial em Alvenaria Estrutural",
    category: "construcao",
    description: "Execução completa de fundações, alvenaria de vedação, lajes e cintamento em condomínio fechado em São Pedro da Aldeia RJ.",
    imageUrl: "/assets/aistudio/construcao-residencial-alvenaria-estrutural-sao-pedro-da-aldeia-rj.jpg",
    alt: "Construção residencial em alvenaria de blocos de concreto com pilares armados e trabalhadores em São Pedro da Aldeia RJ",
    width: 1376,
    height: 768,
    serviceSlug: "alvenaria-estrutural-muros-e-reboco",
    serviceAnchor: "Ver alvenaria estrutural, muros e reboco",
    secondaryService: {
      slug: "construcao-de-casas-e-obras-do-zero",
      anchor: "Construção de casas e obras do zero"
    }
  },
  {
    id: "reforma-geral-cobertura-telhado",
    title: "Reforma Estrutural de Telhado e Calhas",
    category: "telhado",
    description: "Substituição de vigamento, madeiramento de lei tratado, manta térmica aluminizada e telhas esmaltadas com acabamento impecável.",
    imageUrl: "/assets/aistudio/reforma-estrutural-telhado-calhas-sao-pedro-da-aldeia-rj.jpg",
    alt: "Estrutura metálica de vigamento de cobertura instalada sobre paredes de blocos cerâmicos em obra residencial em São Pedro da Aldeia RJ",
    width: 1024,
    height: 768,
    serviceSlug: "reformas-de-telhados-e-coberturas",
    serviceAnchor: "Ver reformas de telhados e coberturas"
  },
  {
    id: "assentamento-porcelanato-sala",
    title: "Assentamento de Porcelanato Polido e Retificado",
    category: "acabamento",
    description: "Nivelamento a laser de contrapiso e assentamento milimétrico de porcelanato de grandes formatos em Cabo Frio e região.",
    imageUrl: "/assets/aistudio/assentamento-porcelanato-polido-retificado-sao-pedro-da-aldeia-rj.jpg",
    alt: "Dois profissionais assentando peças de porcelanato bege de grande formato com niveladores, martelo de borracha e desempenadeira dentada",
    width: 896,
    height: 672,
    serviceSlug: "assentamento-de-pisos-e-porcelanatos",
    serviceAnchor: "Ver assentamento de pisos e porcelanatos"
  },
  {
    id: "area-gourmet-churrasqueira-pergolado",
    title: "Construção de Piscinas e Áreas Gourmet com Churrasqueira",
    category: "lazer",
    description: "Execução especializada de piscinas, áreas gourmet integradas, churrasqueiras em alvenaria e pergolados com acabamento de alto padrão em São Pedro da Aldeia e região.",
    imageUrl: "/images/construção de Area gourmet-piscina-pergolado.jpg",
    alt: "Construção de Piscinas e Áreas Gourmet com Churrasqueira e Pergolado em São Pedro da Aldeia",
    serviceSlug: "construcao-e-reforma-de-piscinas-e-gourmet",
    serviceAnchor: "Ver piscinas e áreas gourmet"
  },
  {
    id: "reforma-ampliacao-fachada",
    title: "Reforma e Modernização de Fachada Comercial",
    category: "reforma",
    description: "Revitalização completa de fachada com revestimento 3D, nova rede elétrica, pintura emborrachada e iluminação LED embutida.",
    imageUrl: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
    alt: "Reforma de fachada e ampliação predial com construtor legalizado",
    serviceSlug: "reformas-residenciais-e-comerciais",
    serviceAnchor: "Ver reformas residenciais e comerciais",
    secondaryService: {
      slug: "pintura-profissional-e-efeitos-decorativos",
      anchor: "Pintura profissional e texturas"
    }
  },
  {
    id: "muros-concreto-impermeabilizacao",
    title: "Muros de Fechamento e Impermeabilização Dupla",
    category: "construcao",
    description: "Construção de muros de contenção e fechamento com brocas armadas, cintamento e impermeabilização contra umidade litorânea.",
    imageUrl: "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=800&q=80",
    alt: "Construção de alvenaria e muros reforçados com ferragem protegida contra maresia",
    serviceSlug: "alvenaria-estrutural-muros-e-reboco",
    serviceAnchor: "Ver muros, alvenaria e reboco",
    secondaryService: {
      slug: "impermeabilizacao-de-lajes-e-fundacoes",
      anchor: "Impermeabilização de lajes e fundações"
    }
  },
  {
    id: "forro-drywall-estrutura-metalica",
    title: "Forro Rebaixado em Gesso e Drywall",
    category: "gesso",
    description: "Medição, nivelamento e montagem de estrutura metálica galvanizada para forro rebaixado em drywall e iluminação embutida em São Pedro da Aldeia RJ.",
    imageUrl: "/assets/aistudio/profissional-medindo-estrutura-de-forro-de-drywall-em-sao-pedro-da-aldeia-rj.jpg",
    alt: "Gesseiro medindo estrutura metálica de forro rebaixado em drywall em São Pedro da Aldeia RJ",
    serviceSlug: "gesso-e-drywall",
    serviceAnchor: "Ver gesso, drywall e rebaixamento"
  }
];
