import React, { useState, useEffect } from "react";
import { Phone, Menu, X, ChevronDown, ChevronRight, Calculator, MapPin, Building2, Shield, Wrench } from "lucide-react";
import { CITIES_DATA } from "../../data/cities";
import { SERVICES_DATA } from "../../data/services";
import { BUSINESS_DATA } from "../../data/business";
import { buildWhatsAppUrl, buildGeneralWhatsAppMessage, openWhatsAppUrl } from "../../utils/whatsapp";
import { trackEvent } from "../../utils/analytics";

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCitiesDropdownOpen, setIsCitiesDropdownOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isCalculatorDropdownOpen, setIsCalculatorDropdownOpen] = useState(false);

  const normalizedPath = (() => {
    const clean = currentPath.split("?")[0].split("#")[0].replace(/^\/+|\/+$/g, "");
    return clean ? `/${clean}` : "/";
  })();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        setIsCitiesDropdownOpen(false);
        setIsServicesDropdownOpen(false);
        setIsCalculatorDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleNavClick = (path: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setIsMobileMenuOpen(false);
    setIsCitiesDropdownOpen(false);
    setIsServicesDropdownOpen(false);
    setIsCalculatorDropdownOpen(false);

    if (path.startsWith("/#")) {
      const sectionId = path.replace("/#", "");
      if (normalizedPath !== "/") {
        onNavigate("/");
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
        }, 200);
      } else {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
        }, 50);
      }
      return;
    }

    onNavigate(path);
  };

  const handleWhatsAppClick = () => {
    trackEvent("whatsapp_clicked", { source: "header_cta" });
    const url = buildWhatsAppUrl(buildGeneralWhatsAppMessage("Header"));
    openWhatsAppUrl(url);
  };

  return (
    <header
      id="main-header"
      className={`sticky top-0 z-50 w-full transition-all duration-200 bg-white ${
        isScrolled ? "shadow-md py-2.5" : "py-3.5 border-b border-slate-100"
      }`}
    >
      <div className="max-w-7xl mx-auto pl-3 sm:pl-6 lg:pl-8 pr-3 sm:pr-6 lg:pr-4 xl:pr-0">
        <div className="flex items-center justify-between gap-2">
          
          {/* Logo */}
          <a
            href="/"
            onClick={(e) => handleNavClick("/", e)}
            id="header-logo-link"
            className="flex items-center gap-2.5 sm:gap-3 group text-left cursor-pointer focus:outline-none min-w-0"
            aria-label="CONSTRUÇÃO E REFORMAS em São Pedro da Aldeia RJ"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 xl:w-14 xl:h-14 flex-shrink-0 flex items-center justify-center rounded-xl overflow-hidden bg-[#222426] shadow-md group-hover:scale-105 transition-transform">
              <img
                src="/images/CONSTRUÇÃO E REFORMAS DE CASAS EM SAO PEDRO DA ALDEIA RJ-favicon.png"
                alt="Construção e Reformas em São Pedro da Aldeia RJ"
                width={56}
                height={56}
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col leading-tight min-w-0">
              <span className="text-[13px] min-[400px]:text-[15px] sm:text-[16px] xl:text-[17px] font-black tracking-tight text-[#0a2540] uppercase truncate">
                CONSTRUÇÃO E REFORMAS
              </span>
              <span className="text-[9px] min-[400px]:text-[10px] sm:text-[11px] font-extrabold tracking-wider text-[#0284c7] uppercase truncate">
                EM SÃO PEDRO DA ALDEIA RJ
              </span>
            </div>
          </a>

          {/* Desktop Navigation & Action */}
          <div className="hidden lg:flex items-center flex-shrink-0">
            <nav className="flex items-center gap-3 xl:gap-6 text-[13px] xl:text-[15px] font-semibold text-slate-700 whitespace-nowrap">
            <a
              href="/"
              onClick={(e) => handleNavClick("/", e)}
              id="nav-link-inicio"
              className={`relative py-1 cursor-pointer transition-colors hover:text-[#0284c7] focus:outline-none ${
                normalizedPath === "/" ? "text-[#0284c7]" : "text-slate-700"
              }`}
            >
              Início
              {normalizedPath === "/" && (
                <span className="absolute -bottom-3 left-0 w-full h-[3px] bg-[#0284c7] rounded-full" />
              )}
            </a>

            {/* Serviços Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsServicesDropdownOpen(true)}
              onMouseLeave={() => setIsServicesDropdownOpen(false)}
            >
              <a
                href="/servicos/"
                onClick={(e) => handleNavClick("/servicos/", e)}
                id="nav-link-servicos"
                aria-haspopup="true"
                aria-expanded={isServicesDropdownOpen}
                className={`flex items-center gap-1 py-1 cursor-pointer transition-colors hover:text-[#0284c7] focus:outline-none ${
                  normalizedPath.startsWith("/servicos") ? "text-[#0284c7]" : "text-slate-700"
                }`}
              >
                <span>Serviços</span>
                <ChevronDown className="w-4 h-4 opacity-70" />
              </a>

              {isServicesDropdownOpen && (
                <div className="absolute top-full left-0 w-80 max-h-[75vh] overflow-y-auto bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 divide-y divide-slate-50">
                  <a
                    href="/servicos/"
                    onClick={(e) => handleNavClick("/servicos/", e)}
                    className="w-full text-left px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0284c7] hover:bg-sky-50 transition-colors block"
                  >
                    Todos os Serviços de Construção →
                  </a>
                  <div className="py-1">
                    {SERVICES_DATA.map((srv) => (
                      <a
                        key={srv.slug}
                        href={`/servicos/${srv.slug}/`}
                        onClick={(e) => handleNavClick(`/servicos/${srv.slug}/`, e)}
                        className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-sky-50 hover:text-[#0284c7] transition-colors block leading-snug"
                      >
                        {srv.name}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Cidades Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsCitiesDropdownOpen(true)}
              onMouseLeave={() => setIsCitiesDropdownOpen(false)}
            >
              <a
                href="/cidades/"
                onClick={(e) => handleNavClick("/cidades/", e)}
                id="nav-link-cidades"
                aria-haspopup="true"
                aria-expanded={isCitiesDropdownOpen}
                className={`flex items-center gap-1 py-1 cursor-pointer transition-colors hover:text-[#0284c7] focus:outline-none ${
                  normalizedPath === "/cidades" || CITIES_DATA.some(c => normalizedPath === `/${c.slug}`)
                    ? "text-[#0284c7]"
                    : "text-slate-700"
                }`}
              >
                <span>Cidades</span>
                <ChevronDown className="w-4 h-4 opacity-70" />
              </a>

              {isCitiesDropdownOpen && (
                <div className="absolute top-full left-0 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 py-2.5 z-50">
                  <a
                    href="/cidades/"
                    onClick={(e) => handleNavClick("/cidades/", e)}
                    className="w-full text-left px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0284c7] border-b border-slate-100 hover:bg-sky-50 transition-colors block"
                  >
                    Todas as Cidades Atendidas →
                  </a>
                  {CITIES_DATA.map((city) => (
                    <a
                      key={city.slug}
                      href={`/${city.slug}/`}
                      onClick={(e) => handleNavClick(`/${city.slug}/`, e)}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-sky-50 hover:text-[#0284c7] transition-colors flex items-center justify-between"
                    >
                      <span>{city.name}</span>
                      {city.isPrimary && (
                        <span className="text-[10px] uppercase font-bold bg-sky-100 text-[#0284c7] px-1.5 py-0.5 rounded">
                          Base
                        </span>
                      )}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Calculadora de Obra Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsCalculatorDropdownOpen(true)}
              onMouseLeave={() => setIsCalculatorDropdownOpen(false)}
            >
              <a
                href="/calculadora-de-construcao-e-reforma/"
                onClick={(e) => handleNavClick("/calculadora-de-construcao-e-reforma/", e)}
                id="nav-link-calculadora"
                aria-haspopup="true"
                aria-expanded={isCalculatorDropdownOpen}
                className={`flex items-center gap-1.5 py-1 cursor-pointer transition-colors hover:text-[#0284c7] focus:outline-none ${
                  normalizedPath === "/calculadora-de-construcao-e-reforma" ? "text-[#0284c7]" : "text-slate-700"
                }`}
              >
                <Calculator className="w-4 h-4 text-[#0284c7]" />
                <span>Calculadora de Obra</span>
                <ChevronDown className="w-4 h-4 opacity-70" />
              </a>

              {isCalculatorDropdownOpen && (
                <div className="absolute top-full left-0 w-52 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50">
                  <a
                    href="/#vantagens"
                    onClick={(e) => handleNavClick("/#vantagens", e)}
                    id="nav-link-vantagens"
                    className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-sky-50 hover:text-[#0284c7] transition-colors block cursor-pointer focus:outline-none"
                  >
                    Vantagens
                  </a>
                </div>
              )}
            </div>

            <a
              href="/sobre/"
              onClick={(e) => handleNavClick("/sobre/", e)}
              id="nav-link-sobre"
              className={`py-1 cursor-pointer transition-colors hover:text-[#0284c7] focus:outline-none ${
                normalizedPath === "/sobre" ? "text-[#0284c7]" : "text-slate-700"
              }`}
            >
              Sobre Nós
            </a>

            <a
              href="/contato/"
              onClick={(e) => handleNavClick("/contato/", e)}
              id="nav-link-contato"
              className={`py-1 cursor-pointer transition-colors hover:text-[#0284c7] focus:outline-none ${
                normalizedPath === "/contato" ? "text-[#0284c7]" : "text-slate-700"
              }`}
            >
              Contato
            </a>
          </nav>

          {/* Right WhatsApp Button */}
          <button
            onClick={handleWhatsAppClick}
            id="header-whatsapp-btn"
            className="ml-3 xl:ml-8 flex items-center justify-center gap-2 bg-[#16a34a] hover:bg-[#15803d] text-white px-3.5 xl:px-4 h-[44px] xl:h-[48px] rounded-none font-bold text-xs xl:text-sm tracking-tight whitespace-nowrap transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 cursor-pointer flex-shrink-0"
          >
            <Phone className="w-4 h-4 flex-shrink-0" />
            <span>Solicitar Orçamento</span>
          </button>
        </div>

          {/* Mobile Toggle Button */}
          <div className="flex items-center lg:hidden flex-shrink-0">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              id="mobile-menu-toggle-btn"
              className="p-2.5 text-slate-700 hover:bg-slate-100 active:bg-slate-200 rounded-xl focus:outline-none min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
              aria-label={isMobileMenuOpen ? "Fechar Menu" : "Abrir Menu Principal"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div id="mobile-menu-drawer" className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2 shadow-xl max-h-[calc(100dvh-70px)] overflow-y-auto overscroll-contain">
          <a
            href="/"
            onClick={(e) => handleNavClick("/", e)}
            className={`w-full text-left px-3.5 py-3 rounded-xl text-base font-semibold min-h-[48px] flex items-center cursor-pointer ${
              normalizedPath === "/" ? "bg-sky-50 text-[#0284c7]" : "text-slate-700 hover:bg-slate-50"
            }`}
          >
            Início
          </a>

          <a
            href="/servicos/"
            onClick={(e) => handleNavClick("/servicos/", e)}
            className="w-full text-left px-3.5 py-3 rounded-xl text-base font-semibold text-slate-700 hover:bg-slate-50 min-h-[48px] flex items-center cursor-pointer"
          >
            Serviços
          </a>

          <a
            href="/cidades/"
            onClick={(e) => handleNavClick("/cidades/", e)}
            className="w-full text-left px-3.5 py-3 rounded-xl text-base font-semibold text-slate-700 hover:bg-slate-50 min-h-[48px] flex items-center cursor-pointer"
          >
            Cidades Atendidas
          </a>

          <a
            href="/calculadora-de-construcao-e-reforma/"
            onClick={(e) => handleNavClick("/calculadora-de-construcao-e-reforma/", e)}
            className="w-full text-left px-3.5 py-3 rounded-xl text-base font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2 min-h-[48px] cursor-pointer"
          >
            <Calculator className="w-5 h-5 text-[#0284c7] flex-shrink-0" />
            <span>Calculadora de Obra e Reforma</span>
          </a>

          <a
            href="/#vantagens"
            onClick={(e) => handleNavClick("/#vantagens", e)}
            className="w-full text-left px-3.5 py-3 rounded-xl text-base font-semibold text-slate-700 hover:bg-slate-50 min-h-[48px] flex items-center cursor-pointer"
          >
            Vantagens
          </a>

          <a
            href="/sobre/"
            onClick={(e) => handleNavClick("/sobre/", e)}
            className="w-full text-left px-3.5 py-3 rounded-xl text-base font-semibold text-slate-700 hover:bg-slate-50 min-h-[48px] flex items-center cursor-pointer"
          >
            Sobre Nós
          </a>

          <a
            href="/contato/"
            onClick={(e) => handleNavClick("/contato/", e)}
            className="w-full text-left px-3.5 py-3 rounded-xl text-base font-semibold text-slate-700 hover:bg-slate-50 min-h-[48px] flex items-center cursor-pointer"
          >
            Contato
          </a>

          {/* Quick services links in mobile menu */}
          <div className="pt-2 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider px-3 block mb-1">
              Páginas de Serviços:
            </span>
            <div className="grid grid-cols-1 gap-1 px-1 max-h-48 overflow-y-auto">
              {SERVICES_DATA.map((srv) => (
                <a
                  key={srv.slug}
                  href={`/servicos/${srv.slug}/`}
                  onClick={(e) => handleNavClick(`/servicos/${srv.slug}/`, e)}
                  className="text-left px-3 py-2.5 text-xs text-slate-700 hover:text-[#0284c7] rounded-lg hover:bg-slate-50 flex items-center justify-between min-h-[40px] cursor-pointer"
                >
                  <span className="truncate">{srv.name}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick city links in mobile menu */}
          <div className="pt-2 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider px-3 block mb-1">
              Atendimento Regional:
            </span>
            <div className="grid grid-cols-2 gap-1.5 px-1">
              {CITIES_DATA.map((city) => (
                <a
                  key={city.slug}
                  href={`/${city.slug}/`}
                  onClick={(e) => handleNavClick(`/${city.slug}/`, e)}
                  className="text-left px-3 py-2 text-xs text-slate-600 hover:text-[#0284c7] rounded-lg hover:bg-slate-50 min-h-[40px] flex items-center cursor-pointer"
                >
                  {city.name}
                </a>
              ))}
            </div>
          </div>

          <div className="pt-3">
            <button
              onClick={handleWhatsAppClick}
              className="w-full flex items-center justify-center gap-2 bg-[#16a34a] hover:bg-[#15803d] active:scale-95 text-white py-3.5 rounded-xl font-bold text-sm shadow-md min-h-[48px] cursor-pointer transition-all"
            >
              <Phone className="w-5 h-5 flex-shrink-0" />
              <span>Fale Conosco pelo WhatsApp</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
