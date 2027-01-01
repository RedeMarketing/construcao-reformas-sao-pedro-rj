import React, { useEffect } from "react";
import { MapPin, ArrowRight, Phone, Building2 } from "lucide-react";
import { CityData, CITIES_DATA } from "../data/cities";
import { SERVICES_DATA } from "../data/services";
import { CITIES_INDEX_ANCHORS, getCityServiceCardAnchor } from "../data/serviceLinks";
import { Breadcrumbs } from "../components/Breadcrumbs/Breadcrumbs";
import { CalculatorSection } from "../components/Calculator/CalculatorSection";
import { ExperienceAndForm } from "../components/LeadForm/ExperienceAndForm";
import { FAQSection } from "../components/FAQ/FAQSection";
import { SEO } from "../components/SEO";
import { getCityMetadata } from "../seo/metadata";
import {
  generateCityServiceSchema,
  generateCityWebPageSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
} from "../seo/schema";
import { buildWhatsAppUrl, buildGeneralWhatsAppMessage, openWhatsAppUrl } from "../utils/whatsapp";
import { trackEvent } from "../utils/analytics";

interface CityPageProps {
  city: CityData;
  onNavigate: (path: string) => void;
}

export const CityPage: React.FC<CityPageProps> = ({ city, onNavigate }) => {
  const meta = getCityMetadata(city);

  useEffect(() => {
    trackEvent("city_page_viewed", { city: city.name });
  }, [city]);

  const breadcrumbs = [
    { label: "Cidades Atendidas", path: "/cidades" },
    { label: `${city.name} - RJ` },
  ];

  const cityServiceSchema = generateCityServiceSchema(city);
  const cityWebPageSchema = generateCityWebPageSchema(city);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Início", url: "/" },
    { name: "Cidades Atendidas", url: "/cidades" },
    { name: city.name, url: `/${city.slug}` },
  ]);
  const faqSchema = generateFAQSchema(city.faqs);

  const schemas = [
    cityServiceSchema,
    cityWebPageSchema,
    breadcrumbSchema,
    ...(city.faqs.length > 0 ? [faqSchema] : []),
  ];

  const handleCityWhatsApp = () => {
    trackEvent("whatsapp_clicked", { source: `city_page_${city.slug}` });
    const url = buildWhatsAppUrl(buildGeneralWhatsAppMessage(`Página de Construção e Reforma em ${city.name}`));
    openWhatsAppUrl(url);
  };

  return (
    <article className="w-full bg-white">
      {/* SEO Dinâmico e Canonical Oficial da Cidade */}
      <SEO
        title={meta.title}
        description={meta.description}
        path={`/${city.slug}`}
        ogImage={meta.ogImage}
        jsonLd={schemas}
      />

      {/* Breadcrumbs */}
      <div className="bg-slate-50 border-b border-slate-100">
        <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
      </div>

      {/* City Hero */}
      <section className="bg-gradient-to-b from-[#07172b] to-[#0a2540] text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-2xl sm:text-4xl lg:text-6xl font-black tracking-tight text-white mb-6 leading-[1.15]">
            {city.h1Title ? (
              city.h1Title
            ) : (
              <>Construção e Reformas em <span className="text-[#38bdf8]">{city.name}</span></>
            )}
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-200 max-w-3xl mx-auto leading-relaxed mb-8">
            {city.h1Subtext || city.heroText}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 max-w-xl mx-auto">
            <button
              onClick={handleCityWhatsApp}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#16a34a] hover:bg-[#15803d] text-white font-bold text-sm sm:text-base px-6 sm:px-7 py-3.5 rounded-full shadow-lg transition-all cursor-pointer min-h-[48px]"
            >
              <Phone className="w-5 h-5 flex-shrink-0" />
              <span>Solicitar Orçamento Rápido em {city.name}</span>
            </button>

            <button
              onClick={() => {
                document.getElementById("calculadora")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-6 py-3.5 rounded-full border border-white/20 transition-all cursor-pointer min-h-[48px]"
            >
              <span>Simular Estimativa de Obra</span>
              <ArrowRight className="w-4 h-4 flex-shrink-0" />
            </button>
          </div>
        </div>
      </section>

      {/* Local Construction & Soil Insights */}
      <section className="py-10 sm:py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {city.introHeading && city.introParagraph && (
          <div className="mb-8 p-6 sm:p-8 bg-white rounded-3xl border border-slate-200 shadow-xs">
            <h2 className="text-xl sm:text-2xl font-black text-[#0a2540] mb-3">
              {city.introHeading}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {city.introParagraph}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          <div className="p-6 sm:p-8 bg-sky-50/70 rounded-3xl border border-sky-100">
            <h2 className="text-xl sm:text-2xl font-black text-[#0a2540] mb-3">
              {city.geologyHeading || `Solo, Clima e o Processo de Construção em ${city.name}`}
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed mb-4">
              {city.localGeology}
            </p>
            <div className="p-4 bg-white rounded-xl border border-sky-200/60 text-xs text-slate-600 space-y-2.5">
              <div>
                <strong className="text-[#0a2540] block mb-1">Fundação e Estrutura Recomendada:</strong>
                {city.recommendedDepthEstimate}
              </div>
              {city.waterTableNotes && (
                <div className="pt-2.5 border-t border-slate-100">
                  <strong className="text-[#0a2540] block mb-1">Impermeabilização e Proteção em {city.name}:</strong>
                  {city.waterTableNotes}
                </div>
              )}
            </div>
          </div>

          <div className="p-6 sm:p-8 bg-slate-50 rounded-3xl border border-slate-200">
            <h2 className="text-xl sm:text-2xl font-black text-[#0a2540] mb-3">
              {city.benefitsHeading || `Por que Escolher Nosso Construtor em ${city.name}?`}
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {city.keyLocalBenefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0284c7] mt-2 flex-shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>

      {/* Neighborhoods & Localities */}
      <section className="py-10 bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <h2 className="text-xl sm:text-3xl font-black text-[#0a2540]">
              {city.neighborhoodsHeading || `ATENDEMOS DIVERSOS BAIRROS E CONDOMÍNIOS DE ${city.name.toUpperCase()}`}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              {city.neighborhoodsSubtitle || "Equipe completa preparada para atender residências de rua, condomínios fechados, orla e estabelecimentos comerciais."}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 mb-8">
            {city.neighborhoods.map((bairro, idx) => (
              <div
                key={idx}
                className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm text-center text-xs font-bold text-slate-700 flex items-center justify-center min-h-[44px] break-words"
              >
                {bairro}
              </div>
            ))}
          </div>

          {city.condominiums && city.condominiums.length > 0 && (
            <div className="mt-8 pt-8 border-t border-slate-200">
              <h3 className="text-sm font-bold text-[#0a2540] uppercase tracking-wider mb-3 text-center">
                Condomínios Fechados e Loteamentos com Obras em {city.name}
              </h3>
              <div className="flex flex-wrap justify-center gap-2">
                {city.condominiums.map((condo, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center text-xs font-semibold px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 shadow-xs"
                  >
                    🏡 {condo}
                  </span>
                ))}
              </div>
            </div>
          )}

          {(city.highDemandZones?.length > 0 || city.propertyTypes?.length > 0) && (
            <div className="mt-8 pt-8 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-6">
              {city.highDemandZones?.length > 0 && (
                <div className="bg-white p-5 rounded-2xl border border-slate-200">
                  <h3 className="text-sm font-bold text-[#0a2540] uppercase tracking-wider mb-3 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#0284c7]" />
                    Zonas de Maior Demanda em {city.name}
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    {city.highDemandZones.map((zone, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0284c7] mt-1.5 flex-shrink-0" />
                        <span>{zone}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {city.propertyTypes?.length > 0 && (
                <div className="bg-white p-5 rounded-2xl border border-slate-200">
                  <h3 className="text-sm font-bold text-[#0a2540] uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#0284c7]" />
                    Perfis de Imóveis e Obras em {city.name}
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    {city.propertyTypes.map((type, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0284c7] mt-1.5 flex-shrink-0" />
                        <span>{type}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Internal Linking Hub: Serviços Executados nesta Cidade */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0a2540]">
              {city.servicesHeading || `SERVIÇOS DE CONSTRUÇÃO E REFORMA EM ${city.name.toUpperCase()}`}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              {city.servicesIntro || `Conheça nossas soluções completas executadas com mestre de obras e equipe especializada em ${city.name}.`}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {SERVICES_DATA.map((srv) => {
              const variedAnchor = getCityServiceCardAnchor(city.slug, city.name, srv.slug, srv.name);
              const srvHref = `/servicos/${srv.slug}/`;
              return (
                <div
                  key={srv.slug}
                  className="p-4 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 transition-all flex flex-col justify-between gap-3"
                >
                  <div>
                    <h3 className="text-sm font-bold text-[#0a2540]">
                      {srv.name}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-0.5">
                      {srv.shortDescription.replace(/na Região dos Lagos/gi, `em ${city.name}`)}
                    </p>
                  </div>
                  <a
                    href={srvHref}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(srvHref);
                    }}
                    className="inline-flex items-center justify-between gap-2 text-xs font-bold text-[#0284c7] hover:underline pt-2 border-t border-slate-200/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] rounded"
                  >
                    <span>{variedAnchor}</span>
                    <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                  </a>
                </div>
              );
            })}
          </div>

          <p className="text-center text-sm text-slate-600">
            Deseja planejar sua obra em {city.name} com{" "}
            <a
              href="/sobre/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/sobre/");
              }}
              className="text-[#0284c7] font-semibold hover:underline cursor-pointer"
            >
              empresa legalizada
            </a>
            ? Simule na{" "}
            <a
              href="/calculadora-de-construcao-e-reforma/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/calculadora-de-construcao-e-reforma/");
              }}
              className="text-[#0284c7] font-semibold hover:underline cursor-pointer"
            >
              calculadora de obra e reforma
            </a>{" "}
            ou solicite visita técnica pela{" "}
            <a
              href="/contato/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/contato/");
              }}
              className="text-[#0284c7] font-semibold hover:underline cursor-pointer"
            >
              página de contato e orçamento
            </a>
            .
          </p>
        </div>
      </section>

      {/* Interactive Calculator configured exclusively for this city */}
      <CalculatorSection defaultCity={city.name} cityContext={city} onNavigate={onNavigate} />

      {/* Lead Form configured exclusively for this city */}
      <ExperienceAndForm
        initialCity={city.name}
        cityContext={city.name}
        customHeading={city.experienceHeading}
        customParagraph={city.experienceParagraph}
        onNavigate={onNavigate}
      />

      {/* City Specific FAQs */}
      {city.faqs.length > 0 && (
        <FAQSection
          customFaqs={city.faqs}
          title={city.faqTitle || `Perguntas Frequentes sobre Obras e Reformas em ${city.name}`}
          subtitle={city.faqSubtitle || `Respostas técnicas sobre solo, alvenaria, cronogramas e projetos na cidade de ${city.name}.`}
          onNavigate={onNavigate}
          excludeHref={`/${city.slug}/`}
        />
      )}

      {/* Cross-city internal links across all 7 cities */}
      <section className="py-10 bg-slate-50 border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-bold text-[#0a2540] mb-4">
            Outras Cidades Atendidas na Região dos Lagos
          </h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {CITIES_DATA.filter((c) => c.slug !== city.slug).map((otherCity) => (
              <a
                key={otherCity.slug}
                href={`/${otherCity.slug}/`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/${otherCity.slug}/`);
                }}
                className="text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:bg-sky-50 hover:border-sky-300 hover:text-[#0284c7] text-slate-700 transition-colors cursor-pointer"
              >
                Construção e reformas em {otherCity.name}
              </a>
            ))}
          </div>
          <p className="text-sm">
            <a
              href="/cidades/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/cidades/");
              }}
              className="inline-flex items-center gap-1.5 font-bold text-[#0284c7] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] rounded"
            >
              <span>{CITIES_INDEX_ANCHORS[city.slug] || "Todas as cidades atendidas na Região dos Lagos"}</span>
              <ArrowRight className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            </a>
          </p>
        </div>
      </section>
    </article>
  );
};
