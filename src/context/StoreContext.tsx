import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  BakeWindowKey,
  BreadProduct,
  BreadVariantKey,
  CartItem,
  FulfillmentMethod,
  Language,
  OrderItemSnapshot,
  OrderRecord,
  PaymentMethod,
} from '../types';
import {
  FREE_DELIVERY_THRESHOLD_UZS,
  PRODUCTS,
  STANDARD_DELIVERY_FEE_UZS,
} from '../data/products';

const STORAGE_KEYS = {
  lang: 'golden_crust_lang',
  cart: 'golden_crust_cart',
  orders: 'golden_crust_orders',
} as const;

interface CheckoutPayload {
  customerName: string;
  customerPhone: string;
  fulfillmentMethod: FulfillmentMethod;
  deliveryAddress: string;
  bakeWindow: BakeWindowKey;
  paymentMethod: PaymentMethod;
  notes: string;
}

interface StoreContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  cart: CartItem[];
  orders: OrderRecord[];
  cartCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  selectedProduct: BreadProduct | null;
  setSelectedProduct: (product: BreadProduct | null) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  isOrdersOpen: boolean;
  setIsOrdersOpen: (open: boolean) => void;
  latestOrderNumber: string | null;
  clearLatestOrderBanner: () => void;
  addToCart: (productId: string, variantKey: BreadVariantKey, quantity?: number) => void;
  updateQuantity: (productId: string, variantKey: BreadVariantKey, delta: number) => void;
  removeFromCart: (productId: string, variantKey: BreadVariantKey) => void;
  placeOrder: (payload: CheckoutPayload) => OrderRecord;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    const stored = safeReadStorage<string>(STORAGE_KEYS.lang, 'uz');
    if (stored === 'uz' || stored === 'ru' || stored === 'en') return stored;
    return 'uz';
  });

  const [cart, setCart] = useState<CartItem[]>(() =>
    safeReadStorage<CartItem[]>(STORAGE_KEYS.cart, [])
  );

  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    safeReadStorage<OrderRecord[]>(STORAGE_KEYS.orders, [])
  );

  const [selectedProduct, setSelectedProduct] = useState<BreadProduct | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [latestOrderNumber, setLatestOrderNumber] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    } catch {
      // Ignore storage quota errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const setLang = (next: Language) => setLangState(next);

  const addToCart = (productId: string, variantKey: BreadVariantKey, quantity = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === productId && item.variantKey === variantKey
      );
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { productId, variantKey, quantity }];
    });
  };

  const updateQuantity = (productId: string, variantKey: BreadVariantKey, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId && item.variantKey === variantKey) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string, variantKey: BreadVariantKey) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantKey === variantKey))
    );
  };

  const { cartCount, subtotal } = useMemo(() => {
    let count = 0;
    let sum = 0;
    for (const item of cart) {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      const variant = product?.variants.find((v) => v.key === item.variantKey);
      if (product && variant) {
        count += item.quantity;
        sum += variant.priceUZS * item.quantity;
      }
    }
    return { cartCount: count, subtotal: sum };
  }, [cart]);

  const deliveryFee =
    subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD_UZS ? 0 : STANDARD_DELIVERY_FEE_UZS;
  const total = subtotal + deliveryFee;

  const placeOrder = (payload: CheckoutPayload): OrderRecord => {
    const snapshots: OrderItemSnapshot[] = [];
    let orderSubtotal = 0;

    for (const item of cart) {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      const variant = product?.variants.find((v) => v.key === item.variantKey);
      if (product && variant) {
        orderSubtotal += variant.priceUZS * item.quantity;
        snapshots.push({
          productId: product.id,
          productName: product.name,
          variantLabel: variant.label,
          weightGrams: variant.weightGrams,
          unitPrice: variant.priceUZS,
          quantity: item.quantity,
        });
      }
    }

    const orderDeliveryFee =
      payload.fulfillmentMethod === 'pickup' || orderSubtotal >= FREE_DELIVERY_THRESHOLD_UZS
        ? 0
        : STANDARD_DELIVERY_FEE_UZS;

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const newOrder: OrderRecord = {
      orderNumber: `GC-${randomDigits}`,
      createdAtISO: new Date().toISOString(),
      customerName: payload.customerName.trim(),
      customerPhone: payload.customerPhone.trim(),
      fulfillmentMethod: payload.fulfillmentMethod,
      deliveryAddress: payload.deliveryAddress.trim(),
      bakeWindow: payload.bakeWindow,
      paymentMethod: payload.paymentMethod,
      notes: payload.notes.trim(),
      items: snapshots,
      subtotal: orderSubtotal,
      deliveryFee: orderDeliveryFee,
      total: orderSubtotal + orderDeliveryFee,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setLatestOrderNumber(newOrder.orderNumber);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    setIsOrdersOpen(true);
    return newOrder;
  };

  const clearLatestOrderBanner = () => setLatestOrderNumber(null);

  return (
    <StoreContext.Provider
      value={{
        lang,
        setLang,
        cart,
        orders,
        cartCount,
        subtotal,
        deliveryFee,
        total,
        selectedProduct,
        setSelectedProduct,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isOrdersOpen,
        setIsOrdersOpen,
        latestOrderNumber,
        clearLatestOrderBanner,
        addToCart,
        updateQuantity,
        removeFromCart,
        placeOrder,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
