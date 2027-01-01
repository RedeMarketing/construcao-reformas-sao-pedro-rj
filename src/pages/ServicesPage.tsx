import React from "react";
import { 
  Hammer, 
  Home, 
  Shield, 
  Layers, 
  Palmtree, 
  Zap, 
  Paintbrush, 
  Building2, 
  ArrowRight, 
  CheckCircle 
} from "lucide-react";
import { SERVICES_DATA } from "../data/services";
import { SERVICE_LISTING_ANCHORS } from "../data/serviceLinks";
import { Breadcrumbs } from "../components/Breadcrumbs/Breadcrumbs";
import { SEO } from "../components/SEO";
import { generateLocalBusinessSchema, generateCollectionPageSchema, generateBreadcrumbSchema } from "../seo/schema";

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const breadcrumbs = [
    { label: "Serviços" }
  ];

  const businessSchema = generateLocalBusinessSchema();
  const collectionSchema = generateCollectionPageSchema(
    "Serviços de Construção Civil e Reformas em São Pedro da Aldeia RJ",
    "Soluções completas para construção residencial Região dos Lagos e reforma de casas com construtor legalizado.",
    "/servicos",
    SERVICES_DATA.map((s) => ({
      name: s.name,
      url: `/servicos/${s.slug}/`,
      description: s.shortDescription,
    }))
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Início", url: "/" },
    { name: "Serviços", url: "/servicos" },
  ]);

  const getIcon = (name: string) => {
    switch (name) {
      case "Hammer": return Hammer;
      case "Home": return Home;
      case "Shield": return Shield;
      case "Layers": return Layers;
      case "Palmtree": return Palmtree;
      case "Zap": return Zap;
      case "Paintbrush": return Paintbrush;
      default: return Building2;
    }
  };

  return (
    <div className="w-full bg-[#F2F4F5] min-h-screen">
      {/* SEO Dinâmico e Canonical Oficial do Índice de Serviços */}
      <SEO
        title="Serviços de Construção e Reforma | São Pedro da Aldeia RJ"
        description="Conheça nossas soluções completas: construção nova do zero, reformas residenciais e comerciais, telhados, pisos, áreas gourmet e instalações com construtor legalizado."
        path="/servicos"
        jsonLd={[businessSchema, collectionSchema, breadcrumbSchema]}
      />

      <div className="bg-white/80 backdrop-blur-sm border-b border-slate-200/80">
        <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0a2540] tracking-tight mb-4">
            Nossos Serviços de Construção e Reformas
          </h1>
          <h2 className="text-lg sm:text-xl font-bold text-[#0284c7] mb-3">
            Soluções Completas para Construção Residencial Região dos Lagos e Reforma de Casa
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Mais de 35 anos de tradição executando obras do zero, reforma de casa, manutenção predial e acabamentos finos. Mão de obra qualificada em alvenaria, telhado, impermeabilização, gesso, drywall, piscina, muro, pintura, elétrica e hidráulica em{" "}
            <a
              href="/sao-pedro-da-aldeia/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/sao-pedro-da-aldeia/");
              }}
              className="text-[#0284c7] font-semibold hover:underline"
            >
              São Pedro da Aldeia
            </a>{" "}
            e toda a{" "}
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
            .
          </p>
          <p className="text-sm sm:text-base text-slate-600 mt-3">
            Além da sede, executamos{" "}
            <a
              href="/armacao-dos-buzios/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/armacao-dos-buzios/");
              }}
              className="text-[#0284c7] font-semibold hover:underline"
            >
              reformas em condomínios de Búzios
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
              obras residenciais em Arraial do Cabo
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
              construção de casas em Iguaba Grande
            </a>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service) => {
            const Icon = getIcon(service.iconName);
            const serviceHref = `/servicos/${service.slug}/`;
            return (
              <div
                key={service.slug}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 hover:border-sky-300 hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <a
                    href={serviceHref}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(serviceHref);
                    }}
                    className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] rounded-xl"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-sky-50 group-hover:bg-[#0284c7] text-[#0284c7] group-hover:text-white flex items-center justify-center mb-5 transition-colors">
                      <Icon className="w-6 h-6 stroke-[1.75]" />
                    </div>

                    <h2 className="text-xl sm:text-2xl font-black text-[#0a2540] group-hover:text-[#0284c7] transition-colors mb-3 leading-snug">
                      {service.name}
                    </h2>
                  </a>

                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {service.shortDescription}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <a
                    href={serviceHref}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(serviceHref);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0284c7] hover:underline cursor-pointer"
                  >
                    <span>{SERVICE_LISTING_ANCHORS[service.slug] || `Ver ${service.name.toLowerCase()}`}</span>
                    <ArrowRight className="w-4 h-4 flex-shrink-0" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 text-center">
          <h2 className="text-xl sm:text-2xl font-black text-[#0a2540] mb-2">
            Planeje sua obra com nossa equipe
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mb-6 max-w-2xl mx-auto">
            Faça uma simulação preliminar de prazo e equipe ou solicite uma visita técnica sem compromisso com nossa{" "}
            <a
              href="/sobre/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/sobre/");
              }}
              className="text-[#0284c7] font-semibold hover:underline"
            >
              empresa legalizada
            </a>
            .
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <a
              href="/contato/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/contato/");
              }}
              className="inline-flex items-center justify-center gap-2 bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow transition-colors min-h-[48px]"
            >
              <span>Solicitar orçamento com nossa equipe</span>
              <ArrowRight className="w-4 h-4 flex-shrink-0" />
            </a>
            <a
              href="/calculadora-de-construcao-e-reforma/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/calculadora-de-construcao-e-reforma/");
              }}
              className="inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-[#0a2540] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors min-h-[48px]"
            >
              <span>Calcular estimativa da obra</span>
              <ArrowRight className="w-4 h-4 flex-shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
