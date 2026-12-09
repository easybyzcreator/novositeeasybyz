import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  UtensilsCrossed,
  Cake,
  MonitorSmartphone,
  Scissors,
  Sparkles,
  Gem,
  CalendarCheck,
  Home,
  Compass,
  Workflow,
  ShoppingBag,
  HeartHandshake,
  ListChecks,
  Smartphone,
  Globe,
  X,
  MessageCircle,
  AlertCircle,
  ExternalLink,
  Play,
  Tablet,
} from 'lucide-react';
import { PageView } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_INFO, BRAND_MEDIA } from '../data/mockData';
import {
  PORTFOLIO_NICHES,
  PORTFOLIO_PRODUCTS,
  PortfolioNicheId,
  PortfolioProductItem,
} from '../data/portfolioProducts';
import { BrushStrokeUnderline } from './common/Doodles';

interface NossosProdutosPageProps {
  onNavigate: (page: PageView, preselectedContext?: string) => void;
}

const PRODUCT_ICONS: Record<
  PortfolioProductItem['iconKey'],
  React.ComponentType<{ className?: string }>
> = {
  menu: UtensilsCrossed,
  cake: Cake,
  kioski: MonitorSmartphone,
  beauty: Sparkles,
  barber: Scissors,
  nails: Gem,
  waxing: CalendarCheck,
  booking: Home,
  travel: Compass,
  flow: Workflow,
  thrift: ShoppingBag,
  mapa: HeartHandshake,
  routine: ListChecks,
  apps: Smartphone,
  websites: Globe,
};

