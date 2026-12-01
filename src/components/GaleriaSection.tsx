import React, { useState, useRef, useEffect } from 'react';
import { BrushStrokeUnderline } from './common/Doodles';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_MEDIA, BRAND_INFO } from '../data/mockData';

export interface GalleryPhoto {
  id: number;
  url: string;
  title: string;
  tag?: string;
  aspectClass?: string;
  objectPosition?: string;
}

export const GaleriaSection: React.FC = () => {
  const { t } = useLanguage();
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const allPhotos: GalleryPhoto[] = [
    {
      id: 1,
      url: BRAND_MEDIA.heroCustomSoftware,
      title: 'Websites & PWAs Sob Medida para Pequenos Negócios',
      tag: 'Websites & PWA',
      aspectClass: 'aspect-[16/9]',
    },
    {
      id: 2,
      url: BRAND_MEDIA.heroEasyKioski,
      title: 'Easy Kioski no Balcão de Cafeterias e Padarias',
      tag: 'Easy Kioski POS',
      aspectClass: 'aspect-[16/9]',
    },
    {
      id: 3,
      url: BRAND_MEDIA.heroStreetFairPos,
      title: 'Agilidade em Feiras de Rua e Food Trucks',
      tag: 'Alto Fluxo',
      aspectClass: 'aspect-[16/9]',
    },
    {
      id: 4,
      url: BRAND_MEDIA.cardDigitalMenu,
      title: 'Cardápio Digital e Plataforma de Agendamento Mobile',
      tag: 'Mobile First',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 5,
      url: BRAND_MEDIA.cardKioskTerminal,
      title: 'Terminal de Autoatendimento com Taxas Reduzidas',
      tag: 'Pagamentos',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 6,
      url: BRAND_MEDIA.heroGlobalBusiness,
      title: 'Equipe Global Atendendo EUA, Brasil, Portugal e Austrália',
      tag: 'Global',
      aspectClass: 'aspect-[16/9]',
    },
  ];

  // Row 1 and Row 2 matched aspect widths for balanced horizontal mosaic
  const row1Photos = [allPhotos[0], allPhotos[3], allPhotos[1]];
  const row2Photos = [allPhotos[4], allPhotos[2], allPhotos[5]];

  const getPhotoData = (photo: GalleryPhoto): GalleryPhoto => {
    const loc = t.gallery?.photos?.find((p) => p.id === photo.id);
    return {
      ...photo,
      title: loc?.title || photo.title,
      tag: loc?.tag || photo.tag,
    };
  };

  const checkScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 20);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 20);
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, []);

  const handleScroll = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distance = el.clientWidth * 0.75;
    el.scrollBy({
      left: direction === 'right' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  const handleOpenPhoto = (photo: GalleryPhoto) => {
    setSelectedPhoto(getPhotoData(photo));
  };

  const handleLightboxNav = (direction: 'prev' | 'next') => {
    if (!selectedPhoto) return;
    const currentIndex = allPhotos.findIndex((p) => p.id === selectedPhoto.id);
    if (currentIndex === -1) return;
    const newIndex =
      direction === 'next'
        ? (currentIndex + 1) % allPhotos.length
        : (currentIndex - 1 + allPhotos.length) % allPhotos.length;
    setSelectedPhoto(getPhotoData(allPhotos[newIndex]));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedPhoto) return;
      if (e.key === 'Escape') setSelectedPhoto(null);
      if (e.key === 'ArrowRight') handleLightboxNav('next');
      if (e.key === 'ArrowLeft') handleLightboxNav('prev');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto]);

  const renderTile = (photo: GalleryPhoto, isLast: boolean = false) => {
    const data = getPhotoData(photo);
    return (
      <div
        key={photo.id}
        onClick={() => handleOpenPhoto(photo)}
        className={`relative h-full ${photo.aspectClass || 'aspect-[16/9]'} ${
          isLast ? 'flex-grow min-w-0' : 'flex-shrink-0'
        } overflow-hidden cursor-pointer group/tile bg-stone-100 select-none shadow-sm hover:shadow-md transition-shadow`}
      >
        <img
          src={photo.url}
          alt={data.title}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover ${
            photo.objectPosition || 'object-center'
          } group-hover/tile:scale-105 transition-transform duration-700 ease-out`}
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover/tile:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 sm:p-4 text-white">
          {data.tag && (
            <span className="inline-block self-start px-2 py-0.5 rounded bg-[#de8a27] text-white font-black text-[10px] uppercase tracking-wider mb-1 shadow-sm">
              {data.tag}
            </span>
          )}
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-brand font-bold text-xs sm:text-sm drop-shadow-sm line-clamp-1">
              {data.title}
            </h4>
            <ZoomIn className="w-4 h-4 text-amber-300 shrink-0" />
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      id="galeria-section"
      className="relative w-full py-12 sm:py-16 md:py-20 bg-[#faf4ea] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center mb-8 sm:mb-12">
        <h2 className="font-script text-4xl sm:text-5xl md:text-6xl text-[#412213] leading-tight">
          {t.gallery?.title || 'Soluções em Ação'}
        </h2>
        <div className="mt-2.5">
          <BrushStrokeUnderline className="w-32 sm:w-44 h-2.5 mx-auto" color="#412213" />
        </div>
        <p className="mt-3 font-brand font-medium text-stone-600 text-sm sm:text-base tracking-wide">
          {t.gallery?.subtitle}
        </p>
      </div>

      <div className="relative w-full group/gallery">
        <div
          ref={scrollContainerRef}
          className="overflow-x-auto pb-4 scrollbar-none scroll-smooth snap-x snap-mandatory px-1 sm:px-2 md:px-3"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <div className="flex flex-col gap-1 sm:gap-1.5 md:gap-2 w-max mx-auto">
            <div className="flex items-center gap-1 sm:gap-1.5 md:gap-2 h-[180px] sm:h-[230px] md:h-[270px] lg:h-[310px] w-full">
              {row1Photos.map((photo, i) => renderTile(photo, i === row1Photos.length - 1))}
            </div>

            <div className="flex items-center gap-1 sm:gap-1.5 md:gap-2 h-[180px] sm:h-[230px] md:h-[270px] lg:h-[310px] w-full">
              {row2Photos.map((photo, i) => renderTile(photo, i === row2Photos.length - 1))}
            </div>
          </div>
        </div>

        {canScrollRight && (
          <button
            onClick={() => handleScroll('right')}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 hover:bg-white text-stone-900 shadow-2xl flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer z-20 border border-stone-200/80 backdrop-blur-sm"
            aria-label="Ver mais fotos"
          >
            <ChevronRight className="w-6 h-6 text-stone-900" />
          </button>
        )}

        {canScrollLeft && (
          <button
            onClick={() => handleScroll('left')}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 hover:bg-white text-stone-900 shadow-2xl flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer z-20 border border-stone-200/80 backdrop-blur-sm"
            aria-label="Fotos anteriores"
          >
            <ChevronLeft className="w-6 h-6 text-stone-900" />
          </button>
        )}
      </div>

      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            onClick={() => setSelectedPhoto(null)}
            className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-black/60 hover:bg-black text-white transition cursor-pointer border border-white/20"
            aria-label="Fechar modal"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleLightboxNav('prev');
            }}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-black/60 hover:bg-black text-white transition hover:scale-110 active:scale-95 cursor-pointer border border-white/20"
            aria-label="Foto anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleLightboxNav('next');
            }}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-black/60 hover:bg-black text-white transition hover:scale-110 active:scale-95 cursor-pointer border border-white/20"
            aria-label="Próxima foto"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            className="relative max-w-5xl w-full max-h-[92vh] flex flex-col bg-stone-950 rounded-xl overflow-hidden shadow-2xl border border-stone-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex-1 min-h-0 flex items-center justify-center bg-stone-950 overflow-hidden">
              <img
                src={selectedPhoto.url}
                alt={selectedPhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto max-w-full object-contain mx-auto"
              />
            </div>

            <div className="p-4 sm:p-5 bg-[#32170c] text-white flex items-center justify-between border-t border-amber-950/40">
              <div>
                {selectedPhoto.tag && (
                  <span className="inline-block px-2.5 py-0.5 rounded bg-[#de8a27] text-white font-bold text-xs uppercase tracking-wide mb-1">
                    {selectedPhoto.tag}
                  </span>
                )}
                <h3 className="font-brand font-black text-base sm:text-xl">
                  {selectedPhoto.title}
                </h3>
              </div>
              <span className="text-xs text-amber-200/90 font-brand hidden sm:inline-block">
                {BRAND_INFO.name}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
