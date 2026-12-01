import React, { useEffect } from 'react';
import { BrushStrokeUnderline, EasyByzLightbulbIcon } from './common/Doodles';
import { ArrowLeft, Quote, Camera } from 'lucide-react';
import { PageView } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_INFO, BRAND_MEDIA } from '../data/mockData';

interface SobrePageProps {
  onNavigate: (page: PageView) => void;
}

export const SobrePage: React.FC<SobrePageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="relative min-h-screen pt-8 sm:pt-12 md:pt-14 pb-20 overflow-hidden select-none">
      
      {/* Warm blurred studio background */}
      <div
        className="fixed inset-0 bg-cover bg-center -z-10 filter blur-[4px] scale-105"
        style={{
          backgroundImage: `url(${BRAND_MEDIA.heroGlobalBusiness})`,
        }}
      />
      <div className="fixed inset-0 bg-amber-950/65 mix-blend-multiply -z-10" />
      <div className="fixed inset-0 bg-black/45 -z-10" />

      {/* Main Content Area */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Navigation Breadcrumb / Back button */}
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 text-white hover:bg-black/80 backdrop-blur-sm text-sm font-semibold transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.nav.backToHome}</span>
          </button>

          <span className="text-xs uppercase font-extrabold tracking-widest text-amber-300 drop-shadow">
            {t.nav.ourStory}
          </span>
        </div>

        {/* Two-Column Card Layout */}
        <div className="flex flex-col lg:flex-row items-stretch justify-center gap-0 max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl bg-white">
          
          {/* LEFT COLUMN: Easy Byz Creator Studio Visual */}
          <div className="relative w-full lg:w-[42%] min-h-[380px] lg:min-h-[640px] bg-stone-900 overflow-hidden flex flex-col justify-between p-6 sm:p-8">
            <img
              src={BRAND_MEDIA.heroCustomSoftware}
              alt="Easy Byz Creator Studio"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/40" />

            {/* Top: Exact logo lightbulb mark in single white color */}
            <div className="relative z-10 self-start">
              <EasyByzLightbulbIcon
                className="w-8 h-12 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]"
                color="#ffffff"
              />
            </div>

            {/* Bottom: Global Markets Highlight */}
            <div className="relative z-10 text-white">
              <span className="block font-brand font-black text-3xl sm:text-4xl text-amber-300 uppercase tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                {t.sobrePage.sinceText}
              </span>
              <p className="text-xs sm:text-sm text-stone-200 mt-1 drop-shadow">
                {t.sobrePage.sinceSub}
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: Story & Content */}
          <div className="w-full lg:w-[58%] bg-white p-6 sm:p-10 md:p-12 flex flex-col justify-between">
            
            <div>
              {/* Subtitle */}
              <span className="inline-block text-xs sm:text-sm font-brand font-black text-[#de8a27] uppercase tracking-wider mb-1">
                {t.sobrePage.subtitle}
              </span>

              {/* Main Title */}
              <h1 className="font-script text-4xl sm:text-5xl md:text-6xl text-[#412213] leading-tight">
                {t.sobrePage.title}
              </h1>

              {/* Brush stroke underline */}
              <div className="mt-2 mb-6">
                <BrushStrokeUnderline className="w-28 sm:w-36 h-2.5" color="#412213" />
              </div>

              {/* Intro highlight */}
              <p className="text-stone-800 text-sm sm:text-base font-semibold leading-relaxed mb-4">
                {t.sobrePage.intro}
              </p>

              {/* Story */}
              <div className="space-y-3.5 text-stone-600 text-xs sm:text-sm leading-relaxed font-normal">
                <p>{t.sobrePage.creatorP1}</p>

                {/* Quote Block */}
                <div className="relative my-4 p-4 rounded-xl bg-amber-50/80 border border-[#de8a27]/30 text-stone-800 italic font-medium">
                  <Quote className="w-5 h-5 text-[#de8a27] mb-1 opacity-70" />
                  <p>{t.sobrePage.quote}</p>
                </div>

                <p>{t.sobrePage.creatorP2}</p>
              </div>

              {/* Pillars Section */}
              <div className="mt-8 pt-6 border-t border-stone-200">
                <h2 className="font-brand font-black text-sm sm:text-base text-[#412213] uppercase tracking-wider mb-4 flex items-center gap-2.5">
                  <EasyByzLightbulbIcon className="w-5 h-7 shrink-0" color="#de8a27" />
                  <span>{t.sobrePage.pillarsHeading}</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {t.sobrePage.pillars.map((p) => {
                    return (
                      <div
                        key={p.pilar}
                        className="p-3.5 rounded-xl bg-[#fbf8f3] border border-amber-900/10 hover:border-[#de8a27]/30 transition-all flex items-start gap-3"
                      >
                        <div className="w-9 h-10 p-1.5 rounded-lg shrink-0 bg-amber-100/75 flex items-center justify-center">
                          <EasyByzLightbulbIcon className="w-full h-full" color="#de8a27" />
                        </div>
                        <div>
                          <h3 className="font-brand font-extrabold text-xs sm:text-sm text-[#412213]">
                            {p.pilar}
                          </h3>
                          <p className="text-[11px] sm:text-xs text-stone-600 leading-snug mt-0.5">
                            {p.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-8 pt-6 border-t border-stone-100 flex flex-wrap items-center gap-4">
              <button
                id="sobre-conhecer-produtos-btn"
                onClick={() => onNavigate('produtos')}
                className="px-6 py-2.5 rounded-full bg-[#de8a27] hover:bg-[#c9781b] text-white font-brand font-black text-xs sm:text-sm tracking-wider uppercase shadow-md hover:shadow-lg transition cursor-pointer"
              >
                {t.sobrePage.btnProducts}
              </button>

              <button
                onClick={() => onNavigate('home')}
                className="px-6 py-2.5 rounded-full border border-stone-300 hover:bg-stone-50 text-stone-700 font-brand font-bold text-xs sm:text-sm tracking-wider uppercase transition cursor-pointer"
              >
                {t.sobrePage.btnBack}
              </button>
            </div>

          </div>

        </div>

        {/* Founder Section (Pati) */}
        <section
          id="sobre-fundadora-section"
          className="mt-8 sm:mt-10 max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl bg-white flex flex-col lg:flex-row items-stretch"
        >
          {/* Left: Pati Portrait */}
          <div className="relative w-full lg:w-[38%] min-h-[420px] lg:min-h-[600px] bg-gradient-to-br from-[#2d160c] via-[#412213] to-[#201009] flex flex-col justify-between overflow-hidden">
            {BRAND_INFO.founderImageUrl ? (
              <>
                <img
                  src={BRAND_INFO.founderImageUrl}
                  alt={t.sobrePage.founderSection.name}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                <div className="relative z-10 p-6 sm:p-7 self-start">
                  <EasyByzLightbulbIcon
                    className="w-7 h-10 drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
                    color="#ffffff"
                  />
                </div>
                <div className="relative z-10 mt-auto p-6 sm:p-8 text-white">
                  <span className="block font-script text-3xl sm:text-4xl text-amber-300 drop-shadow">
                    {t.sobrePage.founderSection.name}
                  </span>
                  <p className="font-brand font-bold text-xs sm:text-sm text-stone-200 uppercase tracking-wider mt-1 drop-shadow">
                    {t.sobrePage.founderSection.role}
                  </p>
                </div>
              </>
            ) : (
              <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-full max-w-[240px] aspect-[4/5] rounded-2xl border-2 border-dashed border-[#de8a27]/55 bg-black/20 flex flex-col items-center justify-center px-5 py-6">
                  <div className="w-16 h-16 rounded-full bg-[#de8a27]/15 border border-[#de8a27]/40 flex items-center justify-center mb-4">
                    <Camera className="w-7 h-7 text-[#de8a27]" />
                  </div>
                  <EasyByzLightbulbIcon className="w-6 h-9 mb-2.5" color="#ffffff" />
                  <p className="font-brand font-extrabold text-xs sm:text-sm text-white tracking-wide uppercase">
                    {t.sobrePage.founderSection.photoLabel}
                  </p>
                  <p className="text-[11px] sm:text-xs text-amber-200/80 mt-1.5 leading-snug">
                    {t.sobrePage.founderSection.photoSub}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right: Quote beside photo + Leadership & Purpose story */}
          <div className="w-full lg:w-[62%] bg-white p-6 sm:p-10 md:p-12 flex flex-col justify-center">
            <span className="inline-block text-xs sm:text-sm font-brand font-black text-[#de8a27] uppercase tracking-wider mb-1">
              {t.sobrePage.founderSection.eyebrow}
            </span>

            <h2 className="font-script text-3xl sm:text-4xl md:text-[42px] text-[#412213] leading-tight">
              {t.sobrePage.founderSection.title}
            </h2>

            <div className="mt-2 mb-5">
              <BrushStrokeUnderline className="w-28 sm:w-32 h-2.5" color="#412213" />
            </div>

            {/* Quote placed right alongside Pati's portrait */}
            <div className="relative mb-5 p-4 rounded-xl bg-amber-50/80 border border-[#de8a27]/30 text-stone-800 italic font-medium text-xs sm:text-sm leading-relaxed">
              <Quote className="w-5 h-5 text-[#de8a27] mb-1 opacity-70" />
              <p>"{t.sobrePage.founderSection.quote}"</p>
            </div>

            <div className="space-y-3.5 text-stone-600 text-xs sm:text-sm leading-relaxed font-normal">
              <p>{t.sobrePage.founderSection.p1}</p>
              <p>{t.sobrePage.founderSection.p2}</p>
              <p>{t.sobrePage.founderSection.p3}</p>
            </div>

            <div className="mt-6 pt-5 border-t border-stone-100 flex items-center gap-3">
              <EasyByzLightbulbIcon className="w-5 h-8 shrink-0" color="#de8a27" />
              <div>
                <span className="block font-brand font-black text-sm text-[#412213]">
                  {t.sobrePage.founderSection.name}
                </span>
                <span className="block text-xs text-stone-500 font-medium">
                  {t.sobrePage.founderSection.role}
                </span>
              </div>
            </div>
          </div>
        </section>

      </div>

    </div>
  );
};
