import React, { useState, useEffect } from 'react';
import { PageView } from '../types';
import { PRODUCTS_CATALOG, BRAND_MEDIA } from '../data/mockData';
import { BrushStrokeUnderline, RibbonBanner } from './common/Doodles';
import { SolutionShowcaseCard } from './common/SolutionShowcaseCard';
import { useLanguage } from '../context/LanguageContext';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  CheckCircle2,
} from 'lucide-react';

interface ProdutosPageProps {
  onNavigate: (page: PageView) => void;
  targetProductId?: string | null;
  onClearTargetProduct?: () => void;
}

export const ProdutosPage: React.FC<ProdutosPageProps> = ({
  onNavigate,
  targetProductId,
  onClearTargetProduct,
}) => {
  const { t } = useLanguage();
  const products = PRODUCTS_CATALOG;

  const [productSideModes, setProductSideModes] = useState<Record<string, 'front' | 'back'>>({});
  const [modalImage, setModalImage] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    if (targetProductId) {
      const element = document.getElementById(`produto-${targetProductId}`);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 150);
      }
      if (onClearTargetProduct) {
        onClearTargetProduct();
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [targetProductId, onClearTargetProduct]);

  const toggleProductSide = (productId: string) => {
    setProductSideModes((prev) => ({
      ...prev,
      [productId]: prev[productId] === 'back' ? 'front' : 'back',
    }));
  };

  const setProductSide = (productId: string, side: 'front' | 'back') => {
    setProductSideModes((prev) => ({
      ...prev,
      [productId]: side,
    }));
  };

  const scrollToProduct = (productId: string) => {
    const element = document.getElementById(`produto-${productId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#faf5ec] pb-24 overflow-hidden select-none">
      
      {/* Background Subtle Dots Pattern */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#78350f 1.5px, transparent 1.5px), radial-gradient(#b45309 1px, transparent 1px)`,
          backgroundSize: '28px 28px',
          backgroundPosition: '0 0, 14px 14px',
        }}
      />

      {/* TOP HERO BANNER */}
      <div className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[680px] flex items-center justify-center pt-52 sm:pt-56 lg:pt-64 pb-20 sm:pb-28 overflow-hidden bg-stone-900 mb-2">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${BRAND_MEDIA.heroEasyKioski})`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/85" />

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 text-center">
          <span className="inline-block text-[#de8a27] text-xs sm:text-sm font-black tracking-widest uppercase mb-3 sm:mb-4">
            {t.produtosPage.heroBadge || 'NOSSAS SOLUÇÕES'}
          </span>
          <h1 className="font-script text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white drop-shadow-lg leading-tight">
            {t.produtosPage.heroTitle || 'Soluções Sob Medida'}
          </h1>
          <div className="mt-2.5">
            <BrushStrokeUnderline className="w-36 sm:w-52 h-3 mx-auto" color="#de8a27" />
          </div>
          <p className="mt-3.5 font-brand text-amber-100/90 text-sm sm:text-base md:text-lg max-w-2xl mx-auto tracking-wide drop-shadow">
            {t.produtosPage.heroSubtitle}
          </p>
        </div>
      </div>

      {/* Main Interactive Solutions Showcase */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Sticky Quick-Jump Navigation Bar */}
        <div className="sticky top-0 z-30 bg-[#faf5ec]/95 backdrop-blur-md py-3.5 border-b border-stone-300/80 mb-8 sm:mb-12 shadow-xs">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              onClick={() => onNavigate('home')}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-800 text-xs sm:text-sm font-bold transition cursor-pointer self-start sm:self-auto shadow-2xs"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.produtosPage.backToHome}</span>
            </button>

            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-1.5 sm:gap-2 w-full sm:w-auto">
              {products.map((p) => {
                const localized = t.produtosPage.catalog[p.id];
                const label = localized?.badgeLabel || p.badgeLabel;

                return (
                  <button
                    key={p.id}
                    onClick={() => scrollToProduct(p.id)}
                    className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold transition cursor-pointer text-center uppercase tracking-wider bg-white text-stone-700 hover:bg-[#412213] hover:text-[#de8a27] border border-stone-300 shadow-2xs active:scale-95"
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Vertical Solutions Catalog */}
        <div className="space-y-16 md:space-y-24">
          {products.map((product, idx) => {
            const isOdd = idx % 2 === 1;
            const currentSide = productSideModes[product.id] || 'front';
            const hasSecondaryImage = Boolean(product.secondaryImageUrl);

            const localized = t.produtosPage.catalog[product.id];
            const badgeLabel = localized?.badgeLabel || product.badgeLabel;
            const subname = localized?.subname || product.subname;
            const description = localized?.description || product.description;
            const includedStack = localized?.includedStack || product.includedStack;
            const paymentAdvantage = localized?.paymentAdvantage || product.paymentAdvantage;
            const idealFor = localized?.idealFor || product.idealFor;
            const specs = localized?.specs || product.specs;

            const activeDisplayImage =
              hasSecondaryImage && currentSide === 'back'
                ? product.secondaryImageUrl
                : product.imageUrl;

            return (
              <section
                key={product.id}
                id={`produto-${product.id}`}
                className="scroll-mt-44 sm:scroll-mt-48 pt-4 pb-14 border-b border-stone-300/60 last:border-b-0"
              >
                {/* Solution Title & Ribbon Banner */}
                <div className="text-center mb-8 sm:mb-10">
                  <span className="block text-stone-700 font-brand font-bold text-base sm:text-lg md:text-xl mb-2 tracking-wide">
                    {subname}
                  </span>
                  <RibbonBanner
                    text={badgeLabel}
                    bgColor="#412213"
                    textColor="#de8a27"
                  />
                </div>

                {/* 2-Column Alternating Showcase */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  
                  {/* Visual Column */}
                  <div
                    className={`lg:col-span-7 flex flex-col items-center ${
                      isOdd ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="relative w-full max-w-lg flex flex-col items-center group py-2">
                      
                      {hasSecondaryImage && (
                        <button
                          onClick={() => toggleProductSide(product.id)}
                          className="absolute -left-2 sm:-left-3 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-2.5 rounded-full bg-white/95 hover:bg-white text-[#de8a27] shadow-lg border border-stone-200 hover:scale-110 active:scale-95 transition cursor-pointer"
                          title="Alternar imagem"
                          aria-label="Alternar imagem"
                        >
                          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                        </button>
                      )}

                      <div
                        className="w-full flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
                        onClick={() =>
                          setModalImage({
                            src: activeDisplayImage || '',
                            title: badgeLabel,
                          })
                        }
                      >
                        <SolutionShowcaseCard
                          product={{ ...product, imageUrl: activeDisplayImage }}
                          size="lg"
                        />
                      </div>

                      {hasSecondaryImage && (
                        <button
                          onClick={() => toggleProductSide(product.id)}
                          className="absolute -right-2 sm:-right-3 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-2.5 rounded-full bg-white/95 hover:bg-white text-[#de8a27] shadow-lg border border-stone-200 hover:scale-110 active:scale-95 transition cursor-pointer"
                          title="Alternar imagem"
                          aria-label="Alternar imagem"
                        >
                          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                        </button>
                      )}

                      {hasSecondaryImage && (
                        <div className="flex items-center justify-center gap-2 mt-4">
                          <button
                            onClick={() => setProductSide(product.id, 'front')}
                            className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                              currentSide === 'front'
                                ? 'bg-[#de8a27] scale-125 shadow-xs'
                                : 'border border-amber-600 bg-transparent hover:bg-amber-100'
                            }`}
                            aria-label="Vista principal"
                          />
                          <button
                            onClick={() => setProductSide(product.id, 'back')}
                            className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                              currentSide === 'back'
                                ? 'bg-[#de8a27] scale-125 shadow-xs'
                                : 'border border-amber-600 bg-transparent hover:bg-amber-100'
                            }`}
                            aria-label="Vista secundária"
                          />
                        </div>
                      )}
                    </div>

                    {/* Brush Stroke Underline */}
                    <div className="mt-4 flex justify-center">
                      <BrushStrokeUnderline color="#412213" className="w-44 sm:w-56 h-3" />
                    </div>

                    {/* Description & Ideal For */}
                    <div className="text-center mt-3 max-w-md space-y-2">
                      <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium">
                        {description}
                      </p>
                      <p className="text-[11px] sm:text-xs text-[#412213] font-bold">
                        {t.produtosPage.idealForLabel} <span className="font-medium text-stone-600">{idealFor}</span>
                      </p>
                    </div>

                  </div>

                  {/* Technical Specs & Fee Advantages Column */}
                  <div
                    className={`lg:col-span-5 w-full max-w-md mx-auto bg-white rounded-xl shadow-md border border-stone-200/90 p-4 sm:p-5 ${
                      isOdd ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="border-b-2 border-stone-800 pb-2 mb-3 flex items-center justify-between flex-wrap gap-2">
                      <h3 className="font-brand font-black text-sm sm:text-base text-stone-900 tracking-wider uppercase">
                        {t.produtosPage.specsTitle}
                      </h3>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-[10.5px] sm:text-[11.5px] border-collapse">
                        <thead>
                          <tr className="border-b border-stone-300 text-stone-700 font-bold uppercase">
                            <th className="py-1.5 pr-1.5">{t.produtosPage.specColResource}</th>
                            <th className="py-1.5 px-1.5 text-center">{t.produtosPage.specColIncluded}</th>
                            <th className="py-1.5 pl-1.5 text-right">{t.produtosPage.specColBenefit}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-200 text-stone-800 font-medium">
                          {specs.map((row) => (
                            <tr key={row.label}>
                              <td className="py-1.5 font-bold text-stone-900">{row.label}</td>
                              <td className="py-1.5 px-1.5 text-center text-[#412213] font-semibold">
                                {row.included}
                              </td>
                              <td className="py-1.5 pl-1.5 text-right font-bold text-amber-900">
                                {row.benefit}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <p className="text-[9px] sm:text-[10px] text-stone-500 mt-2 italic leading-tight">
                      {t.produtosPage.specsFootnote}
                    </p>

                    {/* Included Stack & Fee Advantage Box */}
                    <div className="mt-3 p-2.5 sm:p-3 bg-stone-50 rounded-lg border border-stone-200 text-[10.5px] sm:text-[11px] space-y-1.5 shadow-2xs">
                      <p className="text-stone-700 leading-relaxed">
                        <strong className="text-stone-900 font-bold">{t.produtosPage.stackLabel}</strong> {includedStack}
                      </p>
                      <p className="text-[#412213] font-bold tracking-wide flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#de8a27] shrink-0 mt-0.5" />
                        <span>{paymentAdvantage}</span>
                      </p>
                    </div>

                    {/* Request Quote CTA */}
                    <div className="mt-3.5 flex justify-center">
                      <button
                        onClick={() => onNavigate('parceiro')}
                        className="w-full py-2.5 px-3.5 rounded-lg bg-[#de8a27] hover:bg-[#c9781b] text-white font-brand font-black text-[11px] sm:text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                      >
                        <ZoomIn className="w-4 h-4 hidden" />
                        <span>{t.produtosPage.requestQuoteBtn}</span>
                      </button>
                    </div>

                  </div>

                </div>
              </section>
            );
          })}
        </div>

      </div>

      {/* Full-Screen Zoom Modal */}
      {modalImage && modalImage.src && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-in fade-in"
          onClick={() => setModalImage(null)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] bg-white rounded-2xl p-4 sm:p-6 shadow-2xl flex flex-col items-center overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between pb-3 mb-2 border-b border-stone-200">
              <h4 className="font-brand font-bold text-base sm:text-lg text-stone-900">
                {modalImage.title}
              </h4>
              <button
                onClick={() => setModalImage(null)}
                className="p-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 transition cursor-pointer"
                aria-label={t.produtosPage.closeModal}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={modalImage.src}
              alt={modalImage.title}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-auto object-contain rounded-lg shadow-sm"
            />
          </div>
        </div>
      )}
    </div>
  );
};
