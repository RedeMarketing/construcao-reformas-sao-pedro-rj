/**
 * Dados de Cidades e SEO Local Regional
 * 5 Principais Cidades em Torno de São Pedro da Aldeia RJ
 * Construtor Legalizado com mais de 35 anos de experiência profissional
 */

export interface CityData {
  slug: string;
  name: string;
  state: string;
  stateCode: string;
  isPrimary: boolean;
  seoTitle: string;
  seoDescription: string;
  tagline: string;
  h1Title: string;
  h1Subtext: string;
  heroText: string;
  localGeology: string;
  waterTableNotes: string;
  recommendedDepthEstimate: string;
  neighborhoods: string[];
  condominiums: string[];
  highDemandZones: string[];
  propertyTypes: string[];
  keyLocalBenefits: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
  introHeading?: string;
  introParagraph?: string;
  geologyHeading?: string;
  benefitsHeading?: string;
  neighborhoodsHeading?: string;
  neighborhoodsSubtitle?: string;
  servicesHeading?: string;
  servicesIntro?: string;
  experienceHeading?: string;
  experienceParagraph?: string;
  faqTitle?: string;
  faqSubtitle?: string;
}

export const CITIES_DATA: CityData[] = [
  {
    slug: "sao-pedro-da-aldeia",
    name: "São Pedro da Aldeia",
    state: "Rio de Janeiro",
    stateCode: "RJ",
    isPrimary: true,
    h1Title: "Construção e Reformas em Condomínios em São Pedro da Aldeia RJ",
    h1Subtext: "Base operacional central com equipe completa e mais de 35 anos de tradição. Construção de casas do zero, reformas residenciais e comerciais, telhados e acabamentos em condomínios fechados e todos os bairros aldeenses.",
    seoTitle: "Construção e Reformas em São Pedro da Aldeia RJ | +35 Anos",
    seoDescription: "Empresa legalizada de construtor em São Pedro da Aldeia RJ. Construção de casas do zero, reformas gerais em condomínios fechados, telhados, alvenaria e acabamentos. Equipe completa há mais de 35 anos.",
    tagline: "Base operacional central com equipe completa e mais de 35 anos de tradição",
    heroText: "Construção de casas do zero e reformas em geral em São Pedro da Aldeia. Construtor legalizado com equipe completa de pedreiros, mestres de obras, eletricistas, encanadores e pintores para entregar sua obra com segurança e garantia.",
    localGeology: "O relevo e o solo de São Pedro da Aldeia exigem conhecimento técnico apurado sobre fundações em solo argilo-arenoso e zonas lacustres. Nossas obras empregam sapatas impermeabilizadas, vigas baldrames reforçadas e drenagem adequada para evitar umidade ascendente e garantir estabilidade estrutural definitiva.",
    waterTableNotes: "A proximidade com a laguna em São Pedro da Aldeia exige o uso de cimento de alta resistência a sulfatos e aditivos impermeabilizantes na argamassa para blindar a alvenaria contra o salitre e a umidade do solo.",
    recommendedDepthEstimate: "Fundações profundas ou sapatas corridas conforme laudo de sondagem local",
    neighborhoods: [
      "Centro",
      "Bela Vista",
      "Nova São Pedro",
      "Fluminense",
      "Estação",
      "São José",
      "Porto da Aldeia",
      "Praia Linda",
      "Balneário das Conchas",
      "Poço Fundo",
      "Recanto do Sol",
      "Morro do Milagre",
      "Campo Redondo",
      "Arrastão das Pedras",
      "Vila São Pedro",
      "Jardim Primavera",
      "Colina",
      "Sudoeste",
      "Alecrim",
      "Cruz"
    ],
    condominiums: [
      "Condomínio Blue Garden",
      "Condomínio Reviver I, II e III",
      "Condomínio Reserva dos Ventos",
      "Condomínio Quinta da Aldeia",
      "Condomínio Solar da Aldeia",
      "Condomínio Cisne Branco",
      "Condomínio Viverde São Pedro",
      "Condomínio Mansões da Colina",
      "Loteamento Nova São Pedro",
      "Condomínio Aldeia do Sol"
    ],
    highDemandZones: [
      "Bairro Nobre Nova São Pedro (Polo administrativo e residencial)",
      "Eixo Rodovia RJ-140 (Forte expansão de condomínios horizontais)",
      "Orla da Praia Linda e Balneário das Conchas (Residências de praia e alto padrão)",
      "Bela Vista e Fluminense (Área urbana consolidada com alta procura por reformas)"
    ],
    propertyTypes: [
      "Casas residenciais em loteamentos e condomínios fechados",
      "Residências térreas e sobrados com área gourmet e piscina",
      "Reformas de casas antigas no Centro e bairros tradicionais",
      "Prédios comerciais, lojas e clínicas no polo comercial",
      "Galpões industriais e comerciais ao longo da RJ-140"
    ],
    keyLocalBenefits: [
      "Empresa legalizada de construtor com base operacional própria em São Pedro da Aldeia e mais de 35 anos de tradição comprovada",
      "Equipe completa de profissionais: mestres de obra, pedreiros, encanadores e eletricistas",
      "Atendimento prioritário em todos os condomínios fechados e bairros de São Pedro da Aldeia",
      "Contrato transparente com cronograma de etapas e garantia estrutural por escrito"
    ],
    faqs: [
      {
        question: "Vocês realizam obras completas desde a fundação até o acabamento em São Pedro da Aldeia?",
        answer: "Sim! Trabalhamos na modalidade 'chave na mão' ou por etapas específicas em São Pedro da Aldeia. Nossa equipe completa executa desde a terraplanagem, fundação e alvenaria até a instalação elétrica, hidráulica, pintura e assentamento de porcelanatos."
      },
      {
        question: "Como evitar problemas de umidade e salitre nas construções em São Pedro da Aldeia?",
        answer: "Com mais de 35 anos construindo na cidade, aplicamos impermeabilização química dupla nas vigas baldrames com argamassa polimérica e emulsão asfáltica, além de impermeabilizar as primeiras três fiadas de tijolos, evitando que a umidade suba para as paredes."
      },
      {
        question: "Vocês constroem em condomínios fechados ao longo da RJ-140 e em Nova São Pedro?",
        answer: "Sim, executamos obras do zero e reformas em condomínios como Blue Garden, Reviver, Reserva dos Ventos, Quinta da Aldeia, Cisne Branco e Viverde São Pedro, cumprindo todas as normas e horários internos de cada administração."
      },
      {
        question: "A equipe é registrada e a empresa é legalizada?",
        answer: "Sim, somos empresa legalizada com emissão de contrato de prestação de serviços, responsabilidade técnica e garantia legal, oferecendo total tranquilidade para você e sua família."
      }
    ]
  },
  {
    slug: "cabo-frio",
    name: "Cabo Frio",
    state: "Rio de Janeiro",
    stateCode: "RJ",
    isPrimary: false,
    h1Title: "Construção e Reformas em Condomínios em Cabo Frio e Tamoios RJ",
    h1Subtext: "Especialistas em construções residenciais e reformas reforçadas contra a maresia. Mão de obra legalizada e equipe completa atuando no 1º Distrito e em condomínios de Tamoios.",
    seoTitle: "Construção e Reformas em Cabo Frio RJ | Construtor",
    seoDescription: "Serviços de construção civil e reformas em condomínios em Cabo Frio e Tamoios RJ. Casas do zero, revitalização de fachadas, reformas de telhados e porcelanato. Mais de 35 anos.",
    tagline: "Atendimento especializado em Cabo Frio e no 2º Distrito (Tamoios)",
    heroText: "Executamos construções residenciais e reformas completas em Cabo Frio e Tamoios. Soluções estruturais e acabamentos reforçados contra a intensa maresia litorânea.",
    localGeology: "O solo predominantemente arenoso da planície costeira e a presença de lençol freático elevado em bairros próximos ao Canal do Itajuru, Praia do Forte, Peró e Tamoios demandam baldrames robustos com concreto usinado vibrado e armaduras de aço com cobrimento reforçado de no mínimo 3,5 cm contra a corrosão marítima.",
    waterTableNotes: "A maresia contínua em Cabo Frio exige ferragens com tratamento anticorrosivo, pinturas com tinta emborrachada de alta elasticidade e esquadrias de alumínio com vedação reforçada.",
    recommendedDepthEstimate: "Sapatas isoladas com vigamento travado ou radier conforme o tipo de carga e sondagem em Cabo Frio",
    neighborhoods: [
      "Praia do Forte",
      "Passagem",
      "Braga",
      "São Cristóvão",
      "Peró",
      "Ogiva",
      "Portinho",
      "Novo Portinho",
      "Vila Nova",
      "Jardim Esperança",
      "Palmeiras",
      "Tamoios (Unamar, Aquarius, Santo Antônio)"
    ],
    condominiums: [
      "Condomínio Terras Alphaville Cabo Frio",
      "Condomínio dos Pássaros",
      "Condomínio Bosque do Peró",
      "Condomínio Dunas do Peró",
      "Condomínio Verão Vermelho (Tamoios)",
      "Condomínio Santa Margarida",
      "Condomínio Viva Boa Vista",
      "Condomínio Residencial Ogiva",
      "Condomínio Náutico Cabo Frio"
    ],
    highDemandZones: [
      "Novo Portinho e Passagem (Bairros nobres com residências, pousadas e clínicas em Cabo Frio)",
      "Corredor de Tamoios e Unamar (Intensa expansão imobiliária de casas e condomínios no 2º Distrito)",
      "Peró e Ogiva (Casas de veraneio e residências com canal navegável em Cabo Frio)"
    ],
    propertyTypes: [
      "Casas de veraneio e residências fixas em Cabo Frio",
      "Pousadas, hotéis e restaurantes no polo turístico da Passagem e Praia do Forte",
      "Apartamentos e coberturas precisando de modernização interna",
      "Condomínios horizontais em Tamoios, Unamar e Peró"
    ],
    keyLocalBenefits: [
      "Construção preparada com materiais resistentes ao salitre e à maresia intensa de Cabo Frio",
      "Reformas rápidas para preparar imóveis e pousadas para a alta temporada em Cabo Frio",
      "Equipe pontual que mantém o canteiro de obras limpo e dentro das regras dos condomínios",
      "Mais de 35 anos executando obras residenciais e comerciais de alto e médio padrão em Cabo Frio e Tamoios"
    ],
    faqs: [
      {
        question: "Vocês atendem o segundo distrito de Cabo Frio (Tamoios / Unamar)?",
        answer: "Sim! Nossa equipe atende todo o município de Cabo Frio, incluindo o 1º Distrito e os bairros de Tamoios, Unamar, Verão Vermelho, Aquarius e Santo Antônio com logística própria de materiais e equipe."
      },
      {
        question: "Qual o melhor acabamento para casas de praia em Cabo Frio?",
        answer: "Recomendamos porcelanatos retificados acetinados ou rústicos nas áreas externas, tintas emborrachadas hidrorrepelentes nas fachadas da Praia do Forte, Braga e Peró, além de esquadrias de alumínio com pintura eletrostática para máxima longevidade."
      },
      {
        question: "Vocês executam obras em condomínios fechados de Cabo Frio como Terras Alphaville e Bosque do Peró?",
        answer: "Sim, temos ampla vivência com regulamentos internos, cadastros de equipe, horários de entrega de materiais e padrões construtivos exigidos nos principais condomínios horizontais de Cabo Frio."
      },
      {
        question: "É possível agendar uma reforma de apartamento ou pousada em Cabo Frio com prazo garantido?",
        answer: "Sim. Elaboramos um cronograma físico fechado em contrato, ideal para proprietários de apartamentos na Praia do Forte e pousadas na Passagem ou Peró que precisam do imóvel pronto antes da temporada."
      }
    ]
  },
  {
    slug: "armacao-dos-buzios",
    name: "Armação dos Búzios",
    state: "Rio de Janeiro",
    stateCode: "RJ",
    isPrimary: false,
    h1Title: "Construção e Reformas de Casas e Condomínios em Armação dos Búzios RJ",
    h1Subtext: "Construção de casas do zero e reformas residenciais em condomínios fechados e áreas nobres de Armação dos Búzios. Obras com estética buziana em madeira tratada, pedra natural e vidro, fundações em encostas rochosas, piscinas de concreto armado, decks e áreas gourmet em Geribá, Ferradura, Manguinhos e toda a península.",
    seoTitle: "Construção e Reformas em Armação dos Búzios RJ",
    seoDescription: "Construção do zero e reformas de casas e condomínios em Armação dos Búzios RJ. Contenção em encostas rochosas, piscinas, decks, áreas gourmet e acabamentos de alto padrão.",
    tagline: "Construção e reformas de casas e condomínios de alto padrão na península buziana",
    heroText: "Projetos de construção e reformas de casas e condomínios com estilo rústico-chique e contemporâneo em Armação dos Búzios. Executamos fundações em terrenos rochosos, espaços de lazer integrados, pergolados, piscinas de concreto armado, decks e acabamentos finos.",
    localGeology: "O relevo acidentado e o maciço rochoso característicos da península de Armação dos Búzios exigem engenharia de precisão para contenção de encostas, muros de arrimo em alvenaria ciclópica ou concreto armado e fundações ancoradas diretamente em rocha sã em bairros como Ferradura, João Fernandes, Brava e Geribá.",
    waterTableNotes: "A estética arquitetônica de Armação dos Búzios combina telhas coloniais, madeiramento de lei tratado contra cupins e maresia, pedras naturais como São Tomé e grandes esquadrias de vidro com proteção contra ventos costeiros.",
    recommendedDepthEstimate: "Fundações ancoradas em rocha ou sapatas escalonadas para terrenos em aclive/declive em Armação dos Búzios",
    neighborhoods: [
      "Geribá",
      "Ferradura",
      "Manguinhos",
      "João Fernandes",
      "Ossos",
      "Brava",
      "Rasa",
      "Marina",
      "Tucuns",
      "Canto",
      "Tartaruga",
      "Baía Formosa"
    ],
    condominiums: [
      "Condomínio Ferradura Hills",
      "Condomínio Caravelas",
      "Condomínio Bosque de Geribá",
      "Condomínio Marina Residence",
      "Condomínio Búzios Country Club",
      "Condomínio Pedra da Brava",
      "Condomínio Enseada da Ferradura",
      "Condomínio Altos de Manguinhos",
      "Condomínio Baía Formosa Resort"
    ],
    highDemandZones: [
      "Geribá e Ferradura (Construção e reforma de casas em condomínios fechados de alto padrão)",
      "Manguinhos e Marina (Condomínios náuticos, ampliações residenciais e áreas gourmet)",
      "João Fernandes, Ossos e Brava (Obras em encostas rochosas com vista mar e modernização de imóveis)",
      "Rasa, Tucuns e Baía Formosa (Novos loteamentos residenciais e condomínios em expansão)"
    ],
    propertyTypes: [
      "Casas e residências em condomínios fechados de Armação dos Búzios",
      "Pousadas boutique, residenciais turísticos e imóveis de charme",
      "Espaços gourmet completos com piscinas de alvenaria e decks de madeira",
      "Estabelecimentos comerciais e restaurantes no Centro, Rua das Pedras e Orla Bardot"
    ],
    keyLocalBenefits: [
      "Domínio da estética arquitetônica de Armação dos Búzios com madeira nobre, pedra natural e vidro",
      "Experiência técnica comprovada em terrenos em aclive/declive, muros de arrimo e ancoragem em rocha",
      "Construção de piscinas em concreto armado, decks, pergolados e áreas gourmet de alto padrão",
      "Obras em casas e condomínios planejadas com cumprimento rigoroso dos regulamentos de Armação dos Búzios"
    ],
    introHeading: "Engenharia de encosta e estética buziana do alicerce ao lazer",
    introParagraph: "Construir ou reformar na península de Armação dos Búzios envolve decisões técnicas diferentes de terrenos planos urbanos. O relevo acidentado de áreas como Ferradura, João Fernandes, Brava e Geribá pede ancoragem em rocha, drenagem de encosta e muros de arrimo bem dimensionados antes mesmo da etapa de acabamento. Ao mesmo tempo, o padrão arquitetônico local valoriza madeira de lei tratada contra cupins e maresia, pedra São Tomé, telhas coloniais e grandes esquadrias de vidro — soluções que executamos tanto em casas de condomínios fechados quanto em pousadas boutique e estabelecimentos da Rua das Pedras e Orla Bardot.",
    geologyHeading: "Maciço rochoso, encostas e arquitetura costeira na península",
    benefitsHeading: "Diferenciais práticos para obras em Armação dos Búzios",
    neighborhoodsHeading: "Bairros e condomínios atendidos em Armação dos Búzios",
    neighborhoodsSubtitle: "Atuação organizada em áreas de encosta, condomínios náuticos, orla turística e novos loteamentos da península.",
    servicesHeading: "Frentes de obra mais procuradas em Armação dos Búzios",
    servicesIntro: "Do reforço em lotes inclinados à entrega de piscinas em concreto armado, decks e áreas gourmet integradas, nossa equipe conduz cada frente de serviço com cronograma alinhado às regras internas dos condomínios buzianos.",
    experienceHeading: "Obras planejadas para o ritmo de Armação dos Búzios",
    experienceParagraph: "Em imóveis residenciais e pousadas boutique da península, o planejamento fora da alta temporada evita atrasos e preserva o funcionamento da casa ou da hospedagem. Executamos construções do zero e reformas completas com contrato formal e controle de acesso de equipe nos condomínios fechados.",
    faqTitle: "Dúvidas frequentes sobre construção e reformas em Búzios",
    faqSubtitle: "Respostas sobre lotes rochosos, áreas de lazer, normas de condomínios e cronograma fora da temporada na península.",
    faqs: [
      {
        question: "Vocês constroem e reformam piscinas, decks e áreas gourmet em Armação dos Búzios?",
        answer: "Sim. Executamos piscinas estruturadas em concreto armado com impermeabilização reforçada e revestimento em pastilhas ou pedras naturais, além de decks em madeira tratada, pergolados e áreas gourmet completas integradas ao imóvel buziano."
      },
      {
        question: "Como são tratadas as fundações em terrenos rochosos e inclinados de Ferradura, João Fernandes e Brava?",
        answer: "Lotes em aclive ou declive na península exigem avaliação do maciço rochoso antes da escavação. Trabalhamos com muros de arrimo em alvenaria ciclópica ou concreto armado, drenagem de encosta e sapatas escalonadas ou ancoradas diretamente em rocha sã."
      },
      {
        question: "A equipe segue as normas dos condomínios fechados e do código de obras buziano?",
        answer: "Sim. Respeitamos os horários de trabalho, cadastros de acesso e padrões internos de condomínios como Ferradura Hills, Caravelas, Bosque de Geribá, Marina Residence, Búzios Country Club, Pedra da Brava, Enseada da Ferradura, Altos de Manguinhos e Baía Formosa Resort, além das diretrizes urbanísticas municipais."
      },
      {
        question: "Dá para reformar casa ou pousada em Armação dos Búzios fora da alta temporada?",
        answer: "Sim. Organizamos o cronograma nos períodos de menor movimento para concluir reformas em casas, pousadas boutique e restaurantes no Centro, Rua das Pedras e Orla Bardot antes do verão e dos feriados."
      }
    ]
  },
  {
    slug: "arraial-do-cabo",
    name: "Arraial do Cabo",
    state: "Rio de Janeiro",
    stateCode: "RJ",
    isPrimary: false,
    h1Title: "Construção e Reformas em Condomínios em Arraial do Cabo RJ",
    h1Subtext: "Construção de casas do zero, reforço estrutural, ampliações de pavimentos e reformas residenciais completas em Arraial do Cabo. Atendimento ágil com materiais de alta resistência à maresia na área central, praias urbanas, morros e condomínios de Monte Alto e Figueira.",
    seoTitle: "Construção e Reformas em Arraial do Cabo RJ | Obras",
    seoDescription: "Empresa de construção civil e reformas em Arraial do Cabo RJ. Obras residenciais, reforço estrutural, impermeabilização de lajes, telhados e acabamentos em Monte Alto, Figueira e Centro.",
    tagline: "Construção civil, reforço estrutural e reformas seguras em Arraial do Cabo",
    heroText: "Obras residenciais do zero, ampliações de pavimentos e reformas em Arraial do Cabo. Atendemos casas no Centro, Praia Grande, Prainha e Praia dos Anjos, encostas urbanas e condomínios em Monte Alto, Figueira, Parque das Garças e Sabiá.",
    localGeology: "Arraial do Cabo apresenta contrastes geográficos marcantes entre a restinga arenosa da faixa de Monte Alto e Figueira e os maciços graníticos de encostas no Centro, Prainha e Pontal do Atalaia. Executamos muros de arrimo, estacas ou sapatas travadas e concreto de alta durabilidade adaptado a cada microzona cabista.",
    waterTableNotes: "Os ventos oceânicos constantes e a elevada salinidade atmosférica em Arraial do Cabo demandam impermeabilização reforçada de lajes expostas com manta asfáltica ou poliuretano, ferragens protegidas e tintas acrílicas elastoméricas contra fissuras e descascamento.",
    recommendedDepthEstimate: "Sapatas com vigas de amarração impermeabilizadas ou estacas de concreto armado conforme topografia de Arraial do Cabo",
    neighborhoods: [
      "Praia Grande",
      "Prainha",
      "Centro",
      "Praia dos Anjos",
      "Macedônia",
      "Canaã",
      "Monte Alto",
      "Figueira",
      "Parque das Garças",
      "Sabiá"
    ],
    condominiums: [
      "Condomínio Villaggio di Arraial",
      "Condomínio Pontal da Barra (Monte Alto)",
      "Condomínio Mirante de Figueira",
      "Condomínio Sol e Mar",
      "Condomínio Bosque de Massambaba",
      "Loteamento Novo Arraial"
    ],
    highDemandZones: [
      "Prainha, Praia Grande e Praia dos Anjos (Reformas completas, lajes, impermeabilização e modernização de imóveis e pousadas)",
      "Centro, Macedônia e Canaã (Ampliações de pavimentos superiores, reformas estruturais e comércios)",
      "Monte Alto, Figueira, Parque das Garças e Sabiá (Construção de casas do zero em condomínios e loteamentos da faixa litorânea)"
    ],
    propertyTypes: [
      "Casas residenciais para moradia fixa e veraneio em Arraial do Cabo",
      "Construções novas em condomínios fechados de Monte Alto e Figueira",
      "Pousadas, suítes e imóveis de locação de temporada na Praia Grande, Prainha e Praia dos Anjos",
      "Reformas de telhados contra ventos fortes, reforço de pilares e construção de pavimentos superiores"
    ],
    keyLocalBenefits: [
      "Proteção avançada de fachadas, lajes e ferragens contra ventos fortes e salitre intenso de Arraial do Cabo",
      "Avaliação e reforço estrutural seguro para ampliações e construção de segundo ou terceiro pavimento",
      "Construtor legalizado com mais de 35 anos de experiência prática em obras costeiras e de encosta",
      "Orçamento detalhado, contrato formalizado e entrega pontual em todos os bairros e distritos cabistas"
    ],
    introHeading: "Construção e reforma adaptadas ao vento oceânico e ao relevo cabista",
    introParagraph: "Em Arraial do Cabo, cada bairro pede um cuidado específico. Na faixa de restinga arenosa de Monte Alto, Figueira, Parque das Garças e Sabiá predominam casas novas em condomínios e loteamentos, onde fundações travadas e impermeabilização de baldrame fazem diferença direta contra a umidade. Já no Centro, Prainha, Praia Grande, Praia dos Anjos e Pontal do Atalaia, o desafio está nas encostas graníticas, nos ventos oceânicos constantes e na alta salinidade — cenário que exige amarração reforçada de telhados, impermeabilização de lajes com manta asfáltica ou poliuretano e pintura elastomérica.",
    geologyHeading: "Restinga arenosa, encostas graníticas e proteção contra salinidade",
    benefitsHeading: "Critérios técnicos que adotamos em Arraial do Cabo",
    neighborhoodsHeading: "Bairros, praias urbanas e condomínios cabistas atendidos",
    neighborhoodsSubtitle: "Atendimento tanto na área central e praias urbanas quanto na faixa de restinga e condomínios de Monte Alto e Figueira.",
    servicesHeading: "Serviços essenciais para imóveis de moradia e temporada em Arraial do Cabo",
    servicesIntro: "Selecionamos soluções pensadas para a exposição ao salitre e às rajadas de vento: impermeabilização de lajes e terraços, reforma de telhados, reforço estrutural para pavimentos superiores e modernização de casas e pousadas.",
    experienceHeading: "Experiência prática em encostas e faixa litorânea cabista",
    experienceParagraph: "Antes de ampliar pavimentos em imóveis antigos do Centro, Macedônia ou Canaã, avaliamos a estrutura existente para reforçar sapatas e pilares quando necessário. Em imóveis de temporada na Praia Grande, Prainha e Praia dos Anjos, priorizamos materiais resistentes à maresia e cronograma formal em contrato.",
    faqTitle: "Perguntas frequentes sobre obras em Arraial do Cabo",
    faqSubtitle: "Esclarecimentos sobre ampliação de pavimentos, proteção contra vento e maresia e atendimento em Monte Alto e Figueira.",
    faqs: [
      {
        question: "É seguro construir mais um pavimento em uma casa já existente em Arraial do Cabo?",
        answer: "Somente após vistoria técnica das fundações, vigas e colunas atuais. Avaliamos a capacidade da estrutura existente e executamos o reforço de sapatas e pilares quando necessário antes de subir o segundo ou terceiro pavimento."
      },
      {
        question: "Vocês atendem obras em Monte Alto, Figueira, Parque das Garças e Sabiá?",
        answer: "Sim. Executamos tanto construções do zero em condomínios como Villaggio di Arraial, Pontal da Barra e Mirante de Figueira quanto reformas completas na Praia Grande, Prainha, Centro, Macedônia, Canaã e Praia dos Anjos."
      },
      {
        question: "Quais sistemas ajudam a evitar infiltrações e descascamento de fachada em Arraial do Cabo?",
        answer: "Aplicamos seladores acrílicos específicos, tintas elastoméricas hidrorrepelentes, argamassas com aditivos impermeabilizantes no reboco externo e impermeabilização com manta asfáltica ou membrana líquida de poliuretano em lajes e terraços expostos."
      },
      {
        question: "Como funciona a reforma de telhados e imóveis de temporada na Praia Grande, Prainha e Praia dos Anjos?",
        answer: "Realizamos troca de madeiramento com tratamento anticupim, amarração reforçada de telhas contra rajadas de vento oceânico e modernização de pisos, banheiros e fachadas para casas de veraneio e pousadas."
      }
    ]
  },
  {
    slug: "iguaba-grande",
    name: "Iguaba Grande",
    state: "Rio de Janeiro",
    stateCode: "RJ",
    isPrimary: false,
    h1Title: "Construção e Reformas em Condomínios em Iguaba Grande RJ",
    h1Subtext: "Construção de residências completas, reformas de casas e ampliações de áreas gourmet em Iguaba Grande. Construtor legalizado e equipe própria para atender condomínios fechados, orla e bairros iguabenses.",
    seoTitle: "Construção e Reformas em Iguaba Grande RJ | Construtor",
    seoDescription: "Serviços de construção civil, reformas de casas, alvenaria, pisos e pintura em Iguaba Grande RJ. Equipe com mais de 35 anos de experiência profissional em obras na cidade.",
    tagline: "Qualidade, segurança e solidez em construções e reformas em Iguaba Grande",
    heroText: "Construção de residências completas, reformas de casas e ampliações em Iguaba Grande. Construtor legalizado e equipe completa para tirar seu projeto do papel no Centro, Cidade Nova, São Miguel, Estação, Sapeatiba Mirim e condomínios fechados.",
    localGeology: "O relevo de Iguaba Grande alterna entre terrenos planos na faixa da orla — onde o lençol freático é mais raso — e colinas de solo firme em bairros como Pedreira e Sapeatiba Mirim, exigindo fundações em sapatas travadas ou radier dimensionadas para cada lote.",
    waterTableNotes: "Os projetos residenciais em Iguaba Grande valorizam casas térreas arejadas com amplas varandas, telhados termoacústicos ventilados, quintais estruturados e áreas gourmet com churrasqueira e piscina.",
    recommendedDepthEstimate: "Sapatas isoladas interligadas por vigas baldrames impermeabilizadas conforme sondagem em Iguaba Grande",
    neighborhoods: [
      "Centro",
      "Cidade Nova",
      "São Miguel",
      "Estação",
      "Boa Vista",
      "Igarapiapunha",
      "Lagoinha",
      "Pedreira",
      "Sapeatiba Mirim",
      "Parque Tamariz",
      "Vila Nova",
      "Andrélândia"
    ],
    condominiums: [
      "Condomínio Ubá Iguaba",
      "Condomínio Parque das Rosas",
      "Condomínio Jardim Europa",
      "Condomínio Solar de Iguaba",
      "Condomínio Vila do Sol",
      "Condomínio Portal das Flores",
      "Loteamento Iguaba Residence"
    ],
    highDemandZones: [
      "Orla e Cidade Nova (Construção e reformas de residências amplas e áreas de lazer em Iguaba Grande)",
      "São Miguel, Estação e Vila Nova (Bairros urbanos consolidados com alta procura por ampliações e telhados)",
      "Sapeatiba Mirim e Pedreira (Chácaras, casas de campo e novos condomínios horizontais em Iguaba Grande)"
    ],
    propertyTypes: [
      "Casas térreas com grandes quintais, varandas e jardins em Iguaba Grande",
      "Residências em condomínios horizontais como Ubá Iguaba, Parque das Rosas e Solar de Iguaba",
      "Reformas de telhados coloniais, troca de pisos e modernização completa de fachadas",
      "Construção de áreas gourmet, quiosques, muros de divisa e piscinas"
    ],
    keyLocalBenefits: [
      "Atendimento dedicado em todos os bairros e condomínios fechados de Iguaba Grande com visitas técnicas ágeis",
      "Especialistas em projetos residenciais espaçosos, telhados ventilados e áreas de lazer completas",
      "Equipe própria com mais de 35 anos de experiência prática em obras residenciais e comerciais em Iguaba Grande",
      "Orçamento transparente, contrato formal e cronograma cumprido sem custos ocultos"
    ],
    faqs: [
      {
        question: "Quanto tempo leva para construir uma casa em Iguaba Grande?",
        answer: "Uma casa residencial térrea média de 80m² a 120m² em Iguaba Grande leva geralmente entre 4 e 7 meses do alicerce à entrega das chaves, variando conforme o padrão de acabamento escolhido e o projeto arquitetônico."
      },
      {
        question: "Vocês atendem condomínios fechados de Iguaba Grande como o Ubá Iguaba e Parque das Rosas?",
        answer: "Sim! Realizamos construções do zero e reformas em condomínios como Ubá Iguaba, Parque das Rosas, Jardim Europa, Solar de Iguaba e Vila do Sol, respeitando integralmente as regras e horários de cada condomínio."
      },
      {
        question: "Quais cuidados são necessários para construir perto da orla em Iguaba Grande?",
        answer: "Em terrenos próximos à orla e Cidade Nova, aplicamos impermeabilização dupla nas vigas baldrames, drenagem de solo adequada e revestimentos resistentes à umidade para proteger pisos e paredes por décadas."
      },
      {
        question: "Como solicitar uma visita técnica para orçamento em Iguaba Grande?",
        answer: "Basta entrar em contato pelo nosso WhatsApp ou formulário nesta página. Agendamos uma visita técnica presencial no seu terreno ou imóvel em Iguaba Grande para elaborar o orçamento detalhado."
      }
    ]
  },
  {
    slug: "araruama",
    name: "Araruama",
    state: "Rio de Janeiro",
    stateCode: "RJ",
    isPrimary: false,
    h1Title: "Construção e Reformas em Condomínios em Araruama RJ | Mais de 35 Anos",
    h1Subtext: "Construção de casas do zero em condomínios fechados, reformas residenciais e comerciais, piscinas de alvenaria e acabamentos refinados em Araruama, Praia Seca e ao longo da Rodovia Amaral Peixoto.",
    seoTitle: "Construção e Reformas em Araruama RJ | Construtor",
    seoDescription: "Construção e reformas de casas em Araruama RJ. Obras do zero em condomínios fechados, Praia Seca, Areal e Centro. Construtor legalizado há mais de 35 anos.",
    tagline: "Atendimento de ponta a ponta em condomínios fechados, loteamentos e expansão urbana em Araruama",
    heroText: "Construção do zero e reformas em condomínios fechados e loteamentos em Araruama. Atendemos com equipe própria desde a fundação até o acabamento fino em Praia Seca, Bananeiras, Areal, Coqueiral e todos os condomínios da Rodovia Amaral Peixoto.",
    localGeology: "O município de Araruama combina solos argilo-arenosos próximos à laguna com platôs mais firmes nos loteamentos ao longo da RJ-106. A drenagem periférica e baldrames impermeabilizados com dupla camada polimérica são cruciais para blindar pisos cerâmicos e alvenaria contra intempéries e umidade.",
    waterTableNotes: "Em áreas costeiras de Araruama como Praia Seca, Iguabinha e orla lagunar, o lençol freático exige fundações em radier estruturado ou sapatas corridas travadas com aplicação de argamassa polimérica e manta asfáltica nas vigas de fundação.",
    recommendedDepthEstimate: "Sapatas isoladas com vigamento baldrame impermeabilizado ou radier conforme carga em Araruama",
    neighborhoods: [
      "Centro",
      "Pontinha",
      "Praia do Hospício",
      "Areal",
      "Coqueiral",
      "Iguabinha",
      "Bananeiras",
      "Parque Hotel",
      "XV de Novembro",
      "Fazendinha",
      "Mataruna",
      "Praia Seca (Salinas, Pernambuca)",
      "São Vicente de Paulo (3º Distrito)",
      "Parque Mataruna",
      "Haway",
      "Jardim Araruama",
      "Outeiro",
      "Vila Capri",
      "Boa Perna",
      "Jardim São Paulo"
    ],
    condominiums: [
      "Condomínio Sonho de Vida (Todos os Setores)",
      "Condomínio Alphaville Araruama",
      "Condomínio Aldeia dos Reis",
      "Condomínio Parque dos Buritis",
      "Condomínio Bosque dos Coqueiros",
      "Condomínio Recanto dos Pássaros",
      "Condomínio Lake View Araruama",
      "Condomínio Vivendas da Lagoa",
      "Loteamento Mirante da Lagoa",
      "Condomínio Villaggio di Capri"
    ],
    highDemandZones: [
      "Eixo Rodovia Amaral Peixoto (RJ-106 - Forte polo de condomínios horizontais fechados em Araruama)",
      "Orla de Praia Seca e Faixa Lagunar (Construções de casas de praia e veraneio)",
      "Bairros Nobres Pontinha, Parque Hotel e Areal (Reformas residenciais e áreas gourmet)",
      "Vetores de Loteamentos Residenciais em Bananeiras e Iguabinha"
    ],
    propertyTypes: [
      "Casas térreas e sobrados em condomínios fechados de Araruama (Sonho de Vida, Alphaville, etc.)",
      "Residências de praia com piscina e espaço gourmet em Praia Seca e orla",
      "Reformas completas de telhados coloniais, pisos e fachadas",
      "Construção de muros de divisa, garagens e ampliações",
      "Prédios comerciais e galpões ao longo da Rodovia RJ-106"
    ],
    keyLocalBenefits: [
      "Construtor legalizado com mais de 35 anos de obras residenciais e comerciais executadas em Araruama",
      "Equipe própria e experiente em todas as normas e regras de condomínios fechados de Araruama",
      "Execução de piscinas em concreto armado, telhados térmicos e acabamentos em porcelanato",
      "Contrato detalhado com cronograma físico-financeiro e garantia de entrega no prazo"
    ],
    faqs: [
      {
        question: "Vocês atendem os condomínios fechados de Araruama como o Sonho de Vida e Alphaville?",
        answer: "Sim! Construímos e reformamos frequentemente nos condomínios de Araruama, incluindo o complexo Sonho de Vida, Alphaville Araruama, Aldeia dos Reis e loteamentos fechados, cumprindo rigorosamente os horários e normas de cada administração."
      },
      {
        question: "Vocês realizam obras completas em Praia Seca?",
        answer: "Com certeza. Praia Seca é um dos nossos principais polos de atendimento em Araruama, executando desde a fundação especial para solo arenoso até a área de lazer com piscina e churrasqueira."
      },
      {
        question: "Como funciona a visita técnica e o orçamento em Araruama?",
        answer: "Agendamos uma visita técnica no seu lote ou imóvel em Araruama sem compromisso. Avaliamos a topografia, necessidades da obra e enviamos uma proposta completa com relação de etapas e prazos."
      }
    ]
  },
  {
    slug: "saquarema",
    name: "Saquarema",
    state: "Rio de Janeiro",
    stateCode: "RJ",
    isPrimary: false,
    h1Title: "Construção e Reformas em Condomínios em Saquarema RJ | Mais de 35 Anos",
    h1Subtext: "Construção de casas do zero em condomínios fechados e loteamentos, reformas residenciais e comerciais, áreas gourmet com piscina e estruturas reforçadas contra a maresia em Itaúna, Vilatur, Bacaxá, Jaconé e toda Saquarema.",
    seoTitle: "Construção e Reformas em Saquarema RJ | Construtor",
    seoDescription: "Empresa de construção civil e reformas de casas em Saquarema RJ. Obras do zero em condomínios fechados, Itaúna, Vilatur, Bacaxá e Boqueirão. Equipe completa há mais de 35 anos.",
    tagline: "Construção de casas de praia, condomínios fechados e reformas completas em Saquarema",
    heroText: "Construção de casas do zero e reformas completas em condomínios fechados e bairros de Saquarema. Equipe completa para obras residenciais e comerciais em Itaúna, Vilatur, Bacaxá, Boqueirão e Jaconé com proteção reforçada contra maresia.",
    localGeology: "O território de Saquarema apresenta desde restingas arenosas na faixa entre o mar e a lagoa (Itaúna, Vilatur, Barra Nova e Jaconé) até terrenos argilo-arenosos firmes no eixo de Bacaxá e Sampaio Corrêa. Executamos fundações dimensionadas com vigas baldrames impermeabilizadas e concreto estrutural protegido contra a salinidade marinha.",
    waterTableNotes: "Nas regiões próximas à Lagoa de Saquarema e à orla oceânica, o lençol freático superficial e a forte maresia exigem impermeabilização polimérica dupla nos alicerces, recobrimento reforçado nas ferragens e tintas elastoméricas hidrorrepelentes nas fachadas.",
    recommendedDepthEstimate: "Sapatas corridas ou isoladas com vigamento baldrame impermeabilizado e concreto vibrado em Saquarema",
    neighborhoods: [
      "Centro",
      "Itaúna",
      "Bacaxá",
      "Vilatur",
      "Boqueirão",
      "Barra Nova",
      "Jaconé",
      "Gravatá",
      "Porto da Roça",
      "Sampaio Corrêa",
      "Verde Vale",
      "Jardim Ipitangas",
      "Rio d'Areia",
      "Areal",
      "Leigo",
      "Bonsucesso",
      "Mombaça",
      "Alvorada",
      "Retiro",
      "Água Branca"
    ],
    condominiums: [
      "Condomínio Residencial Itaúna",
      "Condomínio Bougainville Saquarema",
      "Condomínio Vilatur Park",
      "Condomínio Lagoa Azul",
      "Condomínio Portal de Saquarema",
      "Condomínio Costa do Sol",
      "Condomínio Reserva de Itaúna",
      "Condomínio Solar de Bacaxá",
      "Loteamento Praia de Vilatur",
      "Condomínio Recanto de Itaúna"
    ],
    highDemandZones: [
      "Orla de Itaúna e Boqueirão (Construção de residências de alto padrão, pousadas e áreas gourmet em Saquarema)",
      "Polo Urbano e Comercial de Bacaxá e Porto da Roça (Obras residenciais, lojas, clínicas e galpões)",
      "Vilatur e Jaconé (Forte expansão de casas de veraneio, piscinas e construções do zero)",
      "Eixo Rodovia Amaral Peixoto RJ-106 em Saquarema (Novos loteamentos e condomínios fechados)"
    ],
    propertyTypes: [
      "Casas de praia e residências de alto padrão em Itaúna e orla de Saquarema",
      "Casas térreas e sobrados em condomínios fechados e loteamentos",
      "Pousadas, surf camps e estabelecimentos turísticos",
      "Reformas completas de telhados, fachadas, porcelanatos e áreas gourmet com piscina",
      "Imóveis comerciais, clínicas e lojas em Bacaxá e Centro"
    ],
    keyLocalBenefits: [
      "Construtor legalizado com mais de 35 anos de experiência prática em obras de praia, condomínios e reformas em Saquarema",
      "Técnicas construtivas e materiais especificados para resistir à maresia intensa da orla de Saquarema",
      "Equipe completa própria: mestre de obras, pedreiros, eletricistas, encanadores, carpinteiros e pintores",
      "Contrato transparente com cronograma físico-financeiro e 5 anos de garantia estrutural"
    ],
    faqs: [
      {
        question: "Vocês atendem obras em Itaúna, Vilatur, Bacaxá e Jaconé em Saquarema?",
        answer: "Sim! Atendemos todos os distritos e bairros de Saquarema, incluindo Itaúna, Vilatur, Bacaxá, Centro, Boqueirão, Barra Nova, Jaconé e Sampaio Corrêa, tanto em condomínios fechados quanto em lotes urbanos e de praia."
      },
      {
        question: "Como vocês protegem as construções contra a maresia forte de Saquarema?",
        answer: "Utilizamos cobrimento de concreto reforçado nas armaduras de aço, aditivos impermeabilizantes na argamassa, dupla impermeabilização nas vigas baldrames e acabamentos externos com revestimentos cerâmicos ou tintas acrílicas emborrachadas resistentes ao salitre."
      },
      {
        question: "Como agendar uma visita técnica para orçamento em Saquarema?",
        answer: "Basta clicar no botão de WhatsApp ou preencher o formulário no site. Agendamos a visita presencial no seu terreno ou imóvel em Saquarema para avaliar o projeto e apresentar o orçamento executivo detalhado."
      }
    ]
  }
];
