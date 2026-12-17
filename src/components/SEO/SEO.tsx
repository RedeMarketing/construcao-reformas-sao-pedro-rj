import React, { useEffect } from "react";
import { buildCanonicalUrl, updateDocumentMeta, PageMetadata } from "../../seo/metadata";
import { toJsonLdGraph } from "../../seo/schema";
import { APP_CONFIG } from "../../constants/config";

export interface SEOProps {
  /** Título da página (exibido na aba do navegador e no Google SERP) */
  title: string;
  /** Descrição atrativa para motores de busca (120 a 160 caracteres) */
  description: string;
  /** 
   * Caminho relativo da página atual (ex: "/cabo-frio", "/servicos/gesso-e-drywall/").
   * Se omitido, usará o pathname atual do navegador.
   */
  path?: string;
  /** URL canônica explícita opcional (caso deseje sobrescrever a geração automática) */
  canonical?: string;
  /** Imagem de compartilhamento social (OpenGraph e Twitter) */
  ogImage?: string;
  /** Tipo OpenGraph (padrão: "website") */
  ogType?: "website" | "article";
  /** Impede a indexação nos mecanismos de busca caso necessário (ex: 404) */
  noindex?: boolean;
  /** Dados estruturados Schema.org em formato JSON-LD (objeto único ou array) */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

const JSONLD_SCRIPT_ID = "seo-jsonld";

/**
 * Componente Reutilizável de SEO Técnico
 * 
 * Responsabilidades:
 * 1. Constrói e injeta a tag <link rel="canonical" href="..." /> dinâmica e padronizada.
 * 2. Atualiza <title>, <meta name="description">, tags OpenGraph e Twitter Cards.
 * 3. Mantém um único bloco Schema.org (@graph) no <head>, eliminando duplicidades.
 */
export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  path,
  canonical,
  ogImage = APP_CONFIG.defaultOgImage,
  ogType = "website",
  noindex = false,
  jsonLd,
}) => {
  const canonicalUrl = canonical || buildCanonicalUrl(path);
  const serializedGraph = !noindex && jsonLd ? JSON.stringify(toJsonLdGraph(jsonLd)) : "";

  useEffect(() => {
    const metaPayload: PageMetadata = {
      title,
      description,
      canonical: canonicalUrl,
      ogTitle: title,
      ogDescription: description,
      ogImage,
      ogType: ogType as "website" | "article",
      twitterTitle: title,
      twitterDescription: description,
      twitterImage: ogImage,
      noindex,
    };

    updateDocumentMeta(metaPayload);
  }, [title, description, canonicalUrl, ogImage, ogType, noindex]);

  useEffect(() => {
    if (typeof document === "undefined") return;

    // Remove quaisquer scripts JSON-LD duplicados ou residuais no head/body
    const allJsonLd = document.querySelectorAll('script[type="application/ld+json"]');
    let primaryScript = document.getElementById(JSONLD_SCRIPT_ID) as HTMLScriptElement | null;

    allJsonLd.forEach((el) => {
      if (el !== primaryScript) {
        el.remove();
      }
    });

    if (!serializedGraph) {
      if (primaryScript) {
        primaryScript.remove();
      }
      return;
    }

    if (!primaryScript) {
      primaryScript = document.createElement("script");
      primaryScript.id = JSONLD_SCRIPT_ID;
      primaryScript.type = "application/ld+json";
      document.head.appendChild(primaryScript);
    }

    if (primaryScript.textContent !== serializedGraph) {
      primaryScript.textContent = serializedGraph;
    }
  }, [serializedGraph]);

  return null;
};
