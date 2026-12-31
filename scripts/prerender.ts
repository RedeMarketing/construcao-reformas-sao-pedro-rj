/**
 * Script de Pré-Renderização Estática (SSG) para todas as rotas válidas + página 404 real
 * 
 * Gera arquivos index.html dedicados e pré-renderizados para cada rota:
 * - Metadados 100% exclusivos (<title>, <meta description>, <link rel="canonical">)
 * - Tags OpenGraph e Twitter Cards específicas
 * - Dados Estruturados Schema.org (@graph único com @id consistente, sem duplicidade)
 * - Conteúdo HTML semântico no <div id="root"> para indexação imediata no Googlebot
 * - Página /404.html com meta robots noindex, nofollow e sem canonical para resposta HTTP 404 real
 * - Preload da imagem LCP para otimização de velocidade no mobile
 */

import fs from "node:fs";
import path from "node:path";
import { SERVICES_DATA } from "../src/data/services";
import { CITIES_DATA } from "../src/data/cities";
import { BUSINESS_DATA } from "../src/data/business";
import { GALLERY_DATA } from "../src/data/gallery";
import { MAIN_FAQS } from "../src/data/faq";
import {
  SERVICE_LISTING_ANCHORS,
  SERVICE_RELATED_ANCHORS,
  RELATED_SERVICES_MAP,
  CROSS_CITY_LINKS_SLUGS,
} from "../src/data/serviceLinks";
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
  getNotFoundMetadata,
  PageMetadata
} from "../src/seo/metadata";
import {
  generateLocalBusinessSchema,
  generateCityServiceSchema,
  generateCityWebPageSchema,
  generateServiceSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateWebApplicationSchema,
  generateWebPageSchema,
  generateCollectionPageSchema,
  generateWebSiteSchema,
  toJsonLdGraph
} from "../src/seo/schema";

interface RouteConfig {
  path: string;
  getMeta: () => PageMetadata;
  getSchemas: () => Record<string, unknown>[];
  renderHtmlBody: () => string;
  preloadImageUrl?: string;
  preloadImageType?: string;
}

const DIST_DIR = path.resolve(process.cwd(), "dist");

function findBuiltHeroAsset(): string | undefined {
  const assetsDir = path.join(DIST_DIR, "assets");
  if (!fs.existsSync(assetsDir)) return undefined;
  const files = fs.readdirSync(assetsDir);
  const heroFile = files.find((f) => f.startsWith("hero_silverado_trailer") && /\.(jpg|jpeg|webp|png)$/i.test(f));
  return heroFile ? `/assets/${heroFile}` : undefined;
}

const FAQ_CITY_LINKS: { name: string; href: string }[] = [
  { name: "Cabo Frio", href: "/cabo-frio/" },
  { name: "Armação dos Búzios", href: "/armacao-dos-buzios/" },
  { name: "Arraial do Cabo", href: "/arraial-do-cabo/" },
  { name: "Iguaba Grande", href: "/iguaba-grande/" },
];

function linkFaqCitiesHtml(question: string, answer: string): string {
  if (question !== "Quais cidades e regiões vocês atendem a partir de São Pedro da Aldeia?") {
    return answer;
  }
  let html = answer;
  for (const city of FAQ_CITY_LINKS) {
    html = html.replace(
      city.name,
      `<a href="${city.href}" class="text-[#0284c7] font-semibold hover:underline">${city.name}</a>`
    );
  }
  return html;
}

