export type Language = 'uz' | 'ru' | 'en';

export type LocalizedText = Record<Language, string>;

export type BreadCategory = 'all' | 'classic' | 'seeded' | 'specialty' | 'bundles';

export type BreadVariantKey = 'whole' | 'sliced' | 'half';

export interface BreadVariant {
  key: BreadVariantKey;
  label: LocalizedText;
  weightGrams: number;
  priceUZS: number;
}

export interface BreadProduct {
  id: string;
  slug: string;
  category: Exclude<BreadCategory, 'all'>;
  name: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  story: LocalizedText;
  ingredients: Record<Language, string[]>;
  fermentationHours: number;
  hydrationPercent: number;
  flourOrigin: LocalizedText;
  bakeShift: LocalizedText;
  imagePath?: string;
  customArtwork?: 'starter-kit';
  tag?: LocalizedText;
  variants: BreadVariant[];
}

export interface CartItem {
  productId: string;
  variantKey: BreadVariantKey;
  quantity: number;
}

export type FulfillmentMethod = 'delivery' | 'pickup';

export type PaymentMethod = 'cash' | 'card_on_delivery';

export type BakeWindowKey = 'morning' | 'midday' | 'evening';

export interface OrderItemSnapshot {
  productId: string;
  productName: LocalizedText;
  variantLabel: LocalizedText;
  weightGrams: number;
  unitPrice: number;
  quantity: number;
}

export interface OrderRecord {
  orderNumber: string;
  createdAtISO: string;
  customerName: string;
  customerPhone: string;
  fulfillmentMethod: FulfillmentMethod;
  deliveryAddress: string;
  bakeWindow: BakeWindowKey;
  paymentMethod: PaymentMethod;
  notes: string;
  items: OrderItemSnapshot[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}
