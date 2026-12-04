import React, { useEffect } from 'react';
import { ArrowLeft, Globe, MapPin, Laptop } from 'lucide-react';
import { PageView } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_INFO, BRAND_MEDIA } from '../data/mockData';
import { BrushStrokeUnderline, EasyByzLightbulbIcon } from './common/Doodles';

interface OndeAtendemosPageProps {
  onNavigate: (page: PageView) => void;
}

export const OndeAtendemosPage: React.FC<OndeAtendemosPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="relative min-h-screen pt-52 sm:pt-56 lg:pt-64 pb-20 overflow-hidden select-none">
      {/* Blurred Studio Background matching internal pages */}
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
        </div>

        {/* Two-Column Card Layout matching SobrePage */}
        <div className="flex flex-col lg:flex-row items-stretch justify-center gap-0 max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl bg-white">
          {/* LEFT COLUMN: Global Presence Visual */}
          <div className="relative w-full lg:w-[42%] min-h-[340px] lg:min-h-[560px] bg-stone-900 overflow-hidden flex flex-col justify-between p-6 sm:p-8">
            <img
              src={BRAND_MEDIA.heroGlobalBusiness}
              alt={t.modals.whereToFindTitle}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/30" />

            <div className="relative z-10 flex items-center gap-2 text-amber-200/90 text-xs font-semibold">
              <EasyByzLightbulbIcon className="w-8 h-12" color="#ffffff" />
            </div>

            <div className="relative z-10 text-left mt-auto">
              <div className="inline-flex items-center gap-2 text-amber-300 text-xs font-brand font-extrabold uppercase tracking-widest mb-2">
                <Globe className="w-4 h-4" />
                <span>{BRAND_INFO.name}</span>
              </div>
              <p className="font-script text-3xl sm:text-4xl text-white drop-shadow-md leading-tight">
                {t.modals.whereToFindTitle}
              </p>
              <p className="text-amber-100/85 font-brand text-xs sm:text-sm tracking-wide mt-2">
                {BRAND_INFO.city}
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: Global Markets & CTA */}
          <div className="w-full lg:w-[58%] bg-white px-6 sm:px-10 py-10 sm:py-12 text-[#412213] flex flex-col justify-between">
            <div>
              <h1 className="font-script text-4xl sm:text-5xl text-[#de8a27] leading-tight">
                {t.modals.whereToFindTitle}
              </h1>
              <div className="mt-1 mb-4">
                <BrushStrokeUnderline className="w-36 h-3" color="#de8a27" />
              </div>

              <p className="font-brand text-sm sm:text-base font-bold text-[#412213] mb-3">
                {t.modals.whereToFindSubtitle}
              </p>

              <p className="font-sans text-xs sm:text-sm text-stone-600 leading-relaxed mb-6">
                {t.modals.whereToFindText}
              </p>

              {/* 4 Global Markets */}
              <div className="space-y-3">
                {t.modals.locations.map((loc, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-[#faf5ec] hover:bg-amber-50/70 transition rounded-xl border border-stone-200 flex items-start gap-3"
                  >
                    <MapPin className="w-5 h-5 text-[#de8a27] mt-0.5 shrink-0" />
                    <div>
                      <h3 className="font-brand font-black text-xs sm:text-sm text-[#412213] uppercase tracking-wide">
                        {loc.title}
                      </h3>
                      <p className="font-sans text-xs text-stone-600 mt-1 leading-relaxed">
                        {loc.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-8 pt-6 border-t border-stone-100 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('parceiro')}
                className="px-6 py-3 rounded-lg bg-[#de8a27] hover:bg-[#c9781b] text-white font-brand font-black text-xs uppercase tracking-wider transition shadow-md cursor-pointer flex items-center gap-2"
              >
                <Laptop className="w-4 h-4" />
                <span>{t.modals.wantInMyStoreBtn || t.nav.partner}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('produtos')}
                className="px-6 py-3 rounded-lg border-2 border-[#de8a27] text-[#de8a27] hover:bg-[#de8a27] hover:text-white font-brand font-bold text-xs uppercase tracking-wider transition cursor-pointer"
              >
                {t.sobrePage.btnProducts}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
