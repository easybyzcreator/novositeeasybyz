import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { PageView } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_MEDIA } from '../data/mockData';
import { DiagnosticQuoteModal } from './DiagnosticQuoteModal';

interface OrcamentoPageProps {
  onNavigate: (page: PageView) => void;
  preselectedContext?: string | null;
}

export const OrcamentoPage: React.FC<OrcamentoPageProps> = ({
  onNavigate,
  preselectedContext,
}) => {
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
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

        {/* Full-page 4-step Intelligent Diagnostic Form */}
        <DiagnosticQuoteModal
          mode="page"
          preselectedContext={preselectedContext}
          closeButtonLabel={t.nav.backToHome}
          onClose={() => onNavigate('home')}
        />
      </div>
    </div>
  );
};
