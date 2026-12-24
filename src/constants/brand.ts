export const WHATSAPP_NUMBER_DISPLAY = '+2348137924040';
export const WHATSAPP_NUMBER_RAW = '2348137924040';
export const WHATSAPP_BOOK_URL =
  'https://wa.me/2348137924040?text=Hello%20VERANDS%2C%20I%20want%20to%20book%20an%20errand';

export const BRAND_IMAGES = {
  market: '/src/assets/images/service_market_shopping_1798021131618.jpg',
  gas: '/src/assets/images/service_gas_refill_1798021133283.jpg',
  documents: '/src/assets/images/service_document_delivery_1798021132899.jpg',
  bulk: '/src/assets/images/service_bulk_delivery_1798021133702.jpg',
  diaspora: '/src/assets/images/service_diaspora_errand_1798021132472.jpg',
} as const;

export const NAV_LINKS = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Video Proof', href: '#video-proof' },
  { label: 'Services', href: '#services' },
  { label: 'Wallet', href: '#wallet' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const TRUST_HIGHLIGHTS = [
  { label: 'Verified Riders', detail: 'Valid ID on file' },
  { label: 'Video Proof', detail: '5-step verification' },
  { label: 'Live Location', detail: 'Real-time transit pin' },
  { label: 'Wallet System', detail: 'Balance sent per task' },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Send Your List on WhatsApp',
    description:
      'Share your errand list, preferred market or pickup address, and fund your VERANDS Wallet once.',
  },
  {
    number: '02',
    title: 'We Run It With Video Proof',
    description:
      'Your assigned rider sends video before leaving, inside the market, receipt photos, an on-the-way update, and delivery confirmation.',
  },
  {
    number: '03',
    title: 'You Receive And Rate Us',
    description:
      'Receive your items neatly at your shop or home, review your updated wallet balance, and rate your rider 1–5 stars.',
  },
] as const;

export const VIDEO_PROOF_STEPS = [
  {
    step: 1,
    tone: 'blue' as const,
    title: 'Face and List Video Before Leaving',
    detail:
      'Your rider shows their face, valid ID badge, and confirms every item on your list before heading out.',
    proofType: 'Departure Video',
  },
  {
    step: 2,
    tone: 'orange' as const,
    title: 'Market and Price Video Inside Market',
    detail:
      'Live video recorded at the stall showing item freshness, vendor quantities, and agreed market prices.',
    proofType: 'Market Floor Video',
  },
  {
    step: 3,
    tone: 'blue' as const,
    title: 'Receipt Photo and Item Photo',
    detail:
      'Clear close-up photographs of purchase receipts and every packed item before dispatch begins.',
    proofType: 'Receipt & Pack Proof',
  },
  {
    step: 4,
    tone: 'orange' as const,
    title: 'On-The-Way Update and Live Location',
    detail:
      'Direct transit video check-in alongside a live location share so you follow your errand to your doorstep.',
    proofType: 'Live Transit Share',
  },
  {
    step: 5,
    tone: 'blue' as const,
    title: 'Delivery Video and Customer Confirmation',
    detail:
      'Final handover video confirming item count, condition, recipient acknowledgement, and your wallet deduction.',
    proofType: 'Handover Confirmation',
  },
] as const;

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  coverageNote: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  featured?: boolean;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'market-shopping',
    index: '01',
    title: 'Market Shopping',
    subtitle: 'Mile 12 · Sabo · Agric · Ketu',
    description:
      'Fresh produce, provisions, foodstuffs, and household staples sourced carefully from Mile 12, Sabo, Agric, Ketu, and other major markets with live price confirmation.',
    coverageNote: 'Daily market runs across major Lagos hubs',
    image: BRAND_IMAGES.market,
    imageAlt: 'VERANDS personal shopper recording video proof of fresh tomatoes and peppers at a Lagos market',
    objectPosition: 'object-center',
    featured: true,
  },
  {
    id: 'gas-refill',
    index: '02',
    title: 'Gas Refill',
    subtitle: 'Meter & Scale Verification',
    description:
      'Prompt cooking gas cylinder pickup, safe refill, and return delivery with clear video proof of both the station meter and the digital weighing scale for full transparency.',
    coverageNote: 'Zero guesswork on weight or fill level',
    image: BRAND_IMAGES.gas,
    imageAlt: 'Cooking gas cylinder on a digital scale with video proof of the pressure gauge meter reading',
    objectPosition: 'object-[60%_50%]',
  },
  {
    id: 'document-collection',
    index: '03',
    title: 'Document Collection',
    subtitle: 'Banks · Schools · Offices · Agencies',
    description:
      'Secure pickup and handover of signed forms, letters, academic transcripts, receipts, and sealed envelopes across banks, schools, corporate offices, and government agencies.',
    coverageNote: 'Discreet, sealed envelope handling',
    image: BRAND_IMAGES.documents,
    imageAlt: 'Courier delivering a sealed document envelope at a modern office reception desk in Lagos',
    objectPosition: 'object-center',
  },
  {
    id: 'bulk-delivery',
    index: '04',
    title: 'Bulk Delivery For Traders',
    subtitle: 'Wholesale · Shops · Businesses',
    description:
      'Reliable transport and loading assistance for cartons, grain sacks, restock supplies, and wholesale orders moving from major depots directly to shops and commercial stores.',
    coverageNote: 'Structured dispatch for regular shop restocks',
    image: BRAND_IMAGES.bulk,
    imageAlt: 'Two delivery assistants loading wholesale cartons and woven grain sacks into a cargo van',
    objectPosition: 'object-center',
  },
  {
    id: 'diaspora-errand',
    index: '05',
    title: 'Diaspora Errand Service',
    subtitle: 'Property Checks · Family Errands',
    description:
      'Dedicated local representation for customers abroad who need site and property inspections, family grocery deliveries, utility checks, and verified errands recorded on video.',
    coverageNote: 'Clear walkthrough videos sent straight to WhatsApp',
    image: BRAND_IMAGES.diaspora,
    imageAlt: 'Representative recording a video walkthrough outside a residential property in Lagos',
    objectPosition: 'object-[35%_25%]',
  },
];

