import React from 'react';
import { BrushStrokeUnderline } from './common/Doodles';
import { SolutionShowcaseCard } from './common/SolutionShowcaseCard';
import { PRODUCTS_CATALOG } from '../data/mockData';
import { PageView } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface SobrePreviewSectionProps {
  onNavigate: (page: PageView, targetProductId?: string) => void;
}

export const SobrePreviewSection: React.FC<SobrePreviewSectionProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <section
      id="sobre-preview-section"
      className="relative w-full py-16 sm:py-24 bg-white text-center px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        
        {/* Line-up das 4 soluções principais lado a lado */}
        <div className="w-full max-w-5xl lg:max-w-6xl mx-auto mb-12 sm:mb-16">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 md:gap-8 lg:gap-8 items-end justify-center px-2">
            {PRODUCTS_CATALOG.map((item) => {
              const localized = t.produtosPage.catalog[item.id];
              const name = localized?.name || item.name;
              return (
                <div
                  key={item.id}
                  onClick={() => onNavigate('produtos', item.id)}
                  className="relative flex flex-col items-center group cursor-pointer"
                  title={`${name} - ${t.produtosPage.viewSolution}`}
                >
                  <SolutionShowcaseCard
                    product={item}
                    size="md"
                    className="w-full h-56 sm:h-64 md:h-72 lg:h-80 group-hover:scale-105 group-hover:-translate-y-2 transition-all duration-300"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Script Heading & Text Content */}
        <div className="max-w-3xl flex flex-col items-center">
          <h2 className="font-script text-4xl sm:text-5xl md:text-6xl text-[#412213] leading-tight whitespace-pre-line">
            {t.sobrePreview.title}
          </h2>

          {/* Brush Stroke Underline */}
          <div className="my-4">
            <BrushStrokeUnderline className="w-24 sm:w-32 h-2.5" color="#412213" />
          </div>

          {/* Content Paragraphs */}
          <div className="space-y-4 max-w-2xl text-stone-600 text-sm sm:text-base md:text-[17px] leading-relaxed font-normal mt-4">
            <p>{t.sobrePreview.p1}</p>
            <p>{t.sobrePreview.p2}</p>
          </div>

          {/* Action Button */}
          <div className="mt-8">
            <button
              id="sobre-conheca-produtos-btn"
              onClick={() => onNavigate('sobre')}
              className="px-8 sm:px-10 py-3 rounded-full bg-[#de8a27] hover:bg-[#c9781b] text-white font-brand font-extrabold text-sm sm:text-base tracking-wider uppercase shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              {t.sobrePreview.button}
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