export const NossosProdutosPage: React.FC<NossosProdutosPageProps> = ({ onNavigate }) => {
  const { language, t } = useLanguage();
  const [selectedNiche, setSelectedNiche] = useState<'all' | PortfolioNicheId>('all');
  const [activeProduct, setActiveProduct] = useState<PortfolioProductItem | null>(null);
  const [simulationProduct, setSimulationProduct] = useState<PortfolioProductItem | null>(null);
  const [simViewport, setSimViewport] = useState<'mobile' | 'desktop'>('mobile');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (simulationProduct) {
          setSimulationProduct(null);
        } else if (activeProduct) {
          setActiveProduct(null);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [simulationProduct, activeProduct]);

  const visibleNiches =
    selectedNiche === 'all'
      ? PORTFOLIO_NICHES
      : PORTFOLIO_NICHES.filter((n) => n.id === selectedNiche);

  const handleAcquire = (product: PortfolioProductItem) => {
    const pCopy = product.copy[language] || product.copy.PT;
    const contextToken = `${product.diagnosticSegmentId}::${pCopy.name}`;
    setActiveProduct(null);
    onNavigate('parceiro', contextToken);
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
            backgroundImage: `url(${BRAND_MEDIA.heroNossosProdutosApps})`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black/35" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_66%_46%_at_50%_62%,rgba(14,7,3,0.72)_0%,rgba(14,7,3,0.38)_60%,rgba(14,7,3,0.05)_100%)]" />

        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 text-center">
          <span className="inline-block text-[#de8a27] text-xs sm:text-sm font-black tracking-widest uppercase mb-3 sm:mb-4">
            {t.nossosProdutosPage.heroBadge}
          </span>
          <h1 className="font-script text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white drop-shadow-lg leading-tight">
            {t.nossosProdutosPage.heroTitle}
          </h1>
          <div className="mt-2.5">
            <BrushStrokeUnderline className="w-36 sm:w-52 h-3 mx-auto" color="#de8a27" />
          </div>
          <p className="mt-3.5 font-brand text-amber-100/90 text-sm sm:text-base md:text-lg max-w-2xl mx-auto tracking-wide drop-shadow">
            {t.nossosProdutosPage.heroSubtitle}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Sticky Niche Filter Bar */}
        <div className="sticky top-0 z-30 bg-[#faf5ec]/95 backdrop-blur-md py-3.5 border-b border-stone-300/80 mb-10 sm:mb-12 shadow-xs">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
            <button
              onClick={() => onNavigate('home')}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-800 text-xs sm:text-sm font-bold transition cursor-pointer self-start lg:self-auto shadow-2xs whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.nav.backToHome}</span>
            </button>

            <div className="flex flex-wrap lg:flex-nowrap items-center justify-start lg:justify-end gap-1.5 w-full lg:w-auto overflow-x-auto pb-0.5 lg:pb-0">
              <button
                type="button"
                onClick={() => setSelectedNiche('all')}
                className={`px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-brand font-bold uppercase tracking-wider transition cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedNiche === 'all'
                    ? 'bg-[#412213] text-[#de8a27] shadow-sm'
                    : 'bg-white text-stone-700 hover:bg-amber-50 border border-stone-300'
                }`}
              >
                {t.nossosProdutosPage.allNiches}
              </button>
              {PORTFOLIO_NICHES.map((niche) => {
                const nCopy = niche.copy[language] || niche.copy.PT;
                const active = selectedNiche === niche.id;
                return (
                  <button
                    key={niche.id}
                    type="button"
                    onClick={() => setSelectedNiche(niche.id)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-brand font-bold uppercase tracking-wider transition cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#412213] text-[#de8a27] shadow-sm'
                        : 'bg-white text-stone-700 hover:bg-amber-50 border border-stone-300'
                    }`}
                  >
                    {nCopy.shortFilterLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Niche Sections */}
        <div className="space-y-16">
          {visibleNiches.map((niche) => {
            const nicheCopy = niche.copy[language] || niche.copy.PT;
            const productsInNiche = PORTFOLIO_PRODUCTS.filter((p) => p.nicheId === niche.id);

            return (
              <section key={niche.id} id={`niche-${niche.id}`} className="scroll-mt-32">
                {/* Niche Header */}
                <div className="mb-8 border-b border-stone-300/70 pb-4">
                  <h2 className="font-script text-3xl sm:text-4xl md:text-5xl text-[#412213] leading-tight">
                    {nicheCopy.title}
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-base text-stone-600 font-normal max-w-3xl">
                    {nicheCopy.subtitle}
                  </p>
                </div>

                {/* Product Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
                  {productsInNiche.map((product) => {
                    const pCopy = product.copy[language] || product.copy.PT;
                    const IconComp = PRODUCT_ICONS[product.iconKey];

                    return (
                      <div key={product.id} className="flex flex-col">
                        <div
                          onClick={() => setActiveProduct(product)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setActiveProduct(product);
                            }
                          }}
                          className="relative overflow-hidden rounded-2xl bg-[#2a150c] border border-[#de8a27]/35 shadow-[0_14px_34px_rgba(32,16,9,0.22)] flex flex-col justify-between group h-[380px] sm:h-[400px] cursor-pointer hover:border-[#de8a27] transition-all duration-300"
                        >
                          <img
                            src={product.imageUrl}
                            alt={pCopy.name}
                            referrerPolicy="no-referrer"
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#1a0c06] via-[#2b150c]/50 to-[#1f0f08]/70" />

                          {/* Top Strip: Icon + Custom tag */}
                          <div className="relative z-10 flex items-center justify-between px-4 pt-4">
                            <div className="p-2.5 rounded-xl bg-[#241108]/90 border border-[#de8a27]/40 backdrop-blur-xs shadow-sm">
                              <IconComp className="w-5 h-5 text-[#de8a27]" />
                            </div>
                            <span className="text-[11px] font-brand font-bold text-amber-200/95 tracking-wide uppercase drop-shadow text-right">
                              {pCopy.badgeText}
                            </span>
                          </div>

                          {/* Bottom Content */}
                          <div className="relative z-10 p-5 text-left">
                            <span className="block font-brand font-black text-xs text-[#de8a27] uppercase tracking-wider mb-1">
                              {pCopy.nicheLabel}
                            </span>
                            <h3 className="font-brand font-black text-lg sm:text-xl text-white leading-snug drop-shadow">
                              {pCopy.name}
                            </h3>
                            <p className="mt-1.5 text-xs sm:text-sm text-stone-200/90 line-clamp-2 leading-relaxed">
                              {pCopy.tagline}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setActiveProduct(product)}
                          className="mt-3 w-full py-2.5 px-4 rounded-xl bg-white hover:bg-[#412213] text-[#412213] hover:text-[#de8a27] border border-stone-300 hover:border-[#412213] font-brand font-black text-xs uppercase tracking-wider transition-colors shadow-2xs flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <span>{t.nossosProdutosPage.readMoreBtn}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>

                        {product.demoUrl && (
                          <button
                            type="button"
                            onClick={() => {
                              setSimViewport(product.id === 'easy-kioski-pos' ? 'desktop' : 'mobile');
                              setSimulationProduct(product);
                            }}
                            className="mt-2 w-full py-2.5 px-4 rounded-xl bg-[#412213] hover:bg-[#de8a27] text-[#de8a27] hover:text-white border border-[#412213] hover:border-[#de8a27] font-brand font-black text-xs uppercase tracking-wider transition-colors shadow-2xs flex items-center justify-center gap-2 cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            <span>{t.nossosProdutosPage.trySimulationBtn}</span>
                          </button>
                        )}

                        {product.externalUrl && (
                          <a
                            href={product.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 w-full py-2.5 px-4 rounded-xl bg-[#412213] hover:bg-[#de8a27] text-[#de8a27] hover:text-white border border-[#412213] hover:border-[#de8a27] font-brand font-black text-xs uppercase tracking-wider transition-colors shadow-2xs flex items-center justify-center gap-2 cursor-pointer"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>{pCopy.externalUrlLabel || t.nossosProdutosPage.openExternalTabBtn}</span>
                          </a>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Product Details Modal */}
      {activeProduct && (() => {
        const pCopy = activeProduct.copy[language] || activeProduct.copy.PT;
        const IconComp = PRODUCT_ICONS[activeProduct.iconKey];
        const whatsappHref = `${BRAND_INFO.whatsapp}?text=${encodeURIComponent(
          `${t.nossosProdutosPage.whatsappProductPrefix} ${pCopy.name}!`
        )}`;

        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/70 backdrop-blur-xs animate-in fade-in"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-detail-title"
          >
            <div className="relative w-full max-w-3xl max-h-[92vh] flex flex-col bg-white rounded-2xl shadow-2xl border border-amber-200 overflow-hidden text-stone-900 animate-in zoom-in-95">
              {/* Top Visual Header */}
              <div className="relative h-44 sm:h-52 bg-stone-900 shrink-0 overflow-hidden">
                <img
                  src={activeProduct.imageUrl}
                  alt={pCopy.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1f0f08] via-[#1f0f08]/60 to-black/40" />

                <button
                  type="button"
                  onClick={() => setActiveProduct(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/45 hover:bg-black/70 text-white transition cursor-pointer"
                  aria-label={t.nossosProdutosPage.closeBtn}
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-5 right-5 flex items-end gap-3.5 text-white">
                  <div className="p-2.5 rounded-xl bg-[#241108]/90 border border-[#de8a27]/50 shrink-0">
                    <IconComp className="w-6 h-6 text-[#de8a27]" />
                  </div>
                  <div>
                    <span className="block font-brand font-black text-xs text-[#de8a27] uppercase tracking-wider">
                      {pCopy.nicheLabel} · {pCopy.badgeText}
                    </span>
                    <h3
                      id="product-detail-title"
                      className="font-brand font-black text-xl sm:text-2xl text-white leading-tight drop-shadow"
                    >
                      {pCopy.name}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Scrollable Details Body */}
              <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
                {/* Summary Headline & Overview */}
                <div>
                  <h4 className="font-brand font-black text-lg sm:text-xl text-[#412213] leading-snug mb-2">
                    {pCopy.summaryTitle}
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed whitespace-pre-line">
                    {pCopy.description}
                  </p>
                </div>

                {/* Optional Reflective Pain Question Block (e.g. Easy Booking / Easy Travel Guide) */}
                {pCopy.painQuestion && (
                  <div className="p-4 sm:p-5 rounded-xl bg-[#faf5ec] border border-amber-200/80 space-y-2.5">
                    <p className="font-brand font-bold text-sm sm:text-base text-[#412213] leading-snug">
                      {pCopy.painQuestion.title}
                    </p>
                    <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                      {pCopy.painQuestion.body}
                    </p>
                    {pCopy.painQuestion.tags && pCopy.painQuestion.tags.length > 0 && (
                      <div className="pt-1 text-xs font-brand font-bold text-[#9a5912] tracking-wide">
                        {pCopy.painQuestion.tags.join('  ·  ')}
                      </div>
                    )}
                  </div>
                )}

                {/* Core Capabilities Checklist */}
                <div className="p-4 sm:p-5 rounded-xl bg-[#faf5ec] border border-stone-200 space-y-2.5">
                  <span className="block font-brand font-black text-xs uppercase tracking-wider text-[#412213]">
                    {t.nossosProdutosPage.highlightsLabel}
                  </span>
                  <ul className="space-y-2">
                    {pCopy.details.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700">
                        <Check className="w-4 h-4 text-[#de8a27] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Highlight Callout Strip (e.g. 100% Offline / 24/7 Availability / Zero Commission) */}
                {pCopy.highlightCallout && (
                  <div className="p-4 sm:p-5 rounded-xl bg-[#2a150c] text-white border border-[#de8a27]/40 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
                    <span className="font-brand font-black text-sm sm:text-base text-[#de8a27] shrink-0 sm:max-w-[200px] leading-tight">
                      {pCopy.highlightCallout.title}
                    </span>
                    <span className="text-xs sm:text-sm text-amber-50/90 leading-relaxed">
                      {pCopy.highlightCallout.subtitle}
                    </span>
                  </div>
                )}

                {/* Optional Before/After Comparison (e.g. Easy Travel Guide) */}
                {pCopy.comparison && (
                  <div className="space-y-3">
                    <h5 className="font-brand font-black text-sm sm:text-base text-[#412213]">
                      {pCopy.comparison.heading}
                    </h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Traditional Way */}
                      <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 flex flex-col justify-between space-y-3">
                        <div>
                          <div className="flex items-start gap-2.5 mb-3">
                            <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                            <div>
                              <span className="block font-brand font-black text-xs sm:text-sm text-stone-900">
                                {pCopy.comparison.beforeTitle}
                              </span>
                              <span className="block text-[11px] font-bold text-rose-700">
                                {pCopy.comparison.beforeSubtitle}
                              </span>
                            </div>
                          </div>
                          <ul className="space-y-2">
                            {pCopy.comparison.beforePoints.map((pt) => (
                              <li key={pt} className="flex items-start gap-2 text-xs text-stone-600 leading-relaxed">
                                <AlertCircle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <p className="pt-2 border-t border-stone-200 text-[11px] text-stone-500 italic">
                          <strong className="not-italic font-bold text-stone-700 mr-1">
                            {t.nossosProdutosPage.resultLabel}
                          </strong>
                          {pCopy.comparison.beforeResult}
                        </p>
                      </div>

                      {/* Easy Travel Guide Hub */}
                      <div className="p-4 rounded-xl bg-[#2a150c] text-white border border-[#de8a27]/40 flex flex-col justify-between space-y-3">
                        <div>
                          <div className="flex items-start gap-2.5 mb-3">
                            <Check className="w-4 h-4 text-[#de8a27] shrink-0 mt-0.5" />
                            <div>
                              <span className="block font-brand font-black text-xs sm:text-sm text-white">
                                {pCopy.comparison.afterTitle}
                              </span>
                              <span className="block text-[11px] font-bold text-[#de8a27]">
                                {pCopy.comparison.afterSubtitle}
                              </span>
                            </div>
                          </div>
                          <ul className="space-y-2">
                            {pCopy.comparison.afterPoints.map((pt) => (
                              <li key={pt} className="flex items-start gap-2 text-xs text-amber-50/90 leading-relaxed">
                                <Check className="w-3.5 h-3.5 text-[#de8a27] shrink-0 mt-0.5" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <p className="pt-2 border-t border-white/10 text-[11px] text-amber-200/90">
                          <strong className="font-bold text-[#de8a27] mr-1">
                            {t.nossosProdutosPage.resultLabel}
                          </strong>
                          {pCopy.comparison.afterResult}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Optional On-Demand Pricing Note (e.g. Easy Travel Guide) */}
                {pCopy.pricingModelNote && (
                  <div className="p-4 sm:p-5 rounded-xl bg-amber-50/80 border border-amber-200 space-y-1.5">
                    <span className="block font-brand font-black text-[11px] uppercase tracking-wider text-[#9a5912]">
                      {pCopy.pricingModelNote.label}
                    </span>
                    <p className="font-brand font-black text-sm sm:text-base text-[#412213]">
                      {pCopy.pricingModelNote.title}
                    </p>
                    <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                      {pCopy.pricingModelNote.body}
                    </p>
                  </div>
                )}

                {/* Practical Examples Section */}
                {pCopy.practicalExamples && pCopy.practicalExamples.length > 0 && (
                  <div className="space-y-3">
                    <div>
                      <span className="block font-brand font-black text-[11px] uppercase tracking-wider text-[#de8a27]">
                        {t.nossosProdutosPage.practicalExamplesLabel}
                      </span>
                      <h5 className="font-brand font-black text-sm sm:text-base text-[#412213] mt-0.5">
                        {pCopy.practicalExamplesTitle}
                      </h5>
                    </div>
                    <div className="space-y-2.5">
                      {pCopy.practicalExamples.map((example, idx) => (
                        <div
                          key={example.title}
                          className="p-4 rounded-xl bg-white border border-stone-200 space-y-1"
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-brand font-black text-xs text-[#de8a27] tabular-nums">
                              0{idx + 1}.
                            </span>
                            <h6 className="font-brand font-black text-xs sm:text-sm text-[#412213]">
                              {example.title}
                            </h6>
                          </div>
                          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                            {example.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Ideal For Strip */}
                <div className="text-xs sm:text-sm text-stone-700 bg-stone-50 p-3.5 rounded-xl border border-stone-200">
                  <strong className="font-brand text-[#412213] uppercase text-xs tracking-wider mr-1.5">
                    {t.nossosProdutosPage.idealForLabel}
                  </strong>
                  <span>{pCopy.idealFor}</span>
                </div>
              </div>

              {/* Action Footer */}
              <div className="px-6 py-4 bg-[#faf5ec] border-t border-stone-200 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => handleAcquire(activeProduct)}
                  className="flex-1 min-w-[180px] px-6 py-3 rounded-xl bg-[#de8a27] hover:bg-[#c9781b] text-white font-brand font-black text-xs sm:text-sm uppercase tracking-wider shadow-md transition cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>{t.nossosProdutosPage.acquireBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {activeProduct.demoUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      const target = activeProduct;
                      setActiveProduct(null);
                      setSimViewport(target.id === 'easy-kioski-pos' ? 'desktop' : 'mobile');
                      setSimulationProduct(target);
                    }}
                    className="flex-1 min-w-[180px] px-5 py-3 rounded-xl bg-[#412213] hover:bg-[#2a150c] text-[#de8a27] font-brand font-black text-xs sm:text-sm uppercase tracking-wider shadow-md transition cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>{t.nossosProdutosPage.trySimulationBtn}</span>
                  </button>
                )}

                {activeProduct.externalUrl && (
                  <a
                    href={activeProduct.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[200px] px-5 py-3 rounded-xl bg-[#2a150c] hover:bg-[#412213] text-[#de8a27] font-brand font-black text-xs sm:text-sm uppercase tracking-wider shadow-md transition flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>{pCopy.externalUrlLabel || t.nossosProdutosPage.openExternalTabBtn}</span>
                  </a>
                )}

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[180px] px-5 py-3 rounded-xl border-2 border-[#412213] text-[#412213] hover:bg-[#412213] hover:text-white font-brand font-black text-xs sm:text-sm uppercase tracking-wider transition flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.nossosProdutosPage.whatsappBtn}</span>
                </a>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Embedded Interactive App Simulation Modal */}
      {simulationProduct && simulationProduct.demoUrl && (() => {
        const sCopy = simulationProduct.copy[language] || simulationProduct.copy.PT;
        const IconComp = PRODUCT_ICONS[simulationProduct.iconKey];

        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in"
            role="dialog"
            aria-modal="true"
            aria-labelledby="simulation-modal-title"
          >
            <div className="relative w-full max-w-6xl h-[92vh] flex flex-col bg-[#1a0d07] rounded-2xl shadow-2xl border border-[#de8a27]/40 overflow-hidden text-white animate-in zoom-in-95">
              {/* Simulation Header Bar */}
              <div className="px-4 sm:px-6 py-3.5 bg-[#241108] border-b border-white/10 flex flex-wrap items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#1a0d07] border border-[#de8a27]/40 shrink-0">
                    <IconComp className="w-5 h-5 text-[#de8a27]" />
                  </div>
                  <div>
                    <span className="block font-brand font-black text-[10px] uppercase tracking-widest text-[#de8a27]">
                      {t.nossosProdutosPage.simulationModalBadge}
                    </span>
                    <h3
                      id="simulation-modal-title"
                      className="font-brand font-black text-sm sm:text-lg text-white leading-tight"
                    >
                      {sCopy.name}
                    </h3>
                  </div>
                </div>

                {/* Viewport Switcher + External Tab + Close */}
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="hidden sm:flex items-center bg-[#140904] p-1 rounded-lg border border-white/10">
                    <button
                      type="button"
                      onClick={() => setSimViewport('mobile')}
                      className={`px-3 py-1.5 rounded-md text-[11px] font-brand font-bold uppercase tracking-wider transition flex items-center gap-1.5 cursor-pointer ${
                        simViewport === 'mobile'
                          ? 'bg-[#de8a27] text-white'
                          : 'text-stone-300 hover:text-white'
                      }`}
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>{t.nossosProdutosPage.mobileViewLabel}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSimViewport('desktop')}
                      className={`px-3 py-1.5 rounded-md text-[11px] font-brand font-bold uppercase tracking-wider transition flex items-center gap-1.5 cursor-pointer ${
                        simViewport === 'desktop'
                          ? 'bg-[#de8a27] text-white'
                          : 'text-stone-300 hover:text-white'
                      }`}
                    >
                      <Tablet className="w-3.5 h-3.5" />
                      <span>{t.nossosProdutosPage.tabletViewLabel}</span>
                    </button>
                  </div>

                  <a
                    href={simulationProduct.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-amber-100 text-xs font-brand font-bold uppercase tracking-wider transition flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span className="hidden md:inline">{t.nossosProdutosPage.openExternalTabBtn}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSimulationProduct(null)}
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
                    aria-label={t.nossosProdutosPage.closeBtn}
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Embedded Viewport Container */}
              <div className="flex-1 bg-[#140a05] p-3 sm:p-5 flex items-center justify-center overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 bg-white overflow-hidden shadow-2xl ${
                    simViewport === 'mobile'
                      ? 'w-full max-w-[400px] rounded-[28px] border-[6px] border-[#2e180e]'
                      : 'w-full max-w-5xl rounded-xl border border-white/15'
                  }`}
                >
                  <iframe
                    src={simulationProduct.demoUrl}
                    title={sCopy.name}
                    className="w-full h-full border-0 bg-white"
                    loading="lazy"
                    allow="fullscreen"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  />
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
