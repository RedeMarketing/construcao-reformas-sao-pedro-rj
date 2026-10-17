/**
 * Script de Pré-Renderização Estática (SSG) para todas as 27 rotas do Sitemap
 * 
 * Gera arquivos index.html dedicados e pré-renderizados para cada uma das 27 URLs:
 * - Metadados 100% exclusivos (<title>, <meta description>, <link rel="canonical">)
 * - Tags OpenGraph e Twitter Cards específicas
 * - Dados Estruturados Schema.org (JSON-LD) específicos (GeneralContractor, Service, BreadcrumbList, FAQPage, etc.)
 * - Conteúdo HTML semântico no <div id="root"> para indexação imediata no Googlebot (HTML-first crawl)
 * - Total compatibilidade com Apache (.htaccess) na Hostinger e sincronização com GitHub
 */

import fs from "node:fs";
import path from "node:path";
import { SERVICES_DATA, ServiceItem } from "../src/data/services";
import { CITIES_DATA, CityData } from "../src/data/cities";
import { BUSINESS_DATA } from "../src/data/business";
import { APP_CONFIG, SITE_URL } from "../src/constants/config";
import {
  getHomeMetadata,
  getCityMetadata,
  getCitiesIndexMetadata,
  getServiceMetadata,
  getServicesIndexMetadata,
  getCalculatorMetadata,
  getAboutMetadata,
  getContactMetadata,
  getPrivacyPolicyMetadata,
  getTermsOfUseMetadata,
  PageMetadata
} from "../src/seo/metadata";
import {
  generateLocalBusinessSchema,
  generateServiceSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateWebApplicationSchema,
  generateWebPageSchema,
  generateCollectionPageSchema,
  generateWebSiteSchema
} from "../src/seo/schema";

interface RouteConfig {
  path: string; // ex: "/", "/cabo-frio/", "/servicos/gesso-e-drywall/"
  getMeta: () => PageMetadata;
  getSchemas: () => any[];
  renderHtmlBody: () => string;
}

const DIST_DIR = path.resolve(process.cwd(), "dist");

