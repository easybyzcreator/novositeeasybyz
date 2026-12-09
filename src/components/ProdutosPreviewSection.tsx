import React from 'react';
import { BrushStrokeUnderline } from './common/Doodles';
import { SolutionShowcaseCard } from './common/SolutionShowcaseCard';
import { PRODUCTS_CATALOG } from '../data/mockData';
import { PageView } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface ProdutosPreviewSectionProps {
  onNavigate: (page: PageView, targetProductId?: string) => void;
}

export const ProdutosPreviewSection: React.FC<ProdutosPreviewSectionProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  const benefits = [
    {
      id: 'queijo',
      title: t.wafflePreview.benefits.queijo.title,
      description: t.wafflePreview.benefits.queijo.desc,
    },
    {
      id: 'conservantes',
      title: t.wafflePreview.benefits.conservantes.title,
      description: t.wafflePreview.benefits.conservantes.desc,
    },
    {
      id: 'assar',
      title: t.wafflePreview.benefits.assar.title,
      description: t.wafflePreview.benefits.assar.desc,
    },
  ];

  const websiteProd = PRODUCTS_CATALOG[0];
  const menuProd = PRODUCTS_CATALOG[1];
  const bookingProd = PRODUCTS_CATALOG[2];
  const kioskiProd = PRODUCTS_CATALOG[3];

  return (
    <section
      id="produtos-preview-section"
      className="relative w-full py-16 sm:py-24 bg-gradient-to-b from-[#f7eede] via-[#fbf6ed] to-[#f4e8d3] overflow-hidden select-none text-center px-4 sm:px-6"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        
        {/* Título Principal */}
        <div className="relative inline-block mb-3 sm:mb-4">
          <h2 className="font-script text-4xl sm:text-5xl md:text-6xl text-[#412213] leading-tight">
            {t.wafflePreview.title}
          </h2>
          
          <div className="mt-3">
            <BrushStrokeUnderline className="w-32 sm:w-44 h-2.5 mx-auto" color="#412213" />
          </div>
        </div>

        {/* Subtítulo / Texto Descritivo */}
        <p className="max-w-3xl text-stone-700 text-sm sm:text-base md:text-lg leading-relaxed font-normal mt-2 mb-8 sm:mb-12">
          {t.wafflePreview.description}
        </p>

        {/* Mobile Layout: Card em destaque + 3 cards limpos sem sobreposição ou cortes */}
        <div className="flex sm:hidden flex-col gap-3 w-full max-w-md mx-auto mb-10 select-none">
          <div
            onClick={() => onNavigate('produtos', kioskiProd.id)}
            className="w-full cursor-pointer active:scale-[0.99] transition-transform"
            title={kioskiProd.name}
          >
            <SolutionShowcaseCard
              product={kioskiProd}
              size="md"
              className="w-full h-48 border-2 border-[#de8a27]"
            />
          </div>

          <div className="grid grid-cols-3 gap-2 w-full">
            {[websiteProd, menuProd, bookingProd].map((item) => {
              const localized = t.produtosPage?.catalog?.[item.id];
              const mobileTitle = localized?.badgeLabel || item.badgeLabel;
              return (
                <div
                  key={item.id}
                  onClick={() => onNavigate('produtos', item.id)}
                  className="relative overflow-hidden rounded-xl bg-[#2a150c] border border-[#de8a27]/40 shadow-md h-36 flex flex-col justify-between p-2.5 text-left cursor-pointer active:scale-[0.98] transition-transform"
                  title={localized?.name || item.name}
                >
                  <img
                    src={item.imageUrl}
                    alt={localized?.name || item.name}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a0c06] via-[#2b150c]/40 to-[#1f0f08]/55" />
                  <span className="relative z-10 inline-block w-2 h-2 rounded-full bg-[#de8a27]" />
                  <span className="relative z-10 font-brand font-black text-[11px] leading-tight text-white uppercase tracking-wide drop-shadow">
                    {mobileTitle}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tablet & Desktop: Composição em leque das soluções com Easy Kioski em destaque central */}
        <div className="hidden sm:flex relative w-full max-w-4xl mx-auto mb-12 sm:mb-16 items-end justify-center select-none pt-4 pb-2 px-2 overflow-visible">
          
          {/* 1. Websites & PWAs (Ponta Esquerda) */}
          <div
            onClick={() => onNavigate('produtos', websiteProd.id)}
            className="relative z-10 w-40 md:w-48 lg:w-52 -mr-12 md:-mr-14 transform -rotate-6 hover:rotate-0 hover:scale-110 hover:z-30 transition-all duration-300 cursor-pointer flex flex-col items-center shrink-0"
            title={websiteProd.name}
          >
            <SolutionShowcaseCard product={websiteProd} size="sm" compact className="w-full h-52" />
          </div>

          {/* 2. Cardápio Digital (Meio Esquerda) */}
          <div
            onClick={() => onNavigate('produtos', menuProd.id)}
            className="relative z-15 w-44 md:w-52 lg:w-56 -mr-10 md:-mr-12 transform -rotate-3 hover:rotate-0 hover:scale-110 hover:z-30 transition-all duration-300 cursor-pointer flex flex-col items-center shrink-0"
            title={menuProd.name}
          >
            <SolutionShowcaseCard product={menuProd} size="sm" compact className="w-full h-56" />
          </div>

          {/* 3. Easy Kioski POS (Centro em Destaque - Frente) */}
          <div
            onClick={() => onNavigate('produtos', kioskiProd.id)}
            className="relative z-20 w-52 md:w-60 lg:w-64 transform hover:scale-110 hover:z-30 transition-all duration-300 cursor-pointer flex flex-col items-center shrink-0"
            title={kioskiProd.name}
          >
            <SolutionShowcaseCard product={kioskiProd} size="md" className="w-full h-72 border-2 border-[#de8a27]" />
          </div>

          {/* 4. Agendamento Online (Meio Direita) */}
          <div
            onClick={() => onNavigate('produtos', bookingProd.id)}
            className="relative z-15 w-44 md:w-52 lg:w-56 -ml-10 md:-ml-12 transform rotate-3 hover:rotate-0 hover:scale-110 hover:z-30 transition-all duration-300 cursor-pointer flex flex-col items-center shrink-0"
            title={bookingProd.name}
          >
            <SolutionShowcaseCard product={bookingProd} size="sm" compact className="w-full h-56" />
          </div>

          {/* 5. Websites & PWAs (Ponta Direita simétrica) */}
          <div
            onClick={() => onNavigate('produtos', websiteProd.id)}
            className="relative z-10 w-40 md:w-48 lg:w-52 -ml-12 md:-ml-14 transform rotate-6 hover:rotate-0 hover:scale-110 hover:z-30 transition-all duration-300 cursor-pointer flex flex-col items-center shrink-0"
            title={websiteProd.name}
          >
            <SolutionShowcaseCard product={websiteProd} size="sm" compact className="w-full h-52" />
          </div>

        </div>

        {/* Textos de Benefícios / Pilares - Somente textos puros */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 w-full max-w-4xl text-center md:text-left mb-12 sm:mb-16">
          {benefits.map((benefit) => (
            <div key={benefit.id} className="flex flex-col space-y-2">
              <h3 className="font-brand font-black text-lg sm:text-xl text-[#412213] tracking-tight">
                {benefit.title}
              </h3>
              <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-normal">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Botão CTA para catálogo completo */}
        <div className="relative flex flex-col items-center">
          <button
            id="produtos-preview-ver-todos-btn"
            onClick={() => onNavigate('produtos')}
            className="px-10 sm:px-14 py-3 sm:py-3.5 rounded-full bg-[#de8a27] hover:bg-[#c9781b] text-white font-brand font-black text-sm sm:text-base tracking-wider uppercase shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            {t.wafflePreview.viewAllBtn}
          </button>
        </div>

      </div>
    </section>
  );
};
