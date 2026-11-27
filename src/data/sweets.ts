export type SweetCategory = 'all' | 'revari' | 'gajak' | 'sohan-halwa';

export interface SweetProduct {
  id: string;
  photoCode: string;
  name: string;
  shortLabel: string;
  category: Exclude<SweetCategory, 'all'>;
  categoryLabel: string;
  pricePerKg: number;
  priceFormatted: string;
  image: string;
  alt: string;
  description: string;
}

export const CONTACT_INFO = {
  brandName: 'Majid Sweets',
  tagline: 'Traditional Taste, Made Sweet',
  phoneDisplay: '0334 0980000',
  phoneHref: 'tel:+923340980000',
  whatsappDisplay: '+92 334 0980000',
  whatsappNumber: '923340980000',
  facebookUrl: 'https://www.facebook.com/Kamranjaved088/',
  facebookLabel: 'Majid Sweets on Facebook',
  addressDisplay: 'P-322, Near Naijaat Trust, Rawalpindi',
} as const;

export const SWEETS_PRODUCTS: SweetProduct[] = [
  {
    id: 'big-revari',
    photoCode: '1_revari',
    name: 'Big Revari',
    shortLabel: 'Big Revari',
    category: 'revari',
    categoryLabel: 'Revari · Desi Ghee',
    pricePerKg: 960,
    priceFormatted: 'Rs. 960/kg',
    image: '/assets/aistudio/IMG-20261127-WA0012_1d267bd8.jpg',
    alt: 'Majid Sweets Big Revari prepared with pure Desi Ghee and coated in white sesame seeds',
    description:
      'Prepared with pure Desi Ghee and toasted sesame seeds—generous, traditional big revari discs crafted for rich caramelized flavor.',
  },
  {
    id: 'karachi-sohan-halwa',
    photoCode: '2_karachi_sohan_halwa',
    name: 'Karachi Sohan Halwa',
    shortLabel: 'Karachi Sohan Halwa',
    category: 'sohan-halwa',
    categoryLabel: 'Sohan Halwa · Butter & Desi Ghee',
    pricePerKg: 1600,
    priceFormatted: 'Rs. 1,600/kg',
    image: '/assets/aistudio/IMG-20261127-WA0011_756e43be.jpg',
    alt: 'Majid Sweets Karachi Sohan Halwa prepared with butter and Desi Ghee, topped with coconut and nuts',
    description:
      'Prepared with pure butter and Desi Ghee, richly topped with sliced coconut, peanuts, and nuts for an authentic Karachi Sohan Halwa taste.',
  },
  {
    id: 'gajak',
    photoCode: '3_gajak',
    name: 'Gajak',
    shortLabel: 'Gajak',
    category: 'gajak',
    categoryLabel: 'Gajak · Sesame & Gur',
    pricePerKg: 1600,
    priceFormatted: 'Rs. 1,600/kg',
    image: '/assets/aistudio/IMG-20261127-WA0010_afd64c34.jpg',
    alt: 'Majid Sweets traditional flaky Gajak prepared with sesame seeds and gur',
    description:
      'Prepared with roasted sesame seeds and gur (jaggery)—traditional flaky gajak with a delicate, satisfying crunch.',
  },
  {
    id: 'small-revari',
    photoCode: '4_revari',
    name: 'Small Revari',
    shortLabel: 'Small Revari',
    category: 'revari',
    categoryLabel: 'Revari · Desi Ghee',
    pricePerKg: 960,
    priceFormatted: 'Rs. 960/kg',
    image: '/assets/aistudio/IMG-20261127-WA0009_3feb7d07.jpg',
    alt: 'Majid Sweets Small Revari prepared with pure Desi Ghee and coated generously in sesame seeds',
    description:
      'Prepared with pure Desi Ghee and toasted sesame seeds—traditional bite-sized small revari with authentic crispness and rich aroma.',
  },
];

export function buildProductWhatsAppUrl(product: SweetProduct): string {
  const message = `Assalam-o-Alaikum Majid Sweets! I would like to order ${product.name} (${product.priceFormatted}). Please share availability and order details.`;
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(): string {
  const message =
    'Assalam-o-Alaikum Majid Sweets! I would like to place an order for traditional sweets.';
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildCustomOrderWhatsAppUrl(params: {
  customerName: string;
  sweetName: string;
  quantity: string;
  message?: string;
}): string {
  const lines = [
    'Assalam-o-Alaikum Majid Sweets! New Order Request:',
    `Name: ${params.customerName.trim()}`,
    `Sweet: ${params.sweetName}`,
    `Quantity: ${params.quantity.trim()}`,
  ];

  if (params.message && params.message.trim().length > 0) {
    lines.push(`Notes: ${params.message.trim()}`);
  }

  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
