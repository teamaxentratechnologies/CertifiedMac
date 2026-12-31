export type ProductCategory =
  | 'macbook-air'
  | 'macbook-pro'
  | 'imac'
  | 'mac-mini'
  | 'mac-studio'
  | 'mac-pro'
  | 'accessories';

export type AvailabilityStatus = 'In Stock' | 'Available to Order' | 'Check Availability';

export interface FinishOption {
  id: string;
  name: string;
  hex: string;
  /** Subtle CSS filter to differentiate studio photography per finish */
  filter?: string;
  accentBg?: string;
}

export interface ConfigurationOption {
  id: string;
  label: string;
  chip: string;
  cpu: string;
  gpu: string;
  memoryGB: number;
  storageGB: number;
  priceDeltaINR: number;
}

export interface ProductGalleryImage {
  src: string;
  alt: string;
  caption: string;
  position?: string;
  filter?: string;
  scale?: number;
}

export interface ProductSpecs {
  chip: string;
  cpu: string;
  gpu: string;
  neuralEngine: string;
  memory: string;
  storage: string;
  display: string;
  screenSizeInches: number | null;
  weight: string;
  battery: string;
  connectivity: string;
  camera: string;
  audio: string;
  dimensions: string;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  tagline: string;
  shortDescription: string;
  heroImage: string;
  cardImage: string;
  gallery: ProductGalleryImage[];
  surfaceTheme: 'dark' | 'light';
  /** Indicative editable placeholder price in INR — replace with live store pricing via backend */
  basePriceINR: number;
  priceNote: string;
  isNewArrival?: boolean;
  isFeatured?: boolean;
  isOfferHighlight?: boolean;
  offerNote?: string;
  releaseOrder: number;
  availability: AvailabilityStatus;
  finishes: FinishOption[];
  configurations: ConfigurationOption[];
  specs: ProductSpecs;
  highlights: { label: string; value: string; detail: string }[];
  faqs: ProductFAQ[];
}

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  finishName: string;
  finishHex: string;
  configLabel: string;
  chip: string;
  memoryGB: number;
  storageGB: number;
  unitPriceINR: number;
  quantity: number;
  surfaceTheme: 'dark' | 'light';
}

export interface NavMegaItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  megaTitle?: string;
  megaLinks?: NavMegaItem[];
  megaSecondaryTitle?: string;
  megaSecondaryLinks?: NavMegaItem[];
}

export interface EcosystemItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  href: string;
  artType: 'iphone' | 'ipad' | 'watch' | 'airpods' | 'accessories';
  theme: 'dark' | 'light';
}

export interface FAQEntry {
  id: string;
  category: string;
  question: string;
  answer: string;
}
