import React from 'react';
import { X, Globe, MapPin, Laptop } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DiagnosticQuoteModal } from './DiagnosticQuoteModal';

interface InfoModalsProps {
  activeModal: 'parceiro' | 'onde-encontrar' | null;
  onClose: () => void;
  onSwitchModal?: (modal: 'parceiro' | 'onde-encontrar') => void;
}

export const InfoModals: React.FC<InfoModalsProps> = ({ activeModal, onClose, onSwitchModal }) => {
  const { t } = useLanguage();

  if (!activeModal) return null;

  if (activeModal === 'parceiro') {
    return <DiagnosticQuoteModal onClose={onClose} />;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-amber-200 overflow-hidden text-stone-900 animate-in zoom-in-95">
        
        <div className="bg-gradient-to-r from-[#412213] via-[#4d2817] to-[#2e170d] p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-black/30 hover:bg-black/50 text-white transition cursor-pointer"
            aria-label={t.modals.close}
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <Globe className="w-8 h-8 text-[#de8a27]" />
            <div>
              <h3 className="font-brand font-black text-xl uppercase tracking-wide text-[#de8a27]">
                {t.modals.whereToFindTitle}
              </h3>
              <p className="text-xs text-amber-100/90 font-medium leading-relaxed">
                {t.modals.whereToFindSubtitle}
              </p>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              {t.modals.whereToFindText}
            </p>
                  
                  <div className="space-y-2.5 text-xs">
                    {t.modals.locations.map((loc, idx) => (
                      <div key={idx} className="p-3.5 bg-stone-50 hover:bg-amber-50/60 transition rounded-xl border border-stone-200 flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-[#de8a27] mt-0.5 flex-shrink-0" />
                        <div>
                          <strong className="text-stone-900 block font-bold text-xs sm:text-sm">
                            {loc.title}
                          </strong>
                          <span className="text-stone-600 text-xs font-medium">
                            {loc.desc}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        if (onSwitchModal) {
                          onSwitchModal('parceiro');
                        }
                      }}
                      className="w-full py-3.5 bg-[#de8a27] hover:bg-[#c9781b] text-white font-brand font-black text-xs sm:text-sm uppercase tracking-wider rounded-lg transition shadow-md cursor-pointer hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-2"
                    >
                      <Laptop className="w-4 h-4" />
                      <span>{t.modals.wantInMyStoreBtn || 'Quero uma solução para meu negócio!'}</span>
                    </button>
                  </div>
                </div>
        </div>

      </div>
    </div>
  );
};