function getRoutes(): RouteConfig[] {
  const routes: RouteConfig[] = [];

  // 1. Home
  routes.push({
    path: "/",
    getMeta: () => getHomeMetadata(),
    getSchemas: () => [generateLocalBusinessSchema(), generateWebSiteSchema()],
    renderHtmlBody: () => `
      <header class="py-4 border-b border-slate-100 bg-white">
        <div class="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <a href="/" class="font-black text-[#0a2540] text-lg uppercase">CONSTRUÇÃO E REFORMAS EM SÃO PEDRO DA ALDEIA RJ</a>
          <nav class="flex gap-4 text-sm font-semibold text-slate-700">
            <a href="/">Início</a>
            <a href="/servicos/">Serviços</a>
            <a href="/cidades/">Cidades</a>
            <a href="/calculadora-de-construcao-e-reforma/">Calculadora</a>
            <a href="/sobre/">Sobre</a>
            <a href="/contato/">Contato</a>
          </nav>
        </div>
      </header>
      <main class="max-w-7xl mx-auto px-4 py-12">
        <h1 class="text-4xl sm:text-5xl font-black text-[#0a2540] mb-4">Construção Civil e Reformas em São Pedro da Aldeia RJ</h1>
        <p class="text-lg text-slate-600 mb-8 max-w-3xl">Mais de 35 anos de tradição executando obras do zero, reforma de casa, manutenção predial e acabamentos finos com construtor legalizado e equipe própria na Região dos Lagos.</p>
        
        <section class="my-10">
          <h2 class="text-2xl font-bold text-[#0a2540] mb-4">Serviços Especializados de Construção</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            ${SERVICES_DATA.map(s => `
              <div class="p-4 border border-slate-200 rounded-xl bg-slate-50">
                <h3 class="font-bold text-base text-[#0a2540]"><a href="/servicos/${s.slug}/" class="hover:underline">${s.name}</a></h3>
                <p class="text-xs text-slate-600 mt-1">${s.shortDescription}</p>
                <a href="/servicos/${s.slug}/" class="text-xs text-[#0284c7] font-bold mt-2 inline-block">Ver detalhes do serviço →</a>
              </div>
            `).join("")}
          </div>
        </section>

        <section class="my-10">
          <h2 class="text-2xl font-bold text-[#0a2540] mb-4">Cidades Atendidas na Região dos Lagos</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
            ${CITIES_DATA.map(c => `
              <a href="/${c.slug}/" class="p-3 border border-slate-200 rounded-xl bg-white hover:bg-sky-50 text-slate-800 font-semibold text-sm">
                ${c.name} - RJ
              </a>
            `).join("")}
          </div>
        </section>
      </main>
    `
  });

  // 2. Calculadora de Construção e Reforma
  routes.push({
    path: "/calculadora-de-construcao-e-reforma/",
    getMeta: () => getCalculatorMetadata(),
    getSchemas: () => [
      generateWebApplicationSchema(),
      generateBreadcrumbSchema([
        { name: "Início", url: "/" },
        { name: "Calculadora de Obra e Reforma", url: "/calculadora-de-construcao-e-reforma/" }
      ])
    ],
    renderHtmlBody: () => `
      <main class="max-w-5xl mx-auto px-4 py-12">
        <nav aria-label="Breadcrumb" class="text-xs text-slate-500 mb-4">
          <a href="/">Início</a> &gt; <span>Calculadora de Obra e Reforma</span>
        </nav>
        <h1 class="text-3xl sm:text-4xl font-black text-[#0a2540] mb-4">Calculadora de Construção e Reforma em São Pedro da Aldeia RJ</h1>
        <p class="text-slate-600 mb-6">Simule prazos, estimativas de equipe e etapas executivas da sua construção ou reforma residencial e comercial na Região dos Lagos.</p>
      </main>
    `
  });

  // 3. Índice de Serviços
  routes.push({
    path: "/servicos/",
    getMeta: () => getServicesIndexMetadata(),
    getSchemas: () => [
      generateCollectionPageSchema(
        "Serviços de Construção Civil e Reformas em São Pedro da Aldeia RJ",
        "Soluções completas para construção residencial Região dos Lagos e reforma de casas com construtor legalizado.",
        "/servicos/",
        SERVICES_DATA.map(s => ({
          name: s.name,
          url: `/servicos/${s.slug}/`,
          description: s.shortDescription
        }))
      ),
      generateBreadcrumbSchema([
        { name: "Início", url: "/" },
        { name: "Serviços", url: "/servicos/" }
      ])
    ],
    renderHtmlBody: () => `
      <main class="max-w-7xl mx-auto px-4 py-12">
        <nav aria-label="Breadcrumb" class="text-xs text-slate-500 mb-4">
          <a href="/">Início</a> &gt; <span>Serviços</span>
        </nav>
        <h1 class="text-3xl sm:text-4xl font-black text-[#0a2540] mb-4">Nossos Serviços de Construção e Reformas</h1>
        <p class="text-slate-600 mb-8 max-w-3xl">Conheça o catálogo completo de soluções para obras e reformas com mais de 35 anos de tradição em São Pedro da Aldeia e cidades vizinhas.</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${SERVICES_DATA.map(s => `
            <article class="p-6 border border-slate-200 rounded-2xl bg-white shadow-xs">
              <h2 class="text-xl font-bold text-[#0a2540] mb-2"><a href="/servicos/${s.slug}/" class="hover:text-[#0284c7]">${s.name}</a></h2>
              <p class="text-sm text-slate-600 mb-4">${s.shortDescription}</p>
              <a href="/servicos/${s.slug}/" class="text-sm font-bold text-[#0284c7] hover:underline">Ver detalhes e etapas da obra →</a>
            </article>
          `).join("")}
        </div>
      </main>
    `
  });

  // 4. 12 Páginas de Serviços Individuais
  for (const service of SERVICES_DATA) {
    routes.push({
      path: `/servicos/${service.slug}/`,
      getMeta: () => getServiceMetadata(service),
      getSchemas: () => [
        generateServiceSchema(service),
        generateBreadcrumbSchema([
          { name: "Início", url: "/" },
          { name: "Serviços", url: "/servicos/" },
          { name: service.name, url: `/servicos/${service.slug}/` }
        ])
      ],
      renderHtmlBody: () => `
        <article class="max-w-7xl mx-auto px-4 py-12">
          <nav aria-label="Breadcrumb" class="text-xs text-slate-500 mb-4">
            <a href="/">Início</a> &gt; <a href="/servicos/">Serviços</a> &gt; <span>${service.name}</span>
          </nav>
          <header class="mb-8">
            <h1 class="text-3xl sm:text-5xl font-black text-[#0a2540] leading-tight mb-4">${service.h1Title || service.name}</h1>
            <p class="text-base sm:text-lg text-slate-700 leading-relaxed max-w-4xl">${service.seoSubtext || service.fullDescription}</p>
          </header>

          <section class="my-8 p-6 bg-slate-50 rounded-2xl border border-slate-200">
            <h2 class="text-2xl font-bold text-[#0a2540] mb-3">Como Funciona o Serviço de ${service.name}</h2>
            <p class="text-slate-700 leading-relaxed mb-6">${service.fullDescription}</p>
            
            <h3 class="text-lg font-bold text-[#0a2540] mb-3">Etapas do Processo Executivo</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${service.stages.map(st => `
                <div class="p-4 bg-white rounded-xl border border-slate-200">
                  <h4 class="font-bold text-[#0a2540] text-sm">${st.title}</h4>
                  <p class="text-xs text-slate-600 mt-1">${st.description}</p>
                </div>
              `).join("")}
            </div>
          </section>

          <section class="my-8">
            <h2 class="text-xl font-bold text-[#0a2540] mb-4">Cidades Atendidas com ${service.name} na Região dos Lagos</h2>
            <div class="flex flex-wrap gap-2">
              ${CITIES_DATA.map(c => `
                <a href="/${c.slug}/" class="text-xs font-semibold px-3 py-1.5 rounded-lg bg-sky-50 text-[#0284c7] hover:bg-sky-100">
                  ${service.name} em ${c.name} - RJ
                </a>
              `).join("")}
            </div>
          </section>

          <section class="my-8 pt-6 border-t border-slate-200">
            <h2 class="text-xl font-bold text-[#0a2540] mb-4">Outros Serviços de Construção e Reformas</h2>
            <div class="flex flex-wrap gap-2">
              ${SERVICES_DATA.filter(s => s.slug !== service.slug).map(s => `
                <a href="/servicos/${s.slug}/" class="text-xs px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700">
                  ${s.name}
                </a>
              `).join("")}
            </div>
          </section>
        </article>
      `
    });
  }

  // 5. Índice de Cidades
  routes.push({
    path: "/cidades/",
    getMeta: () => getCitiesIndexMetadata(),
    getSchemas: () => [
      generateCollectionPageSchema(
        "Cidades Atendidas na Região dos Lagos RJ | Construtor Legalizado",
        "Cidades atendidas com construtor legalizado e equipe completa: São Pedro da Aldeia, Cabo Frio, Armação dos Búzios, Arraial do Cabo, Iguaba Grande, Araruama e Saquarema RJ.",
        "/cidades/",
        CITIES_DATA.map(c => ({
          name: `${c.name} - RJ`,
          url: `/${c.slug}/`,
          description: c.heroText
        }))
      ),
      generateBreadcrumbSchema([
        { name: "Início", url: "/" },
        { name: "Cidades Atendidas", url: "/cidades/" }
      ])
    ],
    renderHtmlBody: () => `
      <main class="max-w-7xl mx-auto px-4 py-12">
        <nav aria-label="Breadcrumb" class="text-xs text-slate-500 mb-4">
          <a href="/">Início</a> &gt; <span>Cidades Atendidas</span>
        </nav>
        <h1 class="text-3xl sm:text-4xl font-black text-[#0a2540] mb-4">Cidades e Regiões Atendidas na Região dos Lagos RJ</h1>
        <p class="text-slate-600 mb-8 max-w-3xl">Com base em São Pedro da Aldeia, nossa equipe atende as principais cidades litorâneas com mestre de obras, garantia contratual e cumprimento de prazos.</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${CITIES_DATA.map(c => `
            <article class="p-6 border border-slate-200 rounded-2xl bg-white shadow-xs">
              <h2 class="text-xl font-bold text-[#0a2540] mb-2"><a href="/${c.slug}/" class="hover:text-[#0284c7]">${c.name} - RJ</a></h2>
              <p class="text-sm text-slate-600 mb-4">${c.heroText}</p>
              <a href="/${c.slug}/" class="text-sm font-bold text-[#0284c7] hover:underline">Ver serviços e bairros em ${c.name} →</a>
            </article>
          `).join("")}
        </div>
      </main>
    `
  });

  // 6. 7 Páginas Individuais de Cidades
  for (const city of CITIES_DATA) {
    routes.push({
      path: `/${city.slug}/`,
      getMeta: () => getCityMetadata(city),
      getSchemas: () => [
        generateLocalBusinessSchema(city),
        generateBreadcrumbSchema([
          { name: "Início", url: "/" },
          { name: "Cidades Atendidas", url: "/cidades/" },
          { name: city.name, url: `/${city.slug}/` }
        ]),
        ...(city.faqs && city.faqs.length > 0 ? [generateFAQSchema(city.faqs)] : [])
      ],
      renderHtmlBody: () => `
        <article class="max-w-6xl mx-auto px-4 py-12">
          <nav aria-label="Breadcrumb" class="text-xs text-slate-500 mb-4">
            <a href="/">Início</a> &gt; <a href="/cidades/">Cidades</a> &gt; <span>${city.name}</span>
          </nav>
          <header class="mb-8">
            <h1 class="text-3xl sm:text-5xl font-black text-[#0a2540] leading-tight mb-4">${city.h1Title || `Construção e Reformas em ${city.name} RJ`}</h1>
            <p class="text-base sm:text-lg text-slate-700 leading-relaxed max-w-4xl">${city.h1Subtext || city.heroText}</p>
          </header>

          <section class="my-8 p-6 bg-sky-50/70 rounded-2xl border border-sky-100">
            <h2 class="text-2xl font-bold text-[#0a2540] mb-3">Solo, Clima e Processo de Construção em ${city.name}</h2>
            <p class="text-slate-700 leading-relaxed mb-4">${city.localGeology}</p>
            <p class="text-xs sm:text-sm font-semibold text-[#0a2540]">Fundação Recomendada: ${city.recommendedDepthEstimate}</p>
          </section>

          <section class="my-8">
            <h2 class="text-2xl font-bold text-[#0a2540] mb-4">Bairros e Localidades Atendidas em ${city.name}</h2>
            <div class="flex flex-wrap gap-2">
              ${city.neighborhoods.map(b => `<span class="text-xs bg-slate-100 px-3 py-1.5 rounded-lg text-slate-700">${b}</span>`).join("")}
            </div>
          </section>

          <section class="my-8">
            <h2 class="text-2xl font-bold text-[#0a2540] mb-4">Serviços de Construção Civil em ${city.name}</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              ${SERVICES_DATA.map(s => `
                <a href="/servicos/${s.slug}/" class="p-3 border border-slate-200 rounded-xl bg-white hover:bg-sky-50 text-slate-800 text-sm font-semibold">
                  ${s.name} em ${city.name}
                </a>
              `).join("")}
            </div>
          </section>

          <section class="my-8 pt-6 border-t border-slate-200">
            <h2 class="text-lg font-bold text-[#0a2540] mb-3">Outras Cidades Atendidas na Região dos Lagos</h2>
            <div class="flex flex-wrap gap-2">
              ${CITIES_DATA.filter(c => c.slug !== city.slug).map(c => `
                <a href="/${c.slug}/" class="text-xs px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700">
                  ${c.name} - RJ
                </a>
              `).join("")}
            </div>
          </section>
        </article>
      `
    });
  }

  // 7. Sobre Nós
  routes.push({
    path: "/sobre/",
    getMeta: () => getAboutMetadata(),
    getSchemas: () => [
      generateWebPageSchema(
        "Sobre Nós | Construtor Legalizado em São Pedro da Aldeia RJ",
        "Conheça nossa trajetória de mais de 35 anos em construção civil, obras residenciais, reformas em geral e equipe completa em São Pedro da Aldeia e Região dos Lagos.",
        "/sobre/"
      ),
      generateBreadcrumbSchema([
        { name: "Início", url: "/" },
        { name: "Sobre Nós", url: "/sobre/" }
      ])
    ],
    renderHtmlBody: () => `
      <main class="max-w-5xl mx-auto px-4 py-12">
        <nav aria-label="Breadcrumb" class="text-xs text-slate-500 mb-4">
          <a href="/">Início</a> &gt; <span>Sobre Nós</span>
        </nav>
        <h1 class="text-3xl sm:text-5xl font-black text-[#0a2540] mb-4">Mais de 35 Anos Construindo com Solidez e Confiança</h1>
        <p class="text-lg text-slate-600 mb-8 max-w-3xl">Referência em reformas e construção em São Pedro da Aldeia e toda a Região dos Lagos. Construtor legalizado com equipe completa para obras residenciais e comerciais do alicerce ao acabamento fino.</p>
      </main>
    `
  });

  // 8. Contato
  routes.push({
    path: "/contato/",
    getMeta: () => getContactMetadata(),
    getSchemas: () => [
      generateWebPageSchema(
        "Contato e Orçamento de Obra | Construção e Reformas São Pedro da Aldeia RJ",
        "Entre em contato conosco para solicitar visita técnica, consultoria de obra e orçamento de construção e reforma em São Pedro da Aldeia, Cabo Frio, Búzios e região.",
        "/contato/"
      ),
      generateBreadcrumbSchema([
        { name: "Início", url: "/" },
        { name: "Contato", url: "/contato/" }
      ])
    ],
    renderHtmlBody: () => `
      <main class="max-w-5xl mx-auto px-4 py-12">
        <nav aria-label="Breadcrumb" class="text-xs text-slate-500 mb-4">
          <a href="/">Início</a> &gt; <span>Contato</span>
        </nav>
        <h1 class="text-3xl sm:text-5xl font-black text-[#0a2540] mb-4">Fale com Nosso Construtor e Solicite seu Orçamento</h1>
        <p class="text-lg text-slate-600 mb-8 max-w-3xl">Estamos prontos para atender seu projeto residencial ou comercial em São Pedro da Aldeia e em toda a Região dos Lagos.</p>
        <div class="p-6 bg-slate-50 rounded-2xl border border-slate-200">
          <p class="font-bold text-[#0a2540]">Telefone e WhatsApp: ${BUSINESS_DATA.whatsappFormatted}</p>
          <p class="text-slate-600 mt-1">Endereço: ${BUSINESS_DATA.address.street}, ${BUSINESS_DATA.address.neighborhood} - ${BUSINESS_DATA.address.city} / ${BUSINESS_DATA.address.stateCode}</p>
        </div>
      </main>
    `
  });

  // 9. Política de Privacidade
  routes.push({
    path: "/politica-de-privacidade/",
    getMeta: () => getPrivacyPolicyMetadata(),
    getSchemas: () => [
      generateWebPageSchema(
        `Política de Privacidade | ${BUSINESS_DATA.name}`,
        "Política de privacidade e proteção de dados pessoais (LGPD) para solicitações de orçamento e serviços de construção civil em São Pedro da Aldeia RJ.",
        "/politica-de-privacidade/"
      ),
      generateBreadcrumbSchema([
        { name: "Início", url: "/" },
        { name: "Política de Privacidade", url: "/politica-de-privacidade/" }
      ])
    ],
    renderHtmlBody: () => `
      <main class="max-w-4xl mx-auto px-4 py-12">
        <nav aria-label="Breadcrumb" class="text-xs text-slate-500 mb-4">
          <a href="/">Início</a> &gt; <span>Política de Privacidade</span>
        </nav>
        <h1 class="text-3xl sm:text-4xl font-black text-[#0a2540] mb-4">Política de Privacidade</h1>
        <p class="text-slate-600 leading-relaxed">Esta política de privacidade descreve como coletamos e protegemos seus dados pessoais de acordo com a Lei Geral de Proteção de Dados (LGPD) ao utilizar nossos serviços e solicitar orçamentos.</p>
      </main>
    `
  });

  // 10. Termos de Uso
  routes.push({
    path: "/termos-de-uso/",
    getMeta: () => getTermsOfUseMetadata(),
    getSchemas: () => [
      generateWebPageSchema(
        `Termos de Uso | ${BUSINESS_DATA.name}`,
        "Termos e condições de uso do site, da calculadora de obra e das simulações de construção e reformas em São Pedro da Aldeia e Região dos Lagos.",
        "/termos-de-uso/"
      ),
      generateBreadcrumbSchema([
        { name: "Início", url: "/" },
        { name: "Termos de Uso", url: "/termos-de-uso/" }
      ])
    ],
    renderHtmlBody: () => `
      <main class="max-w-4xl mx-auto px-4 py-12">
        <nav aria-label="Breadcrumb" class="text-xs text-slate-500 mb-4">
          <a href="/">Início</a> &gt; <span>Termos de Uso</span>
        </nav>
        <h1 class="text-3xl sm:text-4xl font-black text-[#0a2540] mb-4">Termos de Uso</h1>
        <p class="text-slate-600 leading-relaxed">Termos e condições de utilização das ferramentas, simulações técnicas e informações disponibilizadas neste portal de construção civil.</p>
      </main>
    `
  });

  return routes;
}

