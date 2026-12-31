import type { EcosystemItem, FAQEntry, NavItem } from '../types';

export const BUSINESS_PLACEHOLDERS = {
  brandName: 'CERTIFIED MAC',
  tagline: 'Experience Mac. Experience More.',
  email: '[business-email@example.com]',
  phone: '[+91 XX XXXX XXXX]',
  address: '[Showroom / Office Street Address, City, State, PIN — Placeholder]',
  hours: '[Mon–Sat, 10:00 AM – 7:00 PM IST — Placeholder]',
  socialNote: 'Social profile links will appear here once verified business URLs are supplied.',
  pricingDisclaimer:
    'Displayed prices are editable indicative placeholder figures in INR for storefront preview. Connect your verified merchant inventory feed prior to live checkout.',
  affiliationDisclaimer:
    'CERTIFIED MAC is an independent retail brand showcase. Product names and categories are referenced for hardware identification only. No unverified authorization, certification, or warranty claims are implied.',
};

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'store',
    label: 'Store',
    href: '/store',
    megaTitle: 'Shop',
    megaLinks: [
      { label: 'Explore All Products', href: '/store', description: 'Filter by chip, memory, storage & price' },
      { label: 'All Mac Models', href: '/mac', description: 'Portables & desktop workstations' },
      { label: 'Compare Mac', href: '/compare', description: 'Side-by-side hardware specs' },
      { label: 'Selected Offers', href: '/offers', description: 'Featured configurations & inquiries' },
    ],
    megaSecondaryTitle: 'Quick Links',
    megaSecondaryLinks: [
      { label: 'Accessories', href: '/accessories' },
      { label: 'Purchase Guidance', href: '/support' },
      { label: 'Contact Showroom', href: '/contact' },
    ],
  },
  {
    id: 'mac',
    label: 'Mac',
    href: '/mac',
    megaTitle: 'Explore Mac',
    megaLinks: [
      { label: 'MacBook Air', href: '/macbook-air', description: '13" & 15" thin everyday carry' },
      { label: 'MacBook Pro', href: '/macbook-pro', description: '14" & 16" XDR pro performance' },
      { label: 'iMac', href: '/imac', description: '24" 4.5K all-in-one desktop' },
      { label: 'Mac mini', href: '/mac-mini', description: 'Ultra-compact studio desktop' },
      { label: 'Mac Studio', href: '/mac-studio', description: 'High-bandwidth creative workstation' },
      { label: 'Mac Pro', href: '/mac-pro', description: 'Modular PCIe expansion tower' },
    ],
    megaSecondaryTitle: 'Decide',
    megaSecondaryLinks: [
      { label: 'Compare All Mac', href: '/compare' },
      { label: 'Shop All Mac', href: '/store' },
    ],
  },
  { id: 'macbook-air', label: 'MacBook Air', href: '/macbook-air' },
  { id: 'macbook-pro', label: 'MacBook Pro', href: '/macbook-pro' },
  { id: 'imac', label: 'iMac', href: '/imac' },
  { id: 'mac-mini', label: 'Mac mini', href: '/mac-mini' },
  { id: 'accessories', label: 'Accessories', href: '/accessories' },
  { id: 'offers', label: 'Offers', href: '/offers' },
  { id: 'support', label: 'Support', href: '/support' },
];

export const ECOSYSTEM_ITEMS: EcosystemItem[] = [
  {
    id: 'iphone',
    name: 'iPhone',
    tagline: 'Seamless handoff.',
    description: 'Mirror displays, share clipboards, and take calls directly from your Mac workspace.',
    href: '/contact',
    artType: 'iphone',
    theme: 'dark',
  },
  {
    id: 'ipad',
    name: 'iPad',
    tagline: 'Sidecar companion.',
    description: 'Extend your Mac desktop wirelessly as a precision secondary canvas wherever you work.',
    href: '/contact',
    artType: 'ipad',
    theme: 'light',
  },
  {
    id: 'watch',
    name: 'Watch',
    tagline: 'Effortless unlock.',
    description: 'Authenticate quickly, unlock your Mac automatically, and stay focused through subtle prompts.',
    href: '/contact',
    artType: 'watch',
    theme: 'dark',
  },
  {
    id: 'airpods',
    name: 'AirPods',
    tagline: 'Instant switching.',
    description: 'Transition spatial audio cleanly between calls, timelines, and playback across devices.',
    href: '/contact',
    artType: 'airpods',
    theme: 'light',
  },
  {
    id: 'accessories',
    name: 'Mac Accessories',
    tagline: 'Studio essentials.',
    description: 'Displays, input peripherals, and clean desk hardware tailored for Mac setups.',
    href: '/accessories',
    artType: 'accessories',
    theme: 'dark',
  },
];

export const WHY_CERTIFIED_MAC = [
  {
    index: '01.',
    title: 'Carefully Selected Products',
    description:
      'Every Mac configuration featured in our catalogue is chosen around real creative, study, and professional workflows rather than overwhelming clutter.',
  },
  {
    index: '02.',
    title: 'Transparent Product Information',
    description:
      'Clear memory, storage, chip, display, and connectivity specifications laid out plainly so you know exactly what each configuration delivers.',
  },
  {
    index: '03.',
    title: 'Practical Product Guidance',
    description:
      'Side-by-side comparison tools and direct inquiry channels help you weigh portability against sustained thermal performance before you buy.',
  },
  {
    index: '04.',
    title: 'Dedicated Customer Support',
    description:
      'Reach a real advisor for configuration questions, bulk team inquiries, or accessory pairing advice without endless automated loops.',
  },
  {
    index: '05.',
    title: 'Clear Purchasing Experience',
    description:
      'A calm, distraction-free bag and checkout flow with itemized configuration breakdowns, transparent totals, and no surprise fees.',
  },
  {
    index: '06.',
    title: 'After-Sales Assistance',
    description:
      'Guided setup pointers, policy clarity, and ongoing support contact options remain accessible right from your order summary.',
  },
];

