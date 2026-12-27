import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE } from './format';
import type { CartItem, CartState, Product, Treatment } from '../types';

export const DEFAULT_PRODUCTS: Product[] = [
  {
    _id: 'petal-dew-serum',
    slug: 'petal-dew-serum',
    name: 'Petal Dew Serum',
    subtitle: 'Hydrating serum · 30 ml',
    description:
      'A feather-light hydrating serum formulated to leave skin plump, calm, and softly luminous through every routine.',
    price: 3499,
    category: 'Serums',
    badge: 'BESTSELLER',
    image: '/images/serum.webp',
    placeholderColor: 'rgb(235, 206, 194)',
    sortOrder: 1,
    featured: true,
  },
  {
    _id: 'cloud-veil-cream',
    slug: 'cloud-veil-cream',
    name: 'Cloud Veil Cream',
    subtitle: 'Daily moisturizer · 50 ml',
    description:
      'A whipped everyday moisturizer that cushions the skin barrier with lasting, breathable comfort.',
    price: 3999,
    category: 'Moisturizers',
    badge: null,
    image: '/images/cream.webp',
    placeholderColor: 'rgb(233, 223, 207)',
    sortOrder: 2,
    featured: true,
  },
  {
    _id: 'rose-intention-oil',
    slug: 'rose-intention-oil',
    name: 'Rose Intention Oil',
    subtitle: 'Nourishing face oil · 30 ml',
    description:
      'A silky rose-infused facial oil designed to seal in hydration and restore a quiet, healthy radiance.',
    price: 4499,
    category: 'Face Oils',
    badge: null,
    image: '/images/oil.webp',
    placeholderColor: 'rgb(225, 190, 187)',
    sortOrder: 3,
    featured: true,
  },
  {
    _id: 'soft-focus-mist',
    slug: 'soft-focus-mist',
    name: 'Soft Focus Mist',
    subtitle: 'Refreshing face mist · 100 ml',
    description:
      'A fine botanical veil that refreshes, balances, and softens skin whenever you need a moment to reset.',
    price: 2299,
    category: 'Mists',
    badge: 'NEW',
    image: '/images/mist.webp',
    placeholderColor: 'rgb(221, 209, 216)',
    sortOrder: 4,
    featured: true,
  },
];

export const DEFAULT_TREATMENTS: Treatment[] = [
  {
    _id: 'restorative-facial-massage',
    slug: 'restorative-facial-massage',
    name: 'Restorative Facial Massage',
    duration: '30 min',
    description: 'Gentle facial massage focused on relaxation.',
    price: 2499,
    sortOrder: 1,
  },
  {
    _id: 'the-signature-facial',
    slug: 'the-signature-facial',
    name: 'The Signature Facial',
    duration: '60 min',
    description: 'A personalized cleanse, mask, and moisturizing finish.',
    price: 4999,
    sortOrder: 2,
  },
];

export function computeCartState(items: CartItem[], sessionId = ''): CartState {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const qualifiesForFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingFee =
    subtotal <= 0 ? 0 : qualifiesForFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shippingFee;

  return {
    sessionId,
    items,
    itemCount,
    subtotal,
    shippingFee,
    total,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    freeShippingRemaining,
    qualifiesForFreeShipping,
  };
}

export function createDefaultCart(): CartState {
  const starterItems: CartItem[] = DEFAULT_PRODUCTS.slice(0, 2).map((product) => ({
    productId: product._id || product.slug,
    slug: product.slug,
    name: product.name,
    subtitle: product.subtitle,
    price: product.price,
    image: product.image,
    placeholderColor: product.placeholderColor,
    quantity: 1,
  }));

  return computeCartState(starterItems, 'local-session');
}
