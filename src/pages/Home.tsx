import React from "react";
import { ArrowRight } from "lucide-react";
import { Hero } from "../components/Hero/Hero";
import { ServicesBar } from "../components/Services/ServicesBar";
import { ExperienceAndForm } from "../components/LeadForm/ExperienceAndForm";
import { BenefitsSection } from "../components/Benefits/BenefitsSection";
import { CalculatorSection } from "../components/Calculator/CalculatorSection";
import { CitiesSection } from "../components/Cities/CitiesSection";
import { GallerySection } from "../components/Gallery/GallerySection";
import { FAQSection } from "../components/FAQ/FAQSection";
import { SEO } from "../components/SEO";
import { MAIN_FAQS } from "../data/faq";
import { getHomeMetadata } from "../seo/metadata";
import { generateLocalBusinessSchema, generateWebSiteSchema, generateFAQSchema } from "../seo/schema";

interface HomeProps {
  onNavigate: (path: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const meta = getHomeMetadata();
  const businessSchema = generateLocalBusinessSchema();
  const websiteSchema = generateWebSiteSchema();
  const faqSchema = generateFAQSchema(MAIN_FAQS);

  return (
    <main id="home-page" className="w-full">
      {/* SEO Dinâmico e Canonical Oficial da Home */}
      <SEO
        title={meta.title}
        description={meta.description}
        path="/"
        ogImage={meta.ogImage}
        jsonLd={[businessSchema, websiteSchema, faqSchema]}
      />

      {/* 1. Hero Principal */}
      <Hero
        onOpenQuoteModal={() => {
          document.getElementById("orcamento-form")?.scrollIntoView({ behavior: "smooth" });
        }}
        onNavigateToCalculator={() => onNavigate("/calculadora-de-construcao-e-reforma")}
        onNavigate={onNavigate}
      />

      {/* 2. Barra de Serviços em Destaque */}
      <ServicesBar
        onSelectService={(slug) => onNavigate(`/servicos/${slug}`)}
      />

      {/* 3. Seção Institucional & Formulário de Orçamento Rápido */}
      <ExperienceAndForm
        initialService="Construção Nova do Zero"
        initialCity="São Pedro da Aldeia"
        onNavigate={onNavigate}
      />

      {/* 4. Vantagens e Benefícios do Construtor Legalizado */}
      <BenefitsSection
        onNavigateToServices={() => onNavigate("/servicos")}
        onNavigateToCalculator={() => onNavigate("/calculadora-de-construcao-e-reforma")}
        onSelectService={(slug) => onNavigate(`/servicos/${slug}`)}
        onNavigate={onNavigate}
      />

      {/* 5. Calculadora e Simulador de Obra e Reforma */}
      <CalculatorSection
        defaultCity="São Pedro da Aldeia"
        onNavigate={onNavigate}
      />

      {/* 6. Cidades e Regiões Atendidas */}
      <CitiesSection
        onSelectCity={(slug) => onNavigate(`/${slug}`)}
      />

      {/* 7. Galeria de Fotos e Obras Recentes */}
      <GallerySection onNavigate={onNavigate} />

      {/* 8. Perguntas Frequentes (FAQ) */}
      <FAQSection onNavigate={onNavigate} />

      {/* 9. CTA Final Discreto pós-FAQ */}
      <section className="py-10 sm:py-12 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm sm:text-base font-semibold text-slate-700 mb-5">
            Pronto para planejar sua construção ou reforma com nossa equipe?
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <a
              href="/calculadora-de-construcao-e-reforma/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/calculadora-de-construcao-e-reforma/");
              }}
              className="inline-flex items-center justify-center gap-2 bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] focus-visible:ring-offset-2"
            >
              <span>Calcular estimativa da obra</span>
              <ArrowRight className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            </a>
            <a
              href="/contato/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/contato/");
              }}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 border border-slate-300 text-[#0a2540] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] focus-visible:ring-offset-2"
            >
              <span>Falar com a equipe e solicitar orçamento</span>
              <ArrowRight className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};
