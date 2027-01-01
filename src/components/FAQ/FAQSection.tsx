import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { MAIN_FAQS, FAQItem } from "../../data/faq";

interface FAQSectionProps {
  customFaqs?: FAQItem[];
  title?: string;
  subtitle?: string;
  onNavigate?: (path: string) => void;
  excludeHref?: string;
}

const FAQ_CONTEXT_LINKS: { term: string; href: string }[] = [
  { term: "Calculadora de Obra", href: "/calculadora-de-construcao-e-reforma/" },
  { term: "visita técnica", href: "/contato/" },
  { term: "contrato formal", href: "/sobre/" },
  { term: "sapatas isoladas, radiers ou brocas", href: "/servicos/alvenaria-estrutural-muros-e-reboco/" },
  { term: "Armação dos Búzios", href: "/armacao-dos-buzios/" },
  { term: "Arraial do Cabo", href: "/arraial-do-cabo/" },
  { term: "Iguaba Grande", href: "/iguaba-grande/" },
  { term: "Cabo Frio", href: "/cabo-frio/" },
  { term: "Araruama", href: "/araruama/" },
  { term: "Saquarema", href: "/saquarema/" },
  { term: "impermeabilização", href: "/servicos/impermeabilizacao-de-lajes-e-fundacoes/" },
  { term: "troca de madeiramento com tratamento anticupim", href: "/servicos/reformas-de-telhados-e-coberturas/" },
  { term: "telhadistas", href: "/servicos/reformas-de-telhados-e-coberturas/" },
  { term: "encanador predial", href: "/servicos/instalacoes-hidraulicas-e-esgoto/" },
  { term: "instalação elétrica", href: "/servicos/instalacoes-eletricas-e-iluminacao/" },
  { term: "hidráulica", href: "/servicos/instalacoes-hidraulicas-e-esgoto/" },
  { term: "eletricista residencial/comercial", href: "/servicos/instalacoes-eletricas-e-iluminacao/" },
  { term: "porcelanato", href: "/servicos/assentamento-de-pisos-e-porcelanatos/" },
  { term: "tintas emborrachadas hidrorrepelentes", href: "/servicos/pintura-profissional-e-efeitos-decorativos/" },
  { term: "tintas acrílicas emborrachadas", href: "/servicos/pintura-profissional-e-efeitos-decorativos/" },
  { term: "equipe de pintura", href: "/servicos/pintura-profissional-e-efeitos-decorativos/" },
];

function renderAnswerWithContextLinks(
  faq: FAQItem,
  onNavigate?: (path: string) => void,
  excludeHref?: string
): React.ReactNode {
  let nodes: React.ReactNode[] = [faq.answer];
  const matchedHrefs = new Set<string>();

  for (const link of FAQ_CONTEXT_LINKS) {
    if (excludeHref && link.href === excludeHref) continue;
    if (matchedHrefs.has(link.href)) continue;
    let didReplace = false;
    nodes = nodes.flatMap((node, idx) => {
      if (didReplace || typeof node !== "string") return [node];
      const pos = node.indexOf(link.term);
      if (pos === -1) return [node];
      didReplace = true;
      matchedHrefs.add(link.href);
      const before = node.slice(0, pos);
      const after = node.slice(pos + link.term.length);
      const result: React.ReactNode[] = [];
      if (before) result.push(before);
      result.push(
        <a
          key={`${link.href}-${idx}`}
          href={link.href}
          onClick={(e) => {
            if (onNavigate) {
              e.preventDefault();
              onNavigate(link.href);
            }
          }}
          className="text-[#0284c7] font-semibold hover:underline"
        >
          {link.term}
        </a>
      );
      if (after) result.push(after);
      return result;
    });
  }

  return nodes;
}

export const FAQSection: React.FC<FAQSectionProps> = ({
  customFaqs = MAIN_FAQS,
  title = "Perguntas Frequentes sobre Construção e Reformas",
  subtitle = "Tire suas dúvidas sobre obras do zero, reformas, cronogramas, materiais e garantia de construtor legalizado em São Pedro da Aldeia e região.",
  onNavigate,
  excludeHref,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq-section" className="py-12 sm:py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0a2540] tracking-tight mb-2">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {customFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border border-slate-200 rounded-2xl overflow-hidden transition-all duration-200 hover:border-sky-300"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-[#0a2540]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#0284c7]" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-slate-600 leading-relaxed bg-white border-t border-slate-100">
                    <p>{renderAnswerWithContextLinks(faq, onNavigate, excludeHref)}</p>
                    {faq.category && (
                      <span className="inline-block mt-3 text-[10px] uppercase tracking-wider font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded">
                        Categoria: {faq.category}
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