export async function prerender() {
  console.log("🚀 Iniciando Pré-Renderização Estática das 27 Rotas para SEO Técnico...");

  const templatePath = path.join(DIST_DIR, "index.html");
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Arquivo template não encontrado em ${templatePath}. Execute 'vite build' primeiro.`);
  }

  const rawTemplate = fs.readFileSync(templatePath, "utf-8");
  const routes = getRoutes();
  console.log(`📋 Total de rotas mapeadas: ${routes.length} rotas.`);

  for (const route of routes) {
    const meta = route.getMeta();
    const schemas = route.getSchemas();
    const bodyContent = route.renderHtmlBody();

    let html = rawTemplate;

    // 1. Atualiza <title>
    html = html.replace(/<title>.*?<\/title>/is, `<title>${meta.title}</title>`);

    // 2. Atualiza <meta name="description" ...>
    html = html.replace(
      /<meta\s+name="description"\s+content=".*?"\s*\/?>/is,
      `<meta name="description" content="${meta.description}" />`
    );

    // 3. Atualiza ou injeta <link rel="canonical" ...>
    if (/<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i.test(html)) {
      html = html.replace(
        /<link\s+rel="canonical"\s+href=".*?"\s*\/?>/is,
        `<link rel="canonical" href="${meta.canonical}" />`
      );
    } else {
      html = html.replace("</head>", `    <link rel="canonical" href="${meta.canonical}" />\n  </head>`);
    }

    // 4. Atualiza OpenGraph tags
    html = html.replace(
      /<meta\s+property="og:title"\s+content=".*?"\s*\/?>/is,
      `<meta property="og:title" content="${meta.ogTitle || meta.title}" />`
    );
    html = html.replace(
      /<meta\s+property="og:description"\s+content=".*?"\s*\/?>/is,
      `<meta property="og:description" content="${meta.ogDescription || meta.description}" />`
    );
    html = html.replace(
      /<meta\s+property="og:url"\s+content=".*?"\s*\/?>/is,
      `<meta property="og:url" content="${meta.canonical}" />`
    );
    if (meta.ogImage) {
      html = html.replace(
        /<meta\s+property="og:image"\s+content=".*?"\s*\/?>/is,
        `<meta property="og:image" content="${meta.ogImage}" />`
      );
    }

    // 5. Atualiza Twitter tags
    html = html.replace(
      /<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/is,
      `<meta name="twitter:title" content="${meta.twitterTitle || meta.title}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/is,
      `<meta name="twitter:description" content="${meta.twitterDescription || meta.description}" />`
    );
    if (meta.ogImage) {
      html = html.replace(
        /<meta\s+name="twitter:image"\s+content=".*?"\s*\/?>/is,
        `<meta name="twitter:image" content="${meta.twitterImage || meta.ogImage}" />`
      );
    }

    // 6. Injeta Schemas JSON-LD dedicados da rota
    const schemaScripts = schemas
      .map(s => `    <script type="application/ld+json">\n${JSON.stringify(s, null, 2)}\n    </script>`)
      .join("\n");

    // Remove o schema default do template e substitui pelos schemas da rota
    html = html.replace(/<script\s+type="application\/ld\+json">.*?<\/script>/is, schemaScripts);

    // 7. Injeta o HTML Semântico dentro de <div id="root">
    html = html.replace(
      /<div\s+id="root"><\/div>/is,
      `<div id="root">${bodyContent}</div>`
    );

    // 8. Salva o arquivo no diretório correspondente
    if (route.path === "/") {
      fs.writeFileSync(templatePath, html, "utf-8");
      console.log(`  ✓ [1/27] Home "/" pré-renderizada com sucesso em dist/index.html`);
    } else {
      const cleanSubPath = route.path.replace(/^\/+|\/+$/g, "");
      const targetDir = path.join(DIST_DIR, cleanSubPath);
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }
      const targetFile = path.join(targetDir, "index.html");
      fs.writeFileSync(targetFile, html, "utf-8");
      console.log(`  ✓ [${routes.indexOf(route) + 1}/27] Rota "${route.path}" salva em ${cleanSubPath}/index.html`);
    }
  }

  console.log("✨ Sucesso! Todas as 27 páginas foram pré-renderizadas com metadados únicos e links semânticos.");
}

// Execução direta via CLI
if (require.main === module || process.argv[1]?.endsWith("prerender.ts")) {
  prerender().catch((err) => {
    console.error("❌ Erro ao pré-renderizar rotas:", err);
    process.exit(1);
  });
}
