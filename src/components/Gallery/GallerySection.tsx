import React, { useState, useEffect, useRef } from "react";
import { ZoomIn, X, ArrowRight } from "lucide-react";
import { GALLERY_DATA, GalleryItem } from "../../data/gallery";

interface GallerySectionProps {
  onNavigate?: (path: string) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<string>("todos");
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const openModal = (item: GalleryItem, trigger: HTMLButtonElement | null) => {
    lastTriggerRef.current = trigger;
    setSelectedPhoto(item);
  };

  const closeModal = () => {
    setSelectedPhoto(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!selectedPhoto) return;
    closeButtonRef.current?.focus();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhoto]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (onNavigate) {
      e.preventDefault();
      setSelectedPhoto(null);
      onNavigate(path);
    }
  };

  const categories = [
    { id: "todos", label: "Todas as Obras" },
    { id: "construcao", label: "Construção do Zero" },
    { id: "reforma", label: "Reformas Gerais" },
    { id: "telhado", label: "Telhados & Calhas" },
    { id: "acabamento", label: "Pisos & Acabamento" },
    { id: "gesso", label: "Gesso & Drywall" },
    { id: "lazer", label: "Área Gourmet & Lazer" },
  ];

  const getCategoryLabel = (categoryId: string) =>
    categories.find((c) => c.id === categoryId)?.label || categoryId;

  const filteredPhotos = activeCategory === "todos"
    ? GALLERY_DATA
    : GALLERY_DATA.filter((p) => p.category === activeCategory);

  return (
    <section id="galeria-obras" className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0a2540] tracking-tight">
              Qualidade em Cada Detalhe
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-xl">
              Confira registros de construções novas do zero, reformas residenciais e comerciais, telhados, pisos, porcelanatos e áreas de lazer executadas por nossa equipe em São Pedro da Aldeia e região.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                aria-pressed={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`text-xs font-bold px-3.5 py-2 rounded-full transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] focus-visible:ring-offset-2 ${
                  activeCategory === cat.id
                    ? "bg-[#0284c7] text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((item) => {
            const serviceHref = `/servicos/${item.serviceSlug}/`;
            return (
              <article
                key={item.id}
                data-category={item.category}
                className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-slate-100 border border-slate-200/80 flex flex-col"
              >
                <button
                  type="button"
                  aria-label={`Ampliar foto: ${item.title}`}
                  onClick={(e) => openModal(item, e.currentTarget)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200 block text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0284c7]"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.alt}
                    width={item.width || 600}
                    height={item.height || 450}
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity flex items-end justify-between p-4">
                    <span className="text-white text-xs font-semibold flex items-center gap-1.5">
                      <ZoomIn className="w-4 h-4" />
                      Ampliar foto
                    </span>
                  </span>
                </button>

                <div className="p-4 bg-white flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-[#0a2540] mb-1">
                      <a
                        href={serviceHref}
                        onClick={(e) => handleLinkClick(e, serviceHref)}
                        className="hover:text-[#0284c7] transition-colors focus-visible:outline-none focus-visible:underline"
                      >
                        {item.title}
                      </a>
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100">
                    <a
                      href={serviceHref}
                      onClick={(e) => handleLinkClick(e, serviceHref)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0284c7] hover:text-[#0369a1] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] rounded py-1 min-h-[32px]"
                    >
                      <span>{item.serviceAnchor}</span>
                      <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 bg-black/85 flex items-start sm:items-center justify-center p-3 sm:p-4 backdrop-blur-sm overflow-y-auto"
          onClick={closeModal}
        >
          <div
            className="relative max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-700 text-white my-4 sm:my-0 max-h-[92dvh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 hover:bg-black/85 text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Fechar modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="max-h-[60vh] overflow-hidden bg-black flex items-center justify-center">
              <img
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.alt}
                width={selectedPhoto.width}
                height={selectedPhoto.height}
                decoding="async"
                className="w-full h-full max-h-[60vh] object-contain"
              />
            </div>

            <div className="p-5 sm:p-6 bg-slate-900">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-sky-300 mb-1.5">
                {getCategoryLabel(selectedPhoto.category)}
              </span>
              <h3 id="gallery-modal-title" className="text-lg sm:text-xl font-black text-white mb-2">
                {selectedPhoto.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-5">
                {selectedPhoto.description}
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-4 border-t border-slate-700/80">
                <a
                  href={`/servicos/${selectedPhoto.serviceSlug}/`}
                  onClick={(e) => handleLinkClick(e, `/servicos/${selectedPhoto.serviceSlug}/`)}
                  className="inline-flex items-center justify-center gap-2 bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <span>{selectedPhoto.serviceAnchor}</span>
                  <ArrowRight className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                </a>

                <a
                  href="/contato/"
                  onClick={(e) => handleLinkClick(e, "/contato/")}
                  className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-semibold text-xs sm:text-sm px-4 py-3 rounded-xl transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <span>Solicitar orçamento para este serviço</span>
                </a>
              </div>

              {selectedPhoto.secondaryService && (
                <div className="mt-3 pt-3 border-t border-slate-800">
                  <span className="text-xs text-slate-400 mr-2">Serviço relacionado:</span>
                  <a
                    href={`/servicos/${selectedPhoto.secondaryService.slug}/`}
                    onClick={(e) => handleLinkClick(e, `/servicos/${selectedPhoto.secondaryService!.slug}/`)}
                    className="text-xs sm:text-sm font-semibold text-sky-300 hover:text-white hover:underline inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 rounded"
                  >
                    <span>{selectedPhoto.secondaryService.anchor}</span>
                    <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
