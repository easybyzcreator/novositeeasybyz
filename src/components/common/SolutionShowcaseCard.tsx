import React from 'react';
import { ProductItem } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { Globe, Smartphone, CalendarCheck, MonitorSmartphone } from 'lucide-react';

interface SolutionShowcaseCardProps {
  product: ProductItem;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  compact?: boolean;
}

export const SolutionShowcaseCard: React.FC<SolutionShowcaseCardProps> = ({
  product,
  className = '',
  size = 'md',
  compact = false,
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
    switch (product.id) {
      case 'websites-pwa':
        return <Globe className="w-5 h-5 text-[#de8a27]" />;
      case 'cardapio-digital':
        return <Smartphone className="w-5 h-5 text-[#de8a27]" />;
      case 'agendamento':
        return <CalendarCheck className="w-5 h-5 text-[#de8a27]" />;
      case 'easy-kioski':
      default:
        return <MonitorSmartphone className="w-5 h-5 text-[#de8a27]" />;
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

      {/* Top Strip: Solution Icon & Delivery Note */}
      <div className="relative z-10 flex items-center justify-between px-3.5 pt-3.5">
        <div className="p-2 rounded-xl bg-[#241108]/90 border border-[#de8a27]/40 backdrop-blur-xs shadow-sm">
          {getIcon()}
        </div>
        {!compact && (
          <span className="text-[10px] sm:text-xs font-brand font-bold text-amber-200/95 tracking-wide uppercase drop-shadow">
            {deliveryTag}
          </span>
        )}
      </div>

      {/* Bottom Title Block */}
      <div className="relative z-10 p-3.5 sm:p-4 text-left">
        <span className="block font-brand font-black text-[11px] sm:text-xs text-[#de8a27] uppercase tracking-wider mb-1">
          {badgeLabel}
        </span>
        <h3 className="font-brand font-black text-sm sm:text-base md:text-lg text-white leading-snug line-clamp-2 drop-shadow">
          {productName}
        </h3>
        {!compact && (
          <p className="mt-1.5 text-[11px] sm:text-xs text-stone-200/90 line-clamp-2 leading-relaxed">
            {localized?.subname || product.subname}
          </p>
        )}
      </div>
    </div>
  );
};
