import React from 'react';
import { ProductItem } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { Globe, Smartphone, CalendarCheck, MonitorSmartphone } from 'lucide-react';

interface SolutionShowcaseCardProps {
  product: ProductItem;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  compact?: boolean;
  fannedMobile?: boolean;
}

export const SolutionShowcaseCard: React.FC<SolutionShowcaseCardProps> = ({
  product,
  className = '',
  size = 'md',
  compact = false,
  fannedMobile = false,
}) => {
  const { t } = useLanguage();
  const localized = t.produtosPage?.catalog?.[product.id];
  const badgeLabel = localized?.badgeLabel || product.badgeLabel;
  const productName = localized?.name || product.name;
  const deliveryTag = localized?.deliveryTag || product.deliveryTag;

  const sizeClasses = {
    sm: 'w-32 h-44 sm:w-36 sm:h-52',
    md: 'w-44 h-60 sm:w-52 sm:h-72 md:w-56 md:h-80',
    lg: 'w-full max-w-md h-80 sm:h-96 md:h-[420px]',
  };

  const getIcon = () => {
    const iconCls = fannedMobile ? 'w-3.5 h-3.5 sm:w-5 sm:h-5 text-[#de8a27]' : 'w-5 h-5 text-[#de8a27]';
    switch (product.id) {
      case 'websites-pwa':
        return <Globe className={iconCls} />;
      case 'cardapio-digital':
        return <Smartphone className={iconCls} />;
      case 'agendamento':
        return <CalendarCheck className={iconCls} />;
      case 'easy-kioski':
      default:
        return <MonitorSmartphone className={iconCls} />;
    }
  };

  return (
    <div
      className={`relative select-none overflow-hidden rounded-2xl bg-[#2a150c] border border-[#de8a27]/35 shadow-[0_14px_34px_rgba(32,16,9,0.22)] flex flex-col justify-between group ${sizeClasses[size]} ${className}`}
    >
      {/* Background photography with warm contrast scrim */}
      {product.imageUrl && (
        <img
          src={product.imageUrl}
          alt={productName}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1f0f08] via-[#2b150c]/45 to-[#1f0f08]/65" />

      {/* Top Strip: Solution Icon & Centered Delivery Note */}
      <div
        className={`relative z-10 flex items-center justify-between gap-2 ${
          fannedMobile ? 'px-2 pt-2 sm:px-3.5 sm:pt-3.5' : 'px-3.5 pt-3.5'
        }`}
      >
        <div
          className={`shrink-0 rounded-xl bg-[#241108]/90 border border-[#de8a27]/40 backdrop-blur-xs shadow-sm ${
            fannedMobile ? 'p-1.5 sm:p-2' : 'p-2'
          }`}
        >
          {getIcon()}
        </div>
        {!compact && (
          <div className="flex-1 flex items-center justify-center text-center min-w-0">
            <span
              className={`font-brand font-bold text-amber-200/95 tracking-wide uppercase drop-shadow leading-tight text-center ${
                fannedMobile ? 'text-[7px] sm:text-xs line-clamp-2' : 'text-[10px] sm:text-[11px]'
              }`}
            >
              {deliveryTag}
            </span>
          </div>
        )}
      </div>

      {/* Bottom Title Block */}
      <div
        className={`relative z-10 text-left ${
          fannedMobile ? 'p-2 sm:p-4' : 'p-3.5 sm:p-4'
        }`}
      >
        <span
          className={`block font-brand font-black text-[#de8a27] uppercase tracking-wider mb-0.5 sm:mb-1 leading-tight ${
            fannedMobile ? 'text-[7px] sm:text-xs line-clamp-1' : 'text-[11px] sm:text-xs'
          }`}
        >
          {badgeLabel}
        </span>
        <h3
          className={`font-brand font-black text-white leading-snug line-clamp-2 drop-shadow ${
            fannedMobile ? 'text-[10px] sm:text-base md:text-lg' : 'text-sm sm:text-base md:text-lg'
          }`}
        >
          {productName}
        </h3>
        {!compact && (
          <p
            className={`mt-1 sm:mt-1.5 text-stone-200/90 line-clamp-2 leading-relaxed ${
              fannedMobile ? 'hidden sm:block text-xs' : 'text-[11px] sm:text-xs'
            }`}
          >
            {localized?.subname || product.subname}
          </p>
        )}
      </div>
    </div>
  );
};