export const CUSTOMER_EXPERIENCE_ITEMS = [
  {
    title: 'Product Discovery',
    description: 'Explore every Mac silhouette through clear editorial stories and clean spec filtering.',
    href: '/store',
    cta: 'Browse Store',
  },
  {
    title: 'Product Comparisons',
    description: 'Compare up to three Mac models side-by-side across chip, memory, display, and battery.',
    href: '/compare',
    cta: 'Compare Mac',
  },
  {
    title: 'Purchase Assistance',
    description: 'Unsure between 16GB and 24GB unified memory? Send us your workflow for a clear recommendation.',
    href: '/contact',
    cta: 'Ask an Advisor',
  },
  {
    title: 'Delivery Information',
    description: 'Review shipping timelines, packaging care, and policy terms before completing your order.',
    href: '/policies/shipping',
    cta: 'Shipping Policy',
  },
];

export const SUPPORT_FAQS: FAQEntry[] = [
  {
    id: 'faq-1',
    category: 'Purchasing',
    question: 'How should I choose between MacBook Air and MacBook Pro?',
    answer:
      'Choose MacBook Air if silent operation, light daily carry, and strong battery life matter most. Choose MacBook Pro for the 120Hz Liquid Retina XDR display, active cooling during sustained exports or builds, HDMI and SDXC ports, and higher memory ceilings.',
  },
  {
    id: 'faq-2',
    category: 'Purchasing',
    question: 'Are the prices shown on this website live retail prices?',
    answer:
      'Prices currently displayed across CERTIFIED MAC are editable indicative placeholder figures in INR intended for storefront preview. Live merchant pricing and inventory availability will be connected via backend configuration.',
  },
  {
    id: 'faq-3',
    category: 'Checkout',
    question: 'Does checkout process a real payment right now?',
    answer:
      'No. Checkout currently runs in a clearly labeled Demo Mode with zero payment processing and zero collection of card or banking credentials. It demonstrates order summary, delivery inputs, and receipt generation.',
  },
  {
    id: 'faq-4',
    category: 'Configuration',
    question: 'Can memory or internal storage be upgraded after purchase?',
    answer:
      'Apple Silicon Macs use unified memory and integrated SSD storage that cannot be expanded internally after purchase. We recommend sizing memory and storage for the next three to five years of your workflow, or pairing desktops with external Thunderbolt drives.',
  },
  {
    id: 'faq-5',
    category: 'Support',
    question: 'What warranty or certification credentials are shown here?',
    answer:
      'This site intentionally avoids unverified warranty, certification, or authorized reseller claims. Official merchant policies and credentials should be added once supplied and verified by the business.',
  },
  {
    id: 'faq-6',
    category: 'Delivery',
    question: 'How is delivery handled for Mac orders?',
    answer:
      'Final shipping carriers, serviceable pin codes, dispatch windows, and delivery charges will be confirmed during live store onboarding. Refer to the Shipping Policy placeholder page for the editable policy template.',
  },
];

export const SUGGESTED_SEARCHES = [
  'MacBook Pro 16',
  'M4',
  'MacBook Air 13',
  'iMac',
  'Mac mini',
  '24GB',
  '1TB',
  'Studio Display',
];

export const POLICY_CONTENT: Record<
  string,
  { title: string; updated: string; sections: { heading: string; body: string }[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Editable Template — Update prior to launch',
    sections: [
      {
        heading: 'Information Handled in This Preview',
        body: 'In the current preview build, shopping bag contents are stored solely in your browser’s local storage. Demo checkout form entries are processed in memory only to render the confirmation summary and are never transmitted to a payment processor.',
      },
      {
        heading: 'Future Backend Integration',
        body: 'Before accepting live customer orders, replace this template with your business’s legally reviewed privacy policy detailing data collection, retention, contact details, and grievance officer information.',
      },
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    updated: 'Editable Template — Update prior to launch',
    sections: [
      {
        heading: 'Catalogue & Pricing Placeholder Notice',
        body: 'All product prices, stock indicators, and promotional notes displayed during storefront preview are indicative placeholders in INR. Replace with binding commercial terms and verified pricing before going live.',
      },
      {
        heading: 'Intellectual Property & Independence',
        body: 'CERTIFIED MAC presents an original retail storefront experience. All product names, hardware designations, and brand references belong to their respective owners and are used strictly for descriptive clarity.',
      },
    ],
  },
  refund: {
    title: 'Refund & Return Policy',
    updated: 'Editable Template — Update prior to launch',
    sections: [
      {
        heading: 'Editable Return Window',
        body: '[Insert your verified return eligibility window, seal/condition requirements, defective-on-arrival inspection flow, and refund settlement timeline here.]',
      },
      {
        heading: 'Demo Orders',
        body: 'Because checkout currently operates in Demo Mode with no real payment captured, no charges are made and no refunds apply during preview.',
      },
    ],
  },
  shipping: {
    title: 'Shipping Policy',
    updated: 'Editable Template — Update prior to launch',
    sections: [
      {
        heading: 'Dispatch & Transit Windows',
        body: '[Insert verified dispatch SLA, insured courier partners, serviceable Indian pin codes, and estimated metro vs. non-metro delivery days here.]',
      },
      {
        heading: 'Inspection Upon Delivery',
        body: '[Insert packaging verification and open-box delivery guidelines applicable to your store.]',
      },
    ],
  },
};