function getRoutes(heroPreloadUrl?: string): RouteConfig[] {
  const routes: RouteConfig[] = [];
  const businessSchema = generateLocalBusinessSchema();

  // 1. Home (com FAQPage das 9 perguntas visíveis)
  routes.push({
    path: "/",
    preloadImageUrl: heroPreloadUrl,
    getMeta: () => getHomeMetadata(),
    getSchemas: () => [
      businessSchema,
      generateWebSiteSchema(),
      generateFAQSchema(MAIN_FAQS),
    ],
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
        <p class="text-lg text-slate-600 mb-4 max-w-3xl">Mais de 35 anos de tradição executando obras do zero, reforma de casa, manutenção predial e acabamentos finos com <a href="/sobre/" class="text-[#0284c7] font-semibold hover:underline">empresa legalizada</a> e equipe própria na Região dos Lagos.</p>
        <p class="text-base text-slate-600 mb-8 max-w-3xl">Com mais de 35 anos de tradição, somos uma empresa experiente em <a href="/sao-pedro-da-aldeia/" class="text-[#0284c7] font-semibold hover:underline">São Pedro da Aldeia</a> e na Região dos Lagos oferecendo mão de obra qualificada em alvenaria, <a href="/servicos/reformas-de-telhados-e-coberturas/" class="text-[#0284c7] font-semibold hover:underline">reformas de telhados</a>, <a href="/servicos/impermeabilizacao-de-lajes-e-fundacoes/" class="text-[#0284c7] font-semibold hover:underline">impermeabilização</a>, <a href="/servicos/gesso-e-drywall/" class="text-[#0284c7] font-semibold hover:underline">gesso e drywall</a>, piscina, muro, <a href="/servicos/pintura-profissional-e-efeitos-decorativos/" class="text-[#0284c7] font-semibold hover:underline">pintura profissional</a>, <a href="/servicos/instalacoes-eletricas-e-iluminacao/" class="text-[#0284c7] font-semibold hover:underline">instalações elétricas</a> e <a href="/servicos/instalacoes-hidraulicas-e-esgoto/" class="text-[#0284c7] font-semibold hover:underline">instalações hidráulicas</a>. Segurança técnica, pontualidade de cronograma e garantia comprovada.</p>
        
        <section class="my-10">
          <h2 class="text-2xl font-bold text-[#0a2540] mb-4">Serviços Especializados de Construção</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            ${SERVICES_DATA.map(s => `
              <div class="p-4 border border-slate-200 rounded-xl bg-slate-50">
                <h3 class="font-bold text-base text-[#0a2540]"><a href="/servicos/${s.slug}/" class="hover:underline">${s.name}</a></h3>
                <p class="text-xs text-slate-600 mt-1">${s.shortDescription}</p>
              </div>
            `).join("")}
          </div>
        </section>

        <section class="my-10">
          <h2 class="text-2xl font-bold text-[#0a2540] mb-4">Cidades Atendidas na Região dos Lagos</h2>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
            ${CITIES_DATA.map(c => `
              <a href="/${c.slug}/" class="p-3 border border-slate-200 rounded-xl bg-white hover:bg-sky-50 text-slate-800 font-semibold text-sm">
                Construção e reformas em ${c.name}
              </a>
            `).join("")}
          </div>
          <div class="mt-6 text-center space-y-2">
            <div><a href="/cidades/" class="text-sm font-bold text-[#0284c7] hover:underline">Todas as cidades atendidas na Região dos Lagos</a></div>
            <p class="text-xs text-slate-600">Precisa agendar uma visita técnica? Fale diretamente pela nossa <a href="/contato/" class="text-[#0284c7] font-semibold hover:underline">página de contato e orçamento</a>.</p>
          </div>
        </section>

        <section id="galeria-obras" class="py-12 sm:py-16 bg-white">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div>
                <h2 class="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0a2540] tracking-tight">Qualidade em Cada Detalhe</h2>
                <p class="text-sm sm:text-base text-slate-600 mt-2 max-w-xl">Confira registros de construções novas do zero, reformas residenciais e comerciais, telhados, pisos, porcelanatos e áreas de lazer executadas por nossa equipe em São Pedro da Aldeia e região.</p>
              </div>
              <div class="flex flex-wrap gap-2">
                <span class="text-xs font-bold px-3.5 py-2 rounded-full bg-[#0284c7] text-white shadow-sm">Todas as Obras</span>
                <span class="text-xs font-bold px-3.5 py-2 rounded-full bg-slate-100 text-slate-600">Construção do Zero</span>
                <span class="text-xs font-bold px-3.5 py-2 rounded-full bg-slate-100 text-slate-600">Reformas Gerais</span>
                <span class="text-xs font-bold px-3.5 py-2 rounded-full bg-slate-100 text-slate-600">Telhados &amp; Calhas</span>
                <span class="text-xs font-bold px-3.5 py-2 rounded-full bg-slate-100 text-slate-600">Pisos &amp; Acabamento</span>
                <span class="text-xs font-bold px-3.5 py-2 rounded-full bg-slate-100 text-slate-600">Gesso &amp; Drywall</span>
                <span class="text-xs font-bold px-3.5 py-2 rounded-full bg-slate-100 text-slate-600">Área Gourmet &amp; Lazer</span>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              ${GALLERY_DATA.map(item => `
                <div class="rounded-2xl overflow-hidden shadow-sm bg-slate-100 border border-slate-200/80 flex flex-col" data-category="${item.category}">
                  <div class="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
                    <img src="${item.imageUrl}" alt="${item.alt}" width="${item.width || 600}" height="${item.height || 450}" loading="lazy" decoding="async" class="w-full h-full object-cover" />
                  </div>
                  <div class="p-4 bg-white flex-1 flex flex-col justify-between">
                    <div>
                      <h3 class="text-base font-bold text-[#0a2540] mb-1">${item.title}</h3>
                      <p class="text-xs text-slate-500 leading-relaxed line-clamp-2">${item.description}</p>
                    </div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </section>

        <section class="my-10">
          <h2 class="text-2xl font-bold text-[#0a2540] mb-4">Perguntas Frequentes sobre Construção e Reformas</h2>
          <div class="space-y-3">
            ${MAIN_FAQS.map(f => `
              <div class="p-4 border border-slate-200 rounded-xl">
                <h3 class="font-bold text-[#0a2540]">${f.question}</h3>
                <p class="text-sm text-slate-600 mt-1">${linkFaqCitiesHtml(f.question, f.answer)}</p>
              </div>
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
      businessSchema,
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
      businessSchema,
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
              <a href="/servicos/${s.slug}/" class="text-sm font-bold text-[#0284c7] hover:underline">${SERVICE_LISTING_ANCHORS[s.slug] || `Ver ${s.name.toLowerCase()}`} →</a>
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
      preloadImageUrl: service.heroImage,
      preloadImageType: service.heroImage?.endsWith(".png")
        ? "image/png"
        : service.heroImage?.endsWith(".webp")
          ? "image/webp"
          : service.heroImage?.endsWith(".jpg") || service.heroImage?.endsWith(".jpeg")
            ? "image/jpeg"
            : undefined,
      getMeta: () => getServiceMetadata(service),
      getSchemas: () => [
        businessSchema,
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
            ${service.heroImage ? `<img src="${service.heroImage}" alt="${service.heroImageAlt || `${service.name} em São Pedro da Aldeia RJ`}" width="${service.heroImageWidth || 1920}" height="${service.heroImageHeight || 1080}" loading="eager" decoding="async" fetchpriority="high" class="mt-6 w-full max-w-4xl h-auto rounded-2xl object-cover" />` : ""}
          </header>

          <section class="my-8 p-6 bg-slate-50 rounded-2xl border border-slate-200">
            <h2 class="text-2xl font-bold text-[#0a2540] mb-3">Como Funciona o Serviço de ${service.name}</h2>
            ${service.secondaryImage ? `
              <div class="grid grid-cols-1 md:grid-cols-12 gap-5 items-center mb-6">
                <p class="md:col-span-7 text-slate-700 leading-relaxed">${service.fullDescription}</p>
                <figure class="md:col-span-5">
                  <img src="${service.secondaryImage}" alt="${service.secondaryImageAlt || `${service.name} em São Pedro da Aldeia RJ`}" width="${service.secondaryImageWidth || 740}" height="${service.secondaryImageHeight || 493}" loading="lazy" decoding="async" class="w-full h-auto rounded-xl object-cover" />
                  ${service.secondaryImageCaption ? `<figcaption class="mt-2 text-xs text-slate-500">${service.secondaryImageCaption}</figcaption>` : ""}
                </figure>
              </div>
            ` : `
              <p class="text-slate-700 leading-relaxed mb-6">${service.fullDescription}</p>
            `}
            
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
            <h2 class="text-2xl font-black text-[#0a2540] mb-4">Serviços relacionados</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              ${(RELATED_SERVICES_MAP[service.slug] || [])
                .map(relSlug => SERVICES_DATA.find(s => s.slug === relSlug))
                .filter((rel): rel is (typeof SERVICES_DATA)[number] => Boolean(rel))
                .map(rel => `
                  <a href="/servicos/${rel.slug}/" class="p-5 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 transition-all block">
                    <h3 class="text-base font-bold text-[#0a2540] mb-2">${SERVICE_RELATED_ANCHORS[rel.slug] || rel.name}</h3>
                    <p class="text-xs sm:text-sm text-slate-600">${rel.shortDescription}</p>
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
      businessSchema,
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
              <a href="/${c.slug}/" class="text-sm font-bold text-[#0284c7] hover:underline">Construção e reformas em ${c.name} →</a>
            </article>
          `).join("")}
        </div>
      </main>
    `
  });

  // 6. 7 Páginas Individuais de Cidades (vinculadas via @id à entidade única da empresa)
  for (const city of CITIES_DATA) {
    routes.push({
      path: `/${city.slug}/`,
      getMeta: () => getCityMetadata(city),
      getSchemas: () => [
        generateCityServiceSchema(city),
        generateCityWebPageSchema(city),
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

          ${city.introHeading && city.introParagraph ? `
            <section class="my-8 p-6 bg-white rounded-2xl border border-slate-200">
              <h2 class="text-2xl font-bold text-[#0a2540] mb-3">${city.introHeading}</h2>
              <p class="text-slate-700 leading-relaxed">${city.introParagraph}</p>
            </section>
          ` : ""}

          <section class="my-8 p-6 bg-sky-50/70 rounded-2xl border border-sky-100">
            <h2 class="text-2xl font-bold text-[#0a2540] mb-3">${city.geologyHeading || `Solo, Clima e Processo de Construção em ${city.name}`}</h2>
            <p class="text-slate-700 leading-relaxed mb-4">${city.localGeology}</p>
            <p class="text-xs sm:text-sm font-semibold text-[#0a2540] mb-2">Fundação Recomendada: ${city.recommendedDepthEstimate}</p>
            ${city.waterTableNotes ? `<p class="text-xs sm:text-sm text-slate-700">${city.waterTableNotes}</p>` : ""}
          </section>

          <section class="my-8 p-6 bg-slate-50 rounded-2xl border border-slate-200">
            <h2 class="text-2xl font-bold text-[#0a2540] mb-3">${city.benefitsHeading || `Por que Escolher Nosso Construtor em ${city.name}?`}</h2>
            <ul class="space-y-2 text-sm text-slate-700 list-disc pl-5">
              ${city.keyLocalBenefits.map(b => `<li>${b}</li>`).join("")}
            </ul>
          </section>

          <section class="my-8">
            <h2 class="text-2xl font-bold text-[#0a2540] mb-2">${city.neighborhoodsHeading || `Bairros e Localidades Atendidas em ${city.name}`}</h2>
            ${city.neighborhoodsSubtitle ? `<p class="text-sm text-slate-600 mb-4">${city.neighborhoodsSubtitle}</p>` : ""}
            <div class="flex flex-wrap gap-2 mb-4">
              ${city.neighborhoods.map(b => `<span class="text-xs bg-slate-100 px-3 py-1.5 rounded-lg text-slate-700">${b}</span>`).join("")}
            </div>
            ${city.condominiums && city.condominiums.length > 0 ? `
              <h3 class="text-base font-bold text-[#0a2540] mt-4 mb-2">Condomínios Fechados e Loteamentos em ${city.name}</h3>
              <div class="flex flex-wrap gap-2">
                ${city.condominiums.map(condo => `<span class="text-xs bg-white border border-slate-200 px-3 py-1.5 rounded-lg text-slate-700">${condo}</span>`).join("")}
              </div>
            ` : ""}
          </section>

          <section class="my-8">
            <h2 class="text-2xl font-bold text-[#0a2540] mb-2">${city.servicesHeading || `Serviços de Construção Civil em ${city.name}`}</h2>
            ${city.servicesIntro ? `<p class="text-sm text-slate-600 mb-4">${city.servicesIntro}</p>` : ""}
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-4">
              ${SERVICES_DATA.map(s => `
                <a href="/servicos/${s.slug}/" class="p-3 border border-slate-200 rounded-xl bg-white hover:bg-sky-50 text-slate-800 text-sm font-semibold">
                  ${s.name} em ${city.name}
                </a>
              `).join("")}
            </div>
            <p class="text-sm text-slate-600">Deseja solicitar visita técnica e orçamento para seu imóvel em ${city.name}? Fale conosco pela <a href="/contato/" class="text-[#0284c7] font-semibold hover:underline">página de contato</a>.</p>
          </section>

          ${city.experienceHeading || city.experienceParagraph ? `
            <section class="my-8 p-6 bg-slate-50 rounded-2xl border border-slate-200">
              ${city.experienceHeading ? `<h2 class="text-2xl font-bold text-[#0a2540] mb-3">${city.experienceHeading}</h2>` : ""}
              ${city.experienceParagraph ? `<p class="text-slate-700 leading-relaxed">${city.experienceParagraph}</p>` : ""}
            </section>
          ` : ""}

          ${city.faqs && city.faqs.length > 0 ? `
            <section class="my-8">
              <h2 class="text-2xl font-bold text-[#0a2540] mb-2">${city.faqTitle || `Perguntas Frequentes sobre Obras e Reformas em ${city.name}`}</h2>
              ${city.faqSubtitle ? `<p class="text-sm text-slate-600 mb-4">${city.faqSubtitle}</p>` : ""}
              <div class="space-y-3">
                ${city.faqs.map(f => `
                  <div class="p-4 border border-slate-200 rounded-xl">
                    <h3 class="font-bold text-[#0a2540]">${f.question}</h3>
                    <p class="text-sm text-slate-600 mt-1">${f.answer}</p>
                  </div>
                `).join("")}
              </div>
            </section>
          ` : ""}

          <section class="my-8 pt-6 border-t border-slate-200">
            <h2 class="text-lg font-bold text-[#0a2540] mb-3">Outras Cidades Atendidas na Região dos Lagos</h2>
            <div class="flex flex-wrap gap-2">
              ${CITIES_DATA.filter(c => c.slug !== city.slug).map(c => `
                <a href="/${c.slug}/" class="text-xs px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700">
                  ${(CROSS_CITY_LINKS_SLUGS as readonly string[]).includes(city.slug) ? `Construção e reformas em ${c.name}` : `${c.name} - RJ`}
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
      businessSchema,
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
        <p class="text-lg text-slate-600 mb-8 max-w-3xl">Referência em reformas e construção em São Pedro da Aldeia e toda a Região dos Lagos. Construtor legalizado com equipe completa para obras residenciais e comerciais do alicerce ao acabamento fino. Para agendar uma visita técnica, acesse nossa <a href="/contato/" class="text-[#0284c7] font-semibold hover:underline">página de contato</a>.</p>
      </main>
    `
  });

  // 8. Contato
  routes.push({
    path: "/contato/",
    getMeta: () => getContactMetadata(),
    getSchemas: () => [
      businessSchema,
      generateWebPageSchema(
        "Contato e Orçamento | Construção em São Pedro da Aldeia RJ",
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
        <p class="text-lg text-slate-600 mb-8 max-w-3xl">Estamos prontos para atender seu projeto residencial ou comercial em São Pedro da Aldeia e em toda a Região dos Lagos. Conheça também <a href="/sobre/" class="text-[#0284c7] font-semibold hover:underline">nossa trajetória de mais de 35 anos</a>.</p>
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
      businessSchema,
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
      businessSchema,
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

function applyHeadMeta(rawTemplate: string, meta: PageMetadata, schemaGraph: Record<string, unknown> | null, preloadImageUrl?: string, preloadImageType?: string): string {
  let html = rawTemplate;

  // 1. Atualiza <title>
  html = html.replace(/<title>.*?<\/title>/is, `<title>${meta.title}</title>`);

  // 2. Atualiza <meta name="description" ...>
  html = html.replace(
    /<meta\s+name="description"\s+content=".*?"\s*\/?>/is,
    `<meta name="description" content="${meta.description}" />`
  );

  // 3. Canonical ou noindex para 404 real
  if (meta.noindex) {
    html = html.replace(/<link\s+rel="canonical"\s+href=".*?"\s*\/?>\s*/is, "");
    html = html.replace("</head>", `    <meta name="robots" content="noindex, nofollow" />\n  </head>`);
  } else {
    if (/<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i.test(html)) {
      html = html.replace(
        /<link\s+rel="canonical"\s+href=".*?"\s*\/?>/is,
        `<link rel="canonical" href="${meta.canonical}" />`
      );
    } else {
      html = html.replace("</head>", `    <link rel="canonical" href="${meta.canonical}" />\n  </head>`);
    }
  }

  // 4. Preload da imagem LCP (quando aplicável)
  if (preloadImageUrl) {
    const typeAttr = preloadImageType ? ` type="${preloadImageType}"` : "";
    html = html.replace("</head>", `    <link rel="preload" as="image" href="${preloadImageUrl}" fetchpriority="high"${typeAttr} />\n  </head>`);
  }

  // 5. Atualiza OpenGraph tags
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
    const ogImgExtras: string[] = [];
    if (meta.ogImageWidth) ogImgExtras.push(`    <meta property="og:image:width" content="${meta.ogImageWidth}" />`);
    if (meta.ogImageHeight) ogImgExtras.push(`    <meta property="og:image:height" content="${meta.ogImageHeight}" />`);
    if (meta.ogImageType) ogImgExtras.push(`    <meta property="og:image:type" content="${meta.ogImageType}" />`);
    if (ogImgExtras.length > 0) {
      html = html.replace(
        `<meta property="og:image" content="${meta.ogImage}" />`,
        `<meta property="og:image" content="${meta.ogImage}" />\n${ogImgExtras.join("\n")}`
      );
    }
  }

  // 6. Atualiza Twitter tags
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

  // 7. Injeta UM ÚNICO Schema JSON-LD (@graph) no template
  const schemaReplacement = schemaGraph
    ? `<script type="application/ld+json" id="seo-jsonld">${JSON.stringify(schemaGraph)}</script>`
    : "";
  html = html.replace(/<script\s+type="application\/ld\+json"[^>]*>.*?<\/script>/is, schemaReplacement);

  return html;
}

export async function prerender() {
  console.log("🚀 Iniciando Pré-Renderização Estática das Rotas + Página 404 para SEO Técnico...");

  const templatePath = path.join(DIST_DIR, "index.html");
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Arquivo template não encontrado em ${templatePath}. Execute 'vite build' primeiro.`);
  }

  const rawTemplate = fs.readFileSync(templatePath, "utf-8");
  const heroPreloadUrl = findBuiltHeroAsset();
  const routes = getRoutes(heroPreloadUrl);
  console.log(`📋 Total de rotas mapeadas: ${routes.length} rotas + 404.html.`);

  for (const route of routes) {
    const meta = route.getMeta();
    const schemaGraph = toJsonLdGraph(route.getSchemas());
    const bodyContent = route.renderHtmlBody();

    let html = applyHeadMeta(rawTemplate, meta, schemaGraph, route.preloadImageUrl, route.preloadImageType);
    html = html.replace(/<div\s+id="root"><\/div>/is, `<div id="root">${bodyContent}</div>`);

    if (route.path === "/") {
      fs.writeFileSync(templatePath, html, "utf-8");
      console.log(`  ✓ [1/${routes.length}] Home "/" pré-renderizada com sucesso em dist/index.html`);
    } else {
      const cleanSubPath = route.path.replace(/^\/+|\/+$/g, "");
      const targetDir = path.join(DIST_DIR, cleanSubPath);
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }
      const targetFile = path.join(targetDir, "index.html");
      fs.writeFileSync(targetFile, html, "utf-8");
      console.log(`  ✓ [${routes.indexOf(route) + 1}/${routes.length}] Rota "${route.path}" salva em ${cleanSubPath}/index.html`);
    }
  }

  // Gera dist/404.html dedicado para resposta HTTP 404 real (noindex, nofollow e sem canonical)
  const notFoundMeta = getNotFoundMetadata();
  let notFoundHtml = applyHeadMeta(rawTemplate, notFoundMeta, null);
  notFoundHtml = notFoundHtml.replace(
    /<div\s+id="root"><\/div>/is,
    `<div id="root"><main class="max-w-lg mx-auto px-4 py-16 text-center"><h1 class="text-3xl font-black text-[#0a2540] mb-3">Página não encontrada (404)</h1><p class="text-slate-600 mb-6">A página solicitada não existe ou foi movida.</p><a href="/" class="text-[#0284c7] font-bold hover:underline">Voltar para o início</a></main></div>`
  );
  fs.writeFileSync(path.join(DIST_DIR, "404.html"), notFoundHtml, "utf-8");
  console.log(`  ✓ Página 404 real salva em dist/404.html (noindex, nofollow)`);

  console.log("✨ Sucesso! Pré-renderização concluída com Schema.org unificado, LCP preload e 404 real.");
}

if (require.main === module || process.argv[1]?.endsWith("prerender.ts")) {
  prerender().catch((err) => {
    console.error("❌ Erro ao pré-renderizar rotas:", err);
    process.exit(1);
  });
}
