export type PageView = 'home' | 'sobre' | 'produtos' | 'nossos-produtos' | 'brand-print' | 'parceiro' | 'onde-encontrar' | 'contato' | 'admin';

export type Language = 'PT' | 'EN' | 'ES';

export interface HeaderSlide {
  id: number;
  scriptHeading: string;
  subtitle: string;
  scriptColor?: string;
  subtitleColor?: string;
  bgImage: string;
  buttonText: string;
  buttonTarget: PageView;
  align?: 'left' | 'center' | 'right';
}

export interface SolutionSpecRow {
  label: string;
  included: string;
  benefit: string;
}

export interface ProductItem {
  id: string;
  name: string;
  subname: string;
  badgeLabel: string;
  badgeColor: string;
  deliveryTag: string;
  idealFor: string;
  description: string;
  highlightFeature?: string;
  accentColor: string;
  includedStack: string;
  paymentAdvantage: string;
  featured?: boolean;
  imageUrl?: string;
  secondaryImageUrl?: string;
  packageGraphic: {
    badgeBg: string;
    badgeText: string;
    badgeLabel: string;
    highlightDetail: string;
  };
  specs: SolutionSpecRow[];
}

export interface DifferentialItem {
  id: string;
  title: string;
  description: string;
  image?: string;
  doodleRays?: boolean;
  subtitle?: string;
  iconName?: 'heart' | 'leaf' | 'sparkles' | 'award';
  accentColor?: string;
}
