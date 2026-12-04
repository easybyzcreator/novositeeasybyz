import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BrushStrokeUnderline } from './common/Doodles';

interface GoogleReviewItem {
  id: string;
  author: string;
  text: string;
}

const GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    id: 'valacios',
    author: 'Valacio’s Sweets Party & Bites',
    text: 'Quero expressar minha gratidão à Paty, da easyByz, pelo trabalho realizado na criação do site da minha empresa, Valacio’s Sweets & Bites. Como empreendedora, sei o quanto é importante ter uma presença digital profissional que transmita credibilidade e represente a verdadeira essência do nosso negócio. A Paty é uma profissional que merece ser reconhecida pelo seu trabalho. Recomendo a EasyByz a todos os empreendedores que desejam fortalecer sua marca, conquistar novos clientes e levar seus negócios a outro nível. Investir em um site profissional não é simplesmente ter uma página na internet, é investir no crescimento e no futuro da sua empresa. Paty, muito obrigada por fazer parte da história e do crescimento da minha empresa. Desejo que muitos outros empreendedores tenham a oportunidade de conhecer o seu trabalho. Recomendo de coração! ❤️',
  },
  {
    id: 'tania-jardim',
    author: 'Tania Jardim (Grão & Sabor)',
    text: 'A Paty, da EasyByz, fez um trabalho excelente com o cardápio digital da Grão & Sabor! Ela ouviu o que eu precisava, teve atenção aos detalhes e deixou o cardápio com a cara da nossa marca. Ficou bonito, bem organizado e fácil de usar, o que ajuda muito nossos clientes na hora de fazer o pedido. Agradeço pelo carinho e pela atenção, Paty. Recomendo de coração! 💚',
  },
  {
    id: 'sara-prado',
    author: 'Sara Prado',
    text: 'Amo o atendimento e todas as facilidades da ferramenta , ter esse serviço personalizado de forma tão prática e rápida faz toda diferença no nosso business',
  },
  {
    id: 'arilda-santos',
    author: 'Arilda Santos',
    text: 'Easy Byz Creator é EXTRAORDINÁRIA. Uma empresa séria com foco 100% no cliente. Gratidão 🙏🏾😊',
  },
  {
    id: 'giceli-zambom',
    author: 'Giceli Zambom',
    text: 'Excelente trabalho da Easy Byz no desenvolvimento da página de cadastro do evento Experiências do Bem, do Destinos do Bem! Prezamos muito pela organização e pelo cuidado com cada detalhe, e eles atenderam exatamente ao que precisávamos. Atendimento super atencioso, entrega rápida e uma página muito prática e fácil de usar. Com certeza faremos mais projetos juntos!',
  },
  {
    id: 'fabrine-fernandes',
    author: 'Fabrine Fernandes',
    text: 'A melhor forma de transformar ideias em aplicativos e plataformas, eu amei as minhas ❤️',
  },
  {
    id: 'rhuana',
    author: 'Rhuana',
    text: 'A Patrícia oferece serviços com excelência. Cada detalhe é ouvido e considerado importante. Estou muito satisfeita com os seus serviços. Super indico principalmente, se você busca por uma profissional que oferece serviços que vão te ajudar de verdade.',
  },
];

const MORE_REVIEWS_URL =
  'https://www.google.com/search?q=Easy+Byz+Creator&ludocid=454531481949099729&lsig=AB86z5Vv5tjQwBAQ0lBE39qKp_-P#lkt=LocalPoiReviews';
const LEAVE_REVIEW_URL = 'https://g.page/r/CdHWzoD50U4GEBM/review';

const GoogleGIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
    />
  </svg>
);

const FiveGoldenStars: React.FC<{ sizeClass?: string }> = ({ sizeClass = 'w-4 h-4' }) => (
  <div className="inline-flex items-center gap-0.5 text-[#f59e0b]" aria-label="5 de 5 estrelas">
    {[0, 1, 2, 3, 4].map((idx) => (
      <Star key={idx} className={`${sizeClass} fill-[#f59e0b] text-[#f59e0b]`} />
    ))}
  </div>
);

