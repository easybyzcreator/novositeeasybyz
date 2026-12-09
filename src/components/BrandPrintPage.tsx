import React, { useEffect } from 'react';
import {
  ArrowLeft,
  Check,
  ExternalLink,
  Frame,
  Layers,
  MessageCircle,
  MonitorSmartphone,
  Package,
  Palette,
  Printer,
} from 'lucide-react';
import { PageView } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_INFO, BRAND_MEDIA } from '../data/mockData';
import { BrushStrokeUnderline } from './common/Doodles';

interface BrandPrintPageProps {
  onNavigate: (page: PageView) => void;
}

// Replace `featuredImageUrl` or any entry in `projects` with another photo URL whenever ready.
const BRAND_PRINT_IMAGES: {
  featuredImageUrl: string | null;
  projects: Record<string, string | null>;
} = {
  featuredImageUrl: BRAND_MEDIA.brandPrintShowcase,
  projects: {
    'totens-pdv': BRAND_MEDIA.brandPrintProjectKiosks,
    'embalagens-papelaria': BRAND_MEDIA.brandPrintProjectPackaging,
    'ambientacao-marca': BRAND_MEDIA.brandPrintProjectInterior,
  },
};

export const BrandPrintPage: React.FC<BrandPrintPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const bp = t.brandPrintPage;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const whatsappHref = `${BRAND_INFO.whatsapp}?text=${encodeURIComponent(bp.whatsappMessage)}`;

  const valueIcons = [MonitorSmartphone, Palette, Package];
  const projectIcons = [Printer, Layers, Frame];

  return (
    <div className="relative min-h-screen bg-[#faf5ec] pb-24 overflow-hidden select-none">
      {/* Subtle Background Dots Pattern matching Easy Byz pages */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#78350f 1.5px, transparent 1.5px), radial-gradient(#b45309 1px, transparent 1px)`,
          backgroundSize: '28px 28px',
          backgroundPosition: '0 0, 14px 14px',
        }}
      />

      {/* 1. HERO HEADER BANNER */}
      <div className="relative w-full min-h-[580px] sm:min-h-[640px] lg:min-h-[720px] flex items-center justify-center pt-60 sm:pt-68 lg:pt-72 pb-20 sm:pb-28 overflow-hidden bg-stone-900">
        <img
          src={BRAND_MEDIA.heroBrandPrint}
          alt={bp.heroTitle}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/85" />

        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 text-center pt-4 sm:pt-6">
          <span className="inline-block text-[#de8a27] text-xs sm:text-sm font-brand font-black tracking-widest uppercase mb-3 sm:mb-4 whitespace-pre-line leading-relaxed">
            {bp.heroTag}
          </span>
          <h1 className="font-script text-3xl sm:text-5xl md:text-6xl text-white drop-shadow-lg leading-tight text-balance">
            {bp.heroTitle}
          </h1>
          <div className="mt-3">
            <BrushStrokeUnderline className="w-36 sm:w-52 h-3 mx-auto" color="#de8a27" />
          </div>
          <p className="mt-4 font-brand text-amber-100/90 text-sm sm:text-base md:text-lg max-w-3xl mx-auto tracking-wide leading-relaxed drop-shadow">
            {bp.heroSubtitle}
          </p>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Top Back Navigation Strip */}
        <div className="py-5 border-b border-stone-300/70 mb-10 sm:mb-12 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-800 text-xs sm:text-sm font-bold transition cursor-pointer shadow-2xs whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.nav.backToHome}</span>
          </button>
        </div>

        {/* Visual Showcase Block: Prepared Highlight Space for Main Totem / Ambience Photo */}
        <section className="mb-16 sm:mb-20">
          <div className="rounded-2xl overflow-hidden bg-white border border-stone-200 shadow-lg grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Copy */}
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center space-y-5">
              <div>
                <span className="block font-brand font-black text-xs uppercase tracking-widest text-[#de8a27] mb-2">
                  {bp.showcaseEyebrow}
                </span>
                <h2 className="font-brand font-black text-2xl sm:text-3xl text-[#412213] leading-snug">
                  {bp.showcaseTitle}
                </h2>
              </div>

              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                {bp.showcaseDescription}
              </p>

              <ul className="space-y-2.5 pt-1">
                {bp.showcasePoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700">
                    <Check className="w-4 h-4 text-[#de8a27] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Visual Slot */}
            <div
              className={`lg:col-span-6 min-h-[300px] sm:min-h-[360px] bg-[#241108] relative overflow-hidden flex items-center justify-center ${
                BRAND_PRINT_IMAGES.featuredImageUrl ? '' : 'p-6 sm:p-10'
              }`}
            >
              {BRAND_PRINT_IMAGES.featuredImageUrl ? (
                <img
                  src={BRAND_PRINT_IMAGES.featuredImageUrl}
                  alt={bp.showcaseSlotTitle}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <>
                  <div
                    className="absolute inset-0 opacity-20 pointer-events-none"
                    style={{
                      backgroundImage:
                        'radial-gradient(#de8a27 1px, transparent 1px), radial-gradient(#faf5ec 1px, transparent 1px)',
                      backgroundSize: '24px 24px',
                      backgroundPosition: '0 0, 12px 12px',
                    }}
                  />
                  <div className="relative z-10 w-full max-w-md rounded-xl border border-dashed border-[#de8a27]/45 bg-[#1b0c06]/85 p-8 text-center space-y-3">
                    <div className="w-14 h-14 mx-auto rounded-xl bg-[#2a150c] border border-[#de8a27]/40 flex items-center justify-center">
                      <MonitorSmartphone className="w-7 h-7 text-[#de8a27]" />
                    </div>
                    <h3 className="font-brand font-black text-sm sm:text-base text-white">
                      {bp.showcaseSlotTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-amber-100/75 leading-relaxed">
                      {bp.showcaseSlotSubtitle}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* 2. SEÇÃO "O QUE A GEEPRINT AGREGA AO SEU NEGÓCIO" */}
        <section className="mb-16 sm:mb-20">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="font-script text-[26px] sm:text-4xl md:text-5xl text-[#412213] leading-tight whitespace-pre-line">
              {bp.valueSectionTitle}
            </h2>
            <div className="mt-2.5">
              <BrushStrokeUnderline className="w-32 sm:w-44 h-2.5 mx-auto" color="#de8a27" />
            </div>
            <p className="mt-3 text-sm sm:text-base text-stone-600">
              {bp.valueSectionSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            {bp.valueCards.map((card, idx) => {
              const IconComp = valueIcons[idx] || Layers;
              return (
                <div
                  key={card.title}
                  className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-7 shadow-sm flex flex-col justify-between hover:border-[#de8a27]/60 transition-colors"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#faf5ec] border border-amber-200/80 flex items-center justify-center mb-5">
                      <IconComp className="w-6 h-6 text-[#de8a27]" />
                    </div>
                    <h3 className="font-brand font-black text-base sm:text-lg text-[#412213] leading-snug mb-2.5">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. SEÇÃO "PROJETOS & APLICAÇÕES" */}
        <section className="mb-16 sm:mb-20">
          <div className="mb-8 border-b border-stone-300/70 pb-4">
            <h2 className="font-script text-3xl sm:text-4xl md:text-5xl text-[#412213] leading-tight">
              {bp.projectsSectionTitle}
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-stone-600 max-w-3xl">
              {bp.projectsSectionSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {bp.projects.map((project, idx) => {
              const IconComp = projectIcons[idx] || Frame;
              const photoSrc = project.imageUrl || BRAND_PRINT_IMAGES.projects[project.id];

              return (
                <article
                  key={project.id}
                  className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm flex flex-col"
                >
                  {/* Proportional 4:3 Media Frame */}
                  <div
                    className={`aspect-[4/3] w-full bg-[#241108] relative overflow-hidden flex items-center justify-center ${
                      photoSrc ? '' : 'p-6'
                    }`}
                  >
                    {photoSrc ? (
                      <img
                        src={photoSrc}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full rounded-xl border border-dashed border-[#de8a27]/40 bg-[#1c0d07]/85 flex flex-col items-center justify-center text-center p-4 space-y-2.5">
                        <div className="p-2.5 rounded-lg bg-[#2a150c] border border-[#de8a27]/35">
                          <IconComp className="w-6 h-6 text-[#de8a27]" />
                        </div>
                        <span className="text-[11px] font-brand font-bold uppercase tracking-wider text-amber-200/80">
                          {bp.projectSlotLabel}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Text */}
                  <div className="p-6 flex-1 flex flex-col">
                    <span className="font-brand font-black text-xs text-[#de8a27] tabular-nums mb-1">
                      0{idx + 1}.
                    </span>
                    <h3 className="font-brand font-black text-base sm:text-lg text-[#412213] leading-snug mb-2">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 4. BLOCO DE CONVERSÃO (CTA FINAL) */}
        <section className="rounded-2xl bg-[#2a150c] text-white border border-[#de8a27]/40 px-6 sm:px-12 py-12 sm:py-14 text-center shadow-xl">
          <div className="max-w-3xl mx-auto space-y-5">
            <h2 className="font-script text-3xl sm:text-5xl text-white leading-tight text-balance">
              {bp.ctaTitle}
            </h2>
            <p className="text-sm sm:text-base text-amber-100/85 max-w-2xl mx-auto leading-relaxed">
              {bp.ctaSubtitle}
            </p>

            <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 max-w-xl mx-auto">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-6 py-3.5 rounded-xl bg-[#de8a27] hover:bg-[#c9781b] text-white font-brand font-black text-xs sm:text-sm uppercase tracking-wider shadow-md transition flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{bp.ctaPrimaryBtn}</span>
              </a>

              <a
                href={BRAND_INFO.geeprintUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-6 py-3.5 rounded-xl border-2 border-amber-200/70 text-amber-100 hover:bg-white hover:text-[#412213] hover:border-white font-brand font-black text-xs sm:text-sm uppercase tracking-wider transition flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>{bp.ctaSecondaryBtn}</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
