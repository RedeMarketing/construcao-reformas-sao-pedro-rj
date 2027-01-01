import React from "react";
import { ArrowRight } from "lucide-react";
import { SERVICES_DATA } from "../data/services";
import { Breadcrumbs } from "../components/Breadcrumbs/Breadcrumbs";
import { CalculatorSection } from "../components/Calculator/CalculatorSection";
import { SEO } from "../components/SEO";
import { getCalculatorMetadata } from "../seo/metadata";
import { generateLocalBusinessSchema, generateWebApplicationSchema, generateBreadcrumbSchema } from "../seo/schema";

interface CalculatorPageProps {
  onNavigate: (path: string) => void;
}

export const CalculatorPage: React.FC<CalculatorPageProps> = ({ onNavigate }) => {
  const meta = getCalculatorMetadata();
  const breadcrumbs = [
    { label: "Calculadora de Obra e Reforma" }
  ];

  const businessSchema = generateLocalBusinessSchema();
  const appSchema = generateWebApplicationSchema();
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Início", url: "/" },
    { name: "Calculadora de Obra e Reforma", url: "/calculadora-de-construcao-e-reforma" },
  ]);

  return (
    <div className="w-full bg-white">
      {/* SEO Dinâmico e Canonical Oficial da Calculadora */}
      <SEO
        title={meta.title}
        description={meta.description}
        path="/calculadora-de-construcao-e-reforma"
        ogImage={meta.ogImage}
        jsonLd={[businessSchema, appSchema, breadcrumbSchema]}
      />

      <div className="bg-slate-50 border-b border-slate-100">
        <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
      </div>

      <CalculatorSection onNavigate={onNavigate} asMainHeading />

      <section className="py-10 sm:py-12 bg-slate-50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-black text-[#0a2540] mb-2">
            Serviços que você pode estimar
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            Confira as páginas técnicas dos serviços incluídos nas simulações ou fale diretamente com nossa equipe para orçamento detalhado em toda a{" "}
            <a
              href="/cidades/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/cidades/");
              }}
              className="text-[#0284c7] font-semibold hover:underline"
            >
              Região dos Lagos
            </a>
            . Atuamos com equipe própria em{" "}
            <a
              href="/armacao-dos-buzios/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/armacao-dos-buzios/");
              }}
              className="text-[#0284c7] font-semibold hover:underline"
            >
              construções na península de Búzios
            </a>
            ,{" "}
            <a
              href="/arraial-do-cabo/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/arraial-do-cabo/");
              }}
              className="text-[#0284c7] font-semibold hover:underline"
            >
              reformas litorâneas em Arraial do Cabo
            </a>{" "}
            e{" "}
            <a
              href="/iguaba-grande/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/iguaba-grande/");
              }}
              className="text-[#0284c7] font-semibold hover:underline"
            >
              obras térreas em Iguaba Grande
            </a>
            .
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-6">
            {SERVICES_DATA.map((s) => (
              <a
                key={s.slug}
                href={`/servicos/${s.slug}/`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/servicos/${s.slug}/`);
                }}
                className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-white border border-slate-200 hover:border-sky-300 hover:bg-sky-50 text-xs sm:text-sm font-semibold text-[#0a2540] hover:text-[#0284c7] transition-colors"
              >
                <span>{s.name}</span>
                <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
            <a
              href="/contato/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/contato/");
              }}
              className="text-[#0284c7] hover:underline"
            >
              Solicitar orçamento detalhado →
            </a>
            <a
              href="/sobre/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/sobre/");
              }}
              className="text-[#0a2540] hover:text-[#0284c7] hover:underline"
            >
              Conheça nossa trajetória de mais de 35 anos →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