export const AvaliacoesSection: React.FC = () => {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const checkScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 16);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 16);
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, []);

  const handleScroll = (direction: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.85, 320);
    el.scrollBy({
      left: direction === 'right' ? step : -step,
      behavior: 'smooth',
    });
  };

  const getInitials = (name: string) => {
    const clean = name.replace(/[()&’']/g, ' ').trim().split(/\s+/);
    if (clean.length === 1) return clean[0].slice(0, 2).toUpperCase();
    return `${clean[0][0]}${clean[1][0]}`.toUpperCase();
  };

  return (
    <section
      id="avaliacoes-section"
      className="relative w-full py-16 sm:py-20 bg-white border-t border-stone-200/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="inline-block font-brand font-black text-xs sm:text-sm uppercase tracking-widest text-[#de8a27] mb-2">
            {t.reviews.eyebrow}
          </span>

          <h2 className="font-script text-3xl sm:text-5xl text-[#412213] leading-tight text-balance">
            {t.reviews.title}
          </h2>

          <div className="mt-2.5">
            <BrushStrokeUnderline className="w-32 sm:w-44 h-2.5 mx-auto" color="#de8a27" />
          </div>

          {/* Google 5.0 Credibility Strip */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 px-5 py-3 rounded-xl bg-[#faf5ec] border border-stone-200 shadow-2xs">
            <div className="flex items-center gap-2">
              <GoogleGIcon className="w-5 h-5" />
              <span className="font-brand font-black text-base sm:text-lg text-[#412213] tabular-nums">
                {t.reviews.scoreValue}
              </span>
            </div>
            <FiveGoldenStars sizeClass="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-xs sm:text-sm font-brand font-bold text-stone-700">
              {t.reviews.googleRatingText}
            </span>
          </div>
        </div>

        {/* Carousel Wrapper */}
        <div className="relative">
          {/* Desktop Left Arrow */}
          {canScrollLeft && (
            <button
              type="button"
              onClick={() => handleScroll('left')}
              aria-label={t.reviews.prevAria}
              className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white hover:bg-[#faf5ec] text-[#412213] border border-stone-200 shadow-lg items-center justify-center transition hover:scale-105 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {/* Desktop Right Arrow */}
          {canScrollRight && (
            <button
              type="button"
              onClick={() => handleScroll('right')}
              aria-label={t.reviews.nextAria}
              className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white hover:bg-[#faf5ec] text-[#412213] border border-stone-200 shadow-lg items-center justify-center transition hover:scale-105 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          {/* Scrollable Track */}
          <div
            ref={trackRef}
            className="flex items-stretch gap-5 overflow-x-auto pb-4 scrollbar-none scroll-smooth snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {GOOGLE_REVIEWS.map((review) => {
              const isLong = review.text.length > 205;
              const isExpanded = Boolean(expandedIds[review.id]);

              return (
                <article
                  key={review.id}
                  className="w-[84vw] sm:w-[340px] lg:w-[calc((100%-40px)/3)] shrink-0 snap-start bg-[#faf5ec]/70 hover:bg-[#faf5ec] border border-stone-200/90 rounded-2xl p-6 flex flex-col justify-between transition-colors shadow-2xs"
                >
                  <div>
                    {/* Top Row: Stars & Verified Google attribution */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <FiveGoldenStars sizeClass="w-4 h-4" />
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-stone-500">
                        <GoogleGIcon className="w-3.5 h-3.5 shrink-0" />
                        <span>{t.reviews.verifiedLabel}</span>
                      </div>
                    </div>

                    {/* Review Body */}
                    <p
                      className={`text-sm text-stone-700 leading-relaxed select-text ${
                        !isExpanded ? 'line-clamp-5' : ''
                      }`}
                    >
                      “{review.text}”
                    </p>

                    {isLong && (
                      <button
                        type="button"
                        onClick={() => toggleExpand(review.id)}
                        className="mt-2 inline-block text-xs font-brand font-bold text-[#de8a27] hover:text-[#b46914] transition cursor-pointer"
                      >
                        {isExpanded ? t.reviews.readLess : t.reviews.readMore}
                      </button>
                    )}
                  </div>

                  {/* Author Footer */}
                  <div className="mt-6 pt-4 border-t border-stone-200/80 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#412213] text-[#de8a27] font-brand font-black text-xs flex items-center justify-center shrink-0">
                      {getInitials(review.author)}
                    </div>
                    <span className="font-brand font-bold text-sm text-[#412213] leading-snug">
                      {review.author}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom Dual Action Buttons */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 max-w-2xl mx-auto">
          <a
            href={MORE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-6 py-3.5 rounded-xl border-2 border-[#412213] text-[#412213] hover:bg-[#412213] hover:text-white font-brand font-black text-xs sm:text-sm uppercase tracking-wider transition flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <GoogleGIcon className="w-4 h-4 shrink-0" />
            <span>{t.reviews.moreReviewsBtn}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-75 shrink-0" />
          </a>

          <a
            href={LEAVE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-6 py-3.5 rounded-xl bg-[#de8a27] hover:bg-[#c9781b] text-white font-brand font-black text-xs sm:text-sm uppercase tracking-wider shadow-md transition flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <span>{t.reviews.leaveReviewBtn}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
