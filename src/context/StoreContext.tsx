import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { products } from '../data/products';
import type { CartItem, CheckoutForm, Order, OrderStatus } from '../types';

type Toast = { id: number; message: string; tone: 'success' | 'info' | 'error' };

type StoreContextValue = {
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  toasts: Toast[];
  couponCode: string;
  discount: number;
  addToCart: (productId: string, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  applyCoupon: (code: string) => boolean;
  clearCoupon: () => void;
  createOrder: (form: CheckoutForm) => Order;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  showToast: (message: string, tone?: Toast['tone']) => void;
  dismissToast: (id: number) => void;
  cartCount: number;
  subtotal: number;
};

const StoreContext = createContext<StoreContextValue | null>(null);

const storageKeys = { cart: 'premium-laru-cart', wishlist: 'premium-laru-wishlist', orders: 'premium-laru-orders' };

const readStorage = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(storageKeys.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage(storageKeys.wishlist, []));
  const [orders, setOrders] = useState<Order[]>(() => readStorage(storageKeys.orders, []));
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  useEffect(() => localStorage.setItem(storageKeys.cart, JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem(storageKeys.wishlist, JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem(storageKeys.orders, JSON.stringify(orders)), [orders]);

  const showToast = useCallback((message: string, tone: Toast['tone'] = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((current) => [...current, { id, message, tone }]);
    window.setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), 3200);
  }, []);

  const dismissToast = useCallback((id: number) => setToasts((current) => current.filter((toast) => toast.id !== id)), []);

  const addToCart = useCallback((productId: string, quantity = 1) => {
    const product = products.find((item) => item.id === productId);
    if (!product || product.stock <= 0) return showToast('এই পণ্যটি এখন স্টকে নেই।', 'error');
    setCart((current) => {
      const existing = current.find((item) => item.productId === productId);
      if (existing) return current.map((item) => item.productId === productId ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) } : item);
      return [...current, { productId, quantity: Math.min(quantity, product.stock) }];
    });
    showToast(`${product.name} কার্টে যোগ হয়েছে।`);
  }, [showToast]);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    const product = products.find((item) => item.id === productId);
    if (!product) return;
    if (quantity <= 0) return setCart((current) => current.filter((item) => item.productId !== productId));
    setCart((current) => current.map((item) => item.productId === productId ? { ...item, quantity: Math.min(quantity, product.stock) } : item));
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((current) => current.filter((item) => item.productId !== productId));
    showToast('পণ্যটি কার্ট থেকে সরানো হয়েছে।', 'info');
  }, [showToast]);

  const clearCart = useCallback(() => { setCart([]); setCouponCode(''); setDiscount(0); }, []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((current) => current.includes(productId) ? current.filter((id) => id !== productId) : [...current, productId]);
  }, []);

  const subtotal = useMemo(() => cart.reduce((sum, item) => {
    const product = products.find((product) => product.id === item.productId);
    return sum + (product?.price ?? 0) * item.quantity;
  }, 0), [cart]);

  const applyCoupon = useCallback((code: string) => {
    const normalized = code.trim().toUpperCase();
    if (normalized === 'NARU10' && subtotal >= 500) {
      setCouponCode(normalized); setDiscount(Math.min(Math.round(subtotal * 0.1), 150)); showToast('১০% ছাড় প্রয়োগ হয়েছে।'); return true;
    }
    if (normalized === 'FESTIVE15' && subtotal >= 1000) {
      setCouponCode(normalized); setDiscount(Math.min(Math.round(subtotal * 0.15), 300)); showToast('১৫% উৎসব ছাড় প্রয়োগ হয়েছে।'); return true;
    }
    setCouponCode(''); setDiscount(0); showToast('কুপনটি সঠিক নয় বা ন্যূনতম অর্ডার পূরণ হয়নি।', 'error'); return false;
  }, [showToast, subtotal]);

  const clearCoupon = useCallback(() => { setCouponCode(''); setDiscount(0); }, []);

  const createOrder = useCallback((form: CheckoutForm) => {
    const deliveryCharge = form.district.trim().toLowerCase().includes('ঢাকা') ? (subtotal >= 1200 ? 0 : 80) : (subtotal >= 1800 ? 0 : 140);
    const now = new Date();
    const code = Math.random().toString(36).slice(2, 7).toUpperCase();
    const id = `PL-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${code}`;
    const order: Order = {
      id,
      createdAt: now.toISOString(),
      customer: form,
      items: cart.map((item) => {
        const product = products.find((product) => product.id === item.productId)!;
        return { productId: product.id, name: product.name, image: product.image, quantity: item.quantity, unitPrice: product.price };
      }),
      subtotal,
      discount,
      deliveryCharge,
      total: subtotal - discount + deliveryCharge,
      couponCode: couponCode || undefined,
      status: 'অর্ডার গ্রহণ করা হয়েছে',
    };
    setOrders((current) => [order, ...current]);
    localStorage.setItem('premium-laru-last-order', order.id);
    clearCart();
    showToast('আপনার অর্ডার সফলভাবে গ্রহণ করা হয়েছে।');
    return order;
  }, [cart, clearCart, couponCode, discount, showToast, subtotal]);

  const updateOrderStatus = useCallback((id: string, status: OrderStatus) => {
    setOrders((current) => current.map((order) => order.id === id ? { ...order, status } : order));
    showToast('অর্ডারের স্ট্যাটাস আপডেট হয়েছে।');
  }, [showToast]);

  const value = useMemo<StoreContextValue>(() => ({
    cart, wishlist, orders, toasts, couponCode, discount, addToCart, updateQuantity, removeFromCart, clearCart,
    toggleWishlist, applyCoupon, clearCoupon, createOrder, updateOrderStatus, showToast, dismissToast,
    cartCount: cart.reduce((sum, item) => sum + item.quantity, 0), subtotal,
  }), [cart, wishlist, orders, toasts, couponCode, discount, addToCart, updateQuantity, removeFromCart, clearCart, toggleWishlist, applyCoupon, clearCoupon, createOrder, updateOrderStatus, showToast, dismissToast, subtotal]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};
