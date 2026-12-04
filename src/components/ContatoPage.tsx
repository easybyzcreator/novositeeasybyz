import React, { useEffect } from 'react';
import {
  ArrowLeft,
  Instagram,
  Facebook,
  MessageCircle,
  Mail,
  Globe,
  Calendar,
  ExternalLink,
  HeartHandshake,
} from 'lucide-react';
import { PageView } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_INFO, BRAND_MEDIA } from '../data/mockData';
import { BrushStrokeUnderline, EasyByzLightbulbIcon } from './common/Doodles';

interface ContatoPageProps {
  onNavigate: (page: PageView) => void;
}

export const ContatoPage: React.FC<ContatoPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const whatsappUrl = `${BRAND_INFO.whatsapp}?text=${encodeURIComponent(
    t.contatoPage.whatsappGreeting
  )}`;

  const channels = [
    {
      id: 'whatsapp',
      label: t.contatoPage.whatsappLabel,
      value: BRAND_INFO.phone,
      href: whatsappUrl,
      icon: MessageCircle,
      external: true,
    },
    {
      id: 'instagram',
      label: t.contatoPage.instagramLabel,
      value: t.contatoPage.instagramHandle,
      href: BRAND_INFO.instagram,
      icon: Instagram,
      external: true,
    },
    {
      id: 'facebook',
      label: t.contatoPage.facebookLabel,
      value: t.contatoPage.facebookHandle,
      href: BRAND_INFO.facebook,
      icon: Facebook,
      external: true,
    },
    {
      id: 'email',
      label: t.contatoPage.emailLabel,
      value: BRAND_INFO.email,
      href: `mailto:${BRAND_INFO.email}`,
      icon: Mail,
      external: false,
    },
    {
      id: 'links',
      label: t.contatoPage.linksLabel,
      value: t.contatoPage.linksSub,
      href: BRAND_INFO.website,
      icon: Globe,
      external: true,
    },
  ];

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

        {/* Two-Column Card Layout matching SobrePage & OndeAtendemosPage */}
        <div className="flex flex-col lg:flex-row items-stretch justify-center gap-0 max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl bg-white">
          {/* LEFT COLUMN: Warm Humanized Personalized Service Photograph */}
          <div className="relative w-full lg:w-[44%] min-h-[380px] lg:min-h-[600px] bg-stone-900 overflow-hidden flex flex-col justify-between p-6 sm:p-8">
            <img
              src={BRAND_MEDIA.contactHumanService}
              alt={t.contatoPage.title}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/30" />

            {/* Top Logo Icon in single white color */}
            <div className="relative z-10 self-start">
              <EasyByzLightbulbIcon
                className="w-8 h-12 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]"
                color="#ffffff"
              />
            </div>

            {/* Bottom Humanized Support Message */}
            <div className="relative z-10 text-left mt-auto">
              <div className="inline-flex items-center gap-2 text-amber-300 text-xs font-brand font-extrabold uppercase tracking-widest mb-2">
                <HeartHandshake className="w-4 h-4" />
                <span>{t.contatoPage.humanBadge}</span>
              </div>
              <p className="font-script text-3xl sm:text-4xl text-white drop-shadow-md leading-tight">
                {t.contatoPage.humanHeadline}
              </p>
              <p className="text-amber-100/90 font-brand text-xs sm:text-sm tracking-wide mt-2 leading-relaxed">
                {t.contatoPage.humanSub}
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: Social Channels & Action Buttons */}
          <div className="w-full lg:w-[56%] bg-white px-6 sm:px-10 py-10 sm:py-12 text-[#412213] flex flex-col justify-between">
            <div>
              <span className="inline-block text-xs sm:text-sm font-brand font-black text-[#de8a27] uppercase tracking-wider mb-1">
                {t.contatoPage.eyebrow}
              </span>
              <h1 className="font-script text-4xl sm:text-5xl text-[#412213] leading-tight">
                {t.contatoPage.title}
              </h1>
              <div className="mt-2 mb-4">
                <BrushStrokeUnderline className="w-32 h-2.5" color="#de8a27" />
              </div>

              <p className="font-sans text-xs sm:text-sm text-stone-600 leading-relaxed mb-6">
                {t.contatoPage.subtitle}
              </p>

              {/* Direct Social & Contact Channels */}
              <h2 className="font-brand font-black text-xs uppercase tracking-widest text-[#412213] mb-3">
                {t.contatoPage.channelsTitle}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {channels.map((ch) => {
                  const IconComp = ch.icon;
                  return (
                    <a
                      key={ch.id}
                      href={ch.href}
                      target={ch.external ? '_blank' : undefined}
                      rel={ch.external ? 'noopener noreferrer' : undefined}
                      className={`group p-3.5 rounded-xl bg-[#faf5ec] hover:bg-amber-50/80 border border-stone-200 hover:border-[#de8a27]/60 transition flex items-center gap-3 ${
                        ch.id === 'links' ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#412213] text-[#de8a27] group-hover:bg-[#de8a27] group-hover:text-white transition flex items-center justify-center shrink-0">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="block font-brand font-black text-[11px] uppercase tracking-wider text-[#de8a27]">
                          {ch.label}
                        </span>
                        <span className="block font-sans font-semibold text-xs sm:text-sm text-[#412213] truncate">
                          {ch.value}
                        </span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#de8a27] shrink-0 transition" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Highlighted Action Buttons */}
            <div className="mt-8 pt-6 border-t border-stone-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-5 py-3.5 rounded-xl bg-[#de8a27] hover:bg-[#c9781b] text-white font-brand font-black text-xs sm:text-sm uppercase tracking-wider transition shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-center"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{t.contatoPage.talkToAgentBtn}</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('parceiro')}
                className="flex-1 px-5 py-3.5 rounded-xl border-2 border-[#412213] text-[#412213] hover:bg-[#412213] hover:text-white font-brand font-black text-xs sm:text-sm uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-2 text-center"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                <span>{t.contatoPage.scheduleMeetingBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
