import React from 'react';
import { BrandLogo } from './common/BrandLogo';
import { BRAND_INFO } from '../data/mockData';
import { PageView } from '../types';
import { Globe, Mail, Instagram, Facebook, MessageCircle, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate: (page: PageView) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { language, t } = useLanguage();

  const whatsappGreetings = {
    PT: 'Oi Pati, estava navegando no site da Easy Byz Creator e gostaria de saber mais sobre as soluções para o meu negócio!',
    EN: 'Hi Pati, I was browsing the Easy Byz Creator website and would like to know more about custom solutions for my business!',
    ES: 'Hola Pati, estaba navegando por el sitio web de Easy Byz Creator y me gustaría saber más sobre las soluciones para mi negocio!',
  };
  const whatsappHref = `${BRAND_INFO.whatsapp}?text=${encodeURIComponent(whatsappGreetings[language] || whatsappGreetings.PT)}`;

  return (
    <footer className="w-full bg-stone-950 text-stone-300 py-12 border-t border-white/10 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10 items-center md:items-start text-center md:text-left">
          
          {/* Brand Info - all-white transparent logo */}
          <div className="md:col-span-1 flex flex-col items-center md:items-start">
            <BrandLogo size="md" whiteOnDark={true} onClick={() => onNavigate('home')} />
            <div className="mt-3 text-xs leading-relaxed max-w-xs text-stone-300">
              <p className="font-brand font-bold text-amber-200/90 mb-1">
                {t.footer.sloganTitle}
              </p>
              <p className="text-stone-400">
                {t.footer.sloganDesc}
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-1">
            <h4 className="font-brand font-black text-xs uppercase tracking-wider text-[#de8a27] mb-3">
              {t.footer.navigation}
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-stone-300">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#de8a27] transition cursor-pointer"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('sobre')}
                  className="hover:text-[#de8a27] transition cursor-pointer"
                >
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('produtos')}
                  className="hover:text-[#de8a27] transition cursor-pointer"
                >
                  {t.nav.products}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('nossos-produtos')}
                  className="hover:text-[#de8a27] transition cursor-pointer"
                >
                  {t.nav.nossosProdutos}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('brand-print')}
                  className="hover:text-[#de8a27] transition cursor-pointer"
                >
                  {t.nav.brandPrint}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contato')}
                  className="hover:text-[#de8a27] transition cursor-pointer"
                >
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Institutional / Quote & Global Reach */}
          <div className="md:col-span-1">
            <h4 className="font-brand font-black text-xs uppercase tracking-wider text-[#de8a27] mb-3">
              {t.modals.partnerTitle}
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-stone-300">
              <li>
                <button
                  onClick={() => onNavigate('parceiro')}
                  className="hover:text-[#de8a27] transition cursor-pointer"
                >
                  {t.nav.partner}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('onde-encontrar')}
                  className="hover:text-[#de8a27] transition cursor-pointer"
                >
                  {t.nav.whereToFind}
                </button>
              </li>
            </ul>
          </div>

          {/* Social & Global Presence */}
          <div className="md:col-span-1 flex flex-col items-center md:items-start">
            <h4 className="font-brand font-black text-xs uppercase tracking-wider text-[#de8a27] mb-3">
              {t.footer.social}
            </h4>
            <div className="flex items-center gap-2.5 mb-4">
              <a
                href={BRAND_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-stone-900 text-stone-300 hover:text-[#de8a27] hover:bg-stone-800 transition"
                aria-label="Instagram"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BRAND_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-stone-900 text-stone-300 hover:text-[#de8a27] hover:bg-stone-800 transition"
                aria-label="Facebook"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-stone-900 text-stone-300 hover:text-[#de8a27] hover:bg-stone-800 transition"
                aria-label="WhatsApp"
                title={BRAND_INFO.phone}
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="p-2 rounded-full bg-stone-900 text-stone-300 hover:text-[#de8a27] hover:bg-stone-800 transition"
                aria-label="Email"
                title={BRAND_INFO.email}
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={BRAND_INFO.website}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-stone-900 text-stone-300 hover:text-[#de8a27] hover:bg-stone-800 transition"
                aria-label="Website"
                title="links-easybyzcreator.vercel.app"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
            <div className="text-[11px] text-stone-400 space-y-0.5">
              <p className="font-bold text-[#de8a27] tracking-wider uppercase text-[10px]">
                {t.footer.distributedBy}
              </p>
              <p className="font-semibold text-stone-200">{BRAND_INFO.name}</p>
              <p>{BRAND_INFO.city}</p>
              <p className="text-stone-400">{BRAND_INFO.email}</p>
            </div>
          </div>

        </div>

        {/* Bottom Legal bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-400 gap-3">
          <p>© {new Date().getFullYear()} {BRAND_INFO.name}. {t.footer.rights}</p>

          <p className="flex items-center gap-1 text-stone-400">
            {t.footer.madeWithLove} <Heart className="w-3 h-3 text-[#de8a27] fill-[#de8a27] inline" />
          </p>
        </div>

      </div>
    </footer>
  );
};