export const WHY_VERANDS_ITEMS = [
  {
    index: '01',
    title: 'Full Coverage of Ikorodu',
    description:
      'Consistent dispatch across Agric, Sabo, Ikorodu Garage, Mile 12, Ketu, and surrounding neighbourhoods.',
  },
  {
    index: '02',
    title: '5-Step Video Proof',
    description:
      'More than just a receipt. Every stage of your errand is filmed and delivered to your WhatsApp before final settlement.',
  },
  {
    index: '03',
    title: 'Wallet System',
    description:
      'Fund once and spend per task. Receive a clear balance breakdown after every single completed errand.',
  },
  {
    index: '04',
    title: 'Verified Riders',
    description:
      'Every rider operates with verified valid identification and introduces themselves on video before departure.',
  },
  {
    index: '05',
    title: 'Fast Response',
    description:
      'Skip lengthy forms and phone trees. Submit your list and confirm your rider within minutes on WhatsApp.',
  },
] as const;

export const TESTIMONIALS = [
  {
    id: 'trader-agric',
    quote:
      'Before VERANDS, closing my stall to travel to Mile 12 cost me half a day of sales every week. Now I send my restock list on WhatsApp, watch the stall price videos before payment, and my cartons arrive accurately tallied at Agric.',
    name: 'Mrs. Adeola Balogun',
    role: 'Provision Store Trader',
    location: 'Agric, Ikorodu',
    serviceUsed: 'Market Shopping & Bulk Delivery',
    outcome: 'Saves 12+ hours weekly on restocks',
  },
  {
    id: 'busy-professional',
    quote:
      'Balancing weekday office hours meant gas refills and school document pickups always piled up. Their rider recorded the scale weight during my refill and delivered the sealed envelope to my desk before 2:00 PM with my exact wallet balance.',
    name: 'Mr. Chinedu Okafor',
    role: 'Operations Manager',
    location: 'Ikorodu Garage, Lagos',
    serviceUsed: 'Gas Refill & Document Collection',
    outcome: 'Zero missed weekday errands',
  },
  {
    id: 'diaspora-customer',
    quote:
      'Living in the United Kingdom makes it difficult to verify work back home. VERANDS visited our family property in Ikorodu, filmed an unedited walkthrough video from the gate inside, and sent provisions to my parents the same afternoon.',
    name: 'Dr. Folake Adesina',
    role: 'Homeowner Abroad',
    location: 'Diaspora Client (London / Ikorodu)',
    serviceUsed: 'Diaspora Errand Service',
    outcome: 'Verified remote oversight on every visit',
  },
] as const;

export const IKORODU_LOCATIONS = [
  'Agric',
  'Sabo',
  'Ikorodu Garage',
  'Mile 12',
  'Ketu',
  'Other',
] as const;

export const ERRAND_TYPES = [
  'Market Shopping',
  'Gas Refill',
  'Document Collection',
  'Bulk Delivery For Traders',
  'Diaspora Errand Service',
  'Custom Errand',
] as const;

export const FAQ_ITEMS = [
  {
    question: 'How do I trust you with my money?',
    answer:
      'Every errand is assigned strictly to a verified rider with valid identification on file, and every stage is recorded under our 5-step video proof system. You see the rider before departure, watch live stall pricing inside the market, verify receipts, and track the handover on video.',
  },
  {
    question: 'What happens if there is no video proof?',
    answer:
      'Our policy is straightforward: No Video, No Payment. No Exception. If a required verification video is missing for your errand, you do not pay for the service charge on that task.',
  },
  {
    question: 'Do you go to Mile 12?',
    answer:
      'Yes, our team runs errands to Mile 12 daily. We also cover Sabo, Agric, Ketu, Ikorodu Garage, and surrounding areas for both single household lists and bulk trader restocks.',
  },
  {
    question: 'Do you serve customers abroad?',
    answer:
      'Yes. Our Diaspora Errand Service is designed specifically for customers living outside Nigeria who need dependable property inspections, family deliveries, document checks, and errands completed with clear walkthrough videos sent directly on WhatsApp.',
  },
  {
    question: 'How does the wallet work?',
    answer:
      'You fund your VERANDS Wallet once instead of making separate bank transfers for every small task. Each time an errand is completed and confirmed on video, we deduct only the agreed amount and immediately send you your updated wallet balance with receipts attached.',
  },
] as const;
