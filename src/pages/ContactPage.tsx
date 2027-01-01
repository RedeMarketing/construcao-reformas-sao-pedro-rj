import React from "react";
import { Phone, Clock, MapPin } from "lucide-react";
import { Breadcrumbs } from "../components/Breadcrumbs/Breadcrumbs";
import { ExperienceAndForm } from "../components/LeadForm/ExperienceAndForm";
import { SEO } from "../components/SEO";
import { generateLocalBusinessSchema, generateWebPageSchema, generateBreadcrumbSchema } from "../seo/schema";
import { BUSINESS_DATA } from "../data/business";
import { buildWhatsAppUrl, buildGeneralWhatsAppMessage, openWhatsAppUrl } from "../utils/whatsapp";

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const breadcrumbs = [
    { label: "Contato" }
  ];

  const businessSchema = generateLocalBusinessSchema();
  const pageSchema = generateWebPageSchema(
    "Contato e Orçamento | Construção em São Pedro da Aldeia RJ",
    "Entre em contato conosco para solicitar visita técnica, consultoria de obra e orçamento de construção e reforma em São Pedro da Aldeia, Cabo Frio, Búzios e região.",
    "/contato"
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Início", url: "/" },
    { name: "Contato", url: "/contato" },
  ]);

  return (
    <div className="w-full bg-white">
      {/* SEO Dinâmico e Canonical Oficial da Página de Contato */}
      <SEO
        title="Contato e Orçamento | Construção em São Pedro da Aldeia RJ"
        description="Entre em contato conosco para solicitar visita técnica, consultoria de obra e orçamento de construção e reforma em São Pedro da Aldeia, Cabo Frio, Búzios e região."
        path="/contato"
        jsonLd={[businessSchema, pageSchema, breadcrumbSchema]}
      />

      <div className="bg-slate-50 border-b border-slate-100">
        <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0a2540] tracking-tight mb-4">
            Fale com Nosso Construtor
          </h1>
          <p className="text-base sm:text-lg text-slate-600">
            Estamos prontos para atender seu projeto residencial ou comercial em{" "}
            <a
              href="/sao-pedro-da-aldeia/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/sao-pedro-da-aldeia/");
              }}
              className="text-[#0284c7] font-semibold hover:underline cursor-pointer"
            >
              São Pedro da Aldeia
            </a>{" "}
            e em toda a Região dos Lagos. Conheça também{" "}
            <a
              href="/sobre/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/sobre/");
              }}
              className="text-[#0284c7] font-semibold hover:underline cursor-pointer"
            >
              nossa trajetória de mais de 35 anos
            </a>
            .
          </p>
          <p className="text-xs sm:text-sm text-slate-500 mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <a href="/servicos/" onClick={(e) => { e.preventDefault(); onNavigate("/servicos/"); }} className="text-[#0284c7] font-semibold hover:underline">
              Ver serviços de construção e reformas
            </a>
            <span aria-hidden="true">•</span>
            <a href="/cidades/" onClick={(e) => { e.preventDefault(); onNavigate("/cidades/"); }} className="text-[#0284c7] font-semibold hover:underline">
              Ver cidades atendidas na Região dos Lagos
            </a>
            <span aria-hidden="true">•</span>
            <a href="/calculadora-de-construcao-e-reforma/" onClick={(e) => { e.preventDefault(); onNavigate("/calculadora-de-construcao-e-reforma/"); }} className="text-[#0284c7] font-semibold hover:underline">
              Calcular estimativa da obra
            </a>
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 text-center flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#16a34a] flex items-center justify-center mx-auto mb-3">
                <Phone className="w-6 h-6" />
              </div>
              <h2 className="text-sm font-bold text-[#0a2540] mb-1">WhatsApp & Telefone</h2>
              <p className="text-sm text-slate-700 font-semibold mb-3">{BUSINESS_DATA.whatsappFormatted}</p>
            </div>
            <button
              onClick={() => {
                const url = buildWhatsAppUrl(buildGeneralWhatsAppMessage("Página de Contato"));
                openWhatsAppUrl(url);
              }}
              className="text-xs font-bold text-[#16a34a] hover:underline cursor-pointer"
            >
              Iniciar conversa agora →
            </button>
          </div>

          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 text-center">
            <div className="w-12 h-12 rounded-2xl bg-sky-100 text-[#0284c7] flex items-center justify-center mx-auto mb-3">
              <Clock className="w-6 h-6" />
            </div>
            <h2 className="text-sm font-bold text-[#0a2540] mb-1">Horário de Atendimento</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              {BUSINESS_DATA.openingHours}
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 text-center">
            <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto mb-3">
              <MapPin className="w-6 h-6" />
            </div>
            <h2 className="text-sm font-bold text-[#0a2540] mb-1">Sede de Atendimento</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              São Pedro da Aldeia, Cabo Frio, Armação dos Búzios, Arraial do Cabo, Iguaba Grande, Araruama e Saquarema - RJ
            </p>
          </div>

        </div>

        {/* Contextual prose links before the form */}
        <div className="max-w-4xl mx-auto mb-8 text-center space-y-2 text-sm text-slate-600 leading-relaxed">
          <p>
            Atendemos também{" "}
            <a href="/armacao-dos-buzios/" onClick={(e) => { e.preventDefault(); onNavigate("/armacao-dos-buzios/"); }} className="text-[#0284c7] font-semibold hover:underline">
              projetos de alto padrão na península buziana
            </a>
            ,{" "}
            <a href="/arraial-do-cabo/" onClick={(e) => { e.preventDefault(); onNavigate("/arraial-do-cabo/"); }} className="text-[#0284c7] font-semibold hover:underline">
              ampliações e reforços estruturais em Arraial do Cabo
            </a>{" "}
            e{" "}
            <a href="/iguaba-grande/" onClick={(e) => { e.preventDefault(); onNavigate("/iguaba-grande/"); }} className="text-[#0284c7] font-semibold hover:underline">
              reformas completas em Iguaba Grande
            </a>
            .
          </p>
          <p>
            Antes de pedir orçamento, veja como trabalhamos com{" "}
            <a href="/servicos/gesso-e-drywall/" onClick={(e) => { e.preventDefault(); onNavigate("/servicos/gesso-e-drywall/"); }} className="text-[#0284c7] font-semibold hover:underline">
              forros de gesso e drywall
            </a>
            ,{" "}
            <a href="/servicos/instalacoes-eletricas-e-iluminacao/" onClick={(e) => { e.preventDefault(); onNavigate("/servicos/instalacoes-eletricas-e-iluminacao/"); }} className="text-[#0284c7] font-semibold hover:underline">
              instalações elétricas normatizadas
            </a>{" "}
            e{" "}
            <a href="/servicos/instalacoes-hidraulicas-e-esgoto/" onClick={(e) => { e.preventDefault(); onNavigate("/servicos/instalacoes-hidraulicas-e-esgoto/"); }} className="text-[#0284c7] font-semibold hover:underline">
              redes hidráulicas e de esgoto
            </a>
            .
          </p>
        </div>

        {/* Lead Form */}
        <ExperienceAndForm onNavigate={onNavigate} />

      </div>
    </div>
  );
};
