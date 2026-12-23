import React, { useState, useEffect } from "react";
import { Header } from "./components/Header/Header";
import { Footer } from "./components/Footer/Footer";
import { FloatingWhatsApp } from "./components/WhatsAppButton/FloatingWhatsApp";
import { Home } from "./pages/Home";
import { CityPage } from "./pages/CityPage";
import { CitiesIndex } from "./pages/CitiesIndex";
import { ServicesPage } from "./pages/ServicesPage";
import { ServiceDetailPage } from "./pages/ServiceDetailPage";
import { CalculatorPage } from "./pages/CalculatorPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";
import { TermsOfUsePage } from "./pages/TermsOfUsePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { CITIES_DATA } from "./data/cities";
import { SERVICES_DATA } from "./data/services";
import { capturarUtmsDaSessao } from "./utils/leads";
import { 
  updateDocumentMeta,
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
  getNotFoundMetadata
} from "./seo/seoUtils";

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps = {}) {
  // Normalize current path from window.location or initialPath
  const getCleanPath = () => {
    if (initialPath) return initialPath;
    if (typeof window === "undefined") return "/";
    let p = window.location.pathname;
    return p || "/";
  };

  const [currentPath, setCurrentPath] = useState<string>(getCleanPath());

  useEffect(() => {
    capturarUtmsDaSessao();
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname || "/");
    };

    window.addEventListener("popstate", handleLocationChange);
    return () => window.removeEventListener("popstate", handleLocationChange);
  }, []);

  // Normaliza o caminho para comparação de rotas (remove barras extras e trailing slashes para matching)
  const normalizedRoute = (() => {
    const p = currentPath.split("?")[0].split("#")[0];
    const stripped = p.replace(/^\/+|\/+$/g, "");
    return stripped ? `/${stripped}` : "/";
  })();

  // Global SEO effect: atualiza dinamicamente as tags canônicas, title e meta description a cada mudança de rota
  useEffect(() => {
    const path = normalizedRoute;

    // 1. Home
    if (path === "/" || path === "") {
      updateDocumentMeta(getHomeMetadata());
      return;
    }

    // 2. Calculadora
    if (path === "/calculadora-de-construcao-e-reforma" || path === "/calculadora-de-poco-artesiano") {
      updateDocumentMeta(getCalculatorMetadata());
      return;
    }

    // 3. Índice de Cidades
    if (path === "/cidades") {
      updateDocumentMeta(getCitiesIndexMetadata());
      return;
    }

    // 4. Página específica de Cidade
    let cleanCitySlug = path.startsWith("/") ? path.slice(1) : path;
    if (cleanCitySlug.startsWith("cidades/")) {
      cleanCitySlug = cleanCitySlug.replace("cidades/", "");
    }
    const matchedCity = CITIES_DATA.find((c) => c.slug === cleanCitySlug);
    if (matchedCity) {
      updateDocumentMeta(getCityMetadata(matchedCity));
      return;
    }

    // 5. Índice de Serviços
    if (path === "/servicos") {
      updateDocumentMeta(getServicesIndexMetadata());
      return;
    }

    // 6. Página específica de Serviço
    if (path.startsWith("/servicos/")) {
      let serviceSlug = path.replace("/servicos/", "").replace(/\/$/, "");
      if (serviceSlug === "instalacoes-hidraulicas-e-redes-de-esgoto") {
        serviceSlug = "instalacoes-hidraulicas-e-esgoto";
      }
      const matchedService = SERVICES_DATA.find((s) => s.slug === serviceSlug);
      if (matchedService) {
        updateDocumentMeta(getServiceMetadata(matchedService));
        return;
      }
    }

    // 7. Sobre Nós
    if (path === "/sobre") {
      updateDocumentMeta(getAboutMetadata());
      return;
    }

    // 8. Contato
    if (path === "/contato") {
      updateDocumentMeta(getContactMetadata());
      return;
    }

    // 9. Páginas Legais
    if (path === "/politica-de-privacidade") {
      updateDocumentMeta(getPrivacyPolicyMetadata());
      return;
    }
    if (path === "/termos-de-uso") {
      updateDocumentMeta(getTermsOfUseMetadata());
      return;
    }

    // 10. 404 Not Found (com noindex: true)
    updateDocumentMeta(getNotFoundMetadata());
  }, [normalizedRoute]);

  const navigateTo = (path: string) => {
    // Formata o caminho canônico com barra final se não for raiz, em conformidade com o sitemap.xml
    const cleanSegment = path.split("?")[0].split("#")[0].replace(/^\/+|\/+$/g, "");
    const canonicalPath = cleanSegment ? `/${cleanSegment}/` : "/";

    if (typeof window !== "undefined" && window.location.pathname !== canonicalPath) {
      window.history.pushState({}, "", canonicalPath);
    }
    setCurrentPath(canonicalPath);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  };

  // Route matching logic
  const renderCurrentRoute = () => {
    const path = normalizedRoute;

    // 1. Home
    if (path === "/" || path === "") {
      return <Home onNavigate={navigateTo} />;
    }

    // 2. Calculator
    if (path === "/calculadora-de-construcao-e-reforma" || path === "/calculadora-de-poco-artesiano") {
      return <CalculatorPage onNavigate={navigateTo} />;
    }

    // 3. Cities Directory
    if (path === "/cidades") {
      return <CitiesIndex onNavigate={navigateTo} />;
    }

    // 4. City specific page (/sao-pedro-da-aldeia, /cidades/sao-pedro-da-aldeia, etc.)
    let cleanCitySlug = path.startsWith("/") ? path.slice(1) : path;
    if (cleanCitySlug.startsWith("cidades/")) {
      cleanCitySlug = cleanCitySlug.replace("cidades/", "");
    }
    const matchedCity = CITIES_DATA.find((c) => c.slug === cleanCitySlug);
    if (matchedCity) {
      return <CityPage city={matchedCity} onNavigate={navigateTo} />;
    }

    // 5. Services Directory
    if (path === "/servicos") {
      return <ServicesPage onNavigate={navigateTo} />;
    }

    // 6. Service detail page (/servicos/construcao-nova-do-zero, etc.)
    if (path.startsWith("/servicos/")) {
      let serviceSlug = path.replace("/servicos/", "").replace(/\/$/, "");
      if (serviceSlug === "instalacoes-hidraulicas-e-redes-de-esgoto") {
        serviceSlug = "instalacoes-hidraulicas-e-esgoto";
      }
      const matchedService = SERVICES_DATA.find((s) => s.slug === serviceSlug);
      if (matchedService) {
        return <ServiceDetailPage service={matchedService} onNavigate={navigateTo} />;
      }
    }

    // 7. About
    if (path === "/sobre") {
      return <AboutPage onNavigate={navigateTo} />;
    }

    // 8. Contact
    if (path === "/contato") {
      return <ContactPage onNavigate={navigateTo} />;
    }

    // 9. Legal pages
    if (path === "/politica-de-privacidade") {
      return <PrivacyPolicyPage onNavigate={navigateTo} />;
    }
    if (path === "/termos-de-uso") {
      return <TermsOfUsePage onNavigate={navigateTo} />;
    }

    // 10. 404 Not Found
    return <NotFoundPage onNavigate={navigateTo} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      {/* Global Header */}
      <Header currentPath={currentPath} onNavigate={navigateTo} />

      {/* Main Page Content */}
      <div className="flex-1 w-full">
        {renderCurrentRoute()}
      </div>

      {/* Global Footer */}
      <Footer onNavigate={navigateTo} />

      {/* Floating WhatsApp CTA */}
      <FloatingWhatsApp />
    </div>
  );
}
