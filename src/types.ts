export type ProductCategory = 'তিল' | 'নারকেল' | 'গুড়' | 'ক্ষীর' | 'ড্রাই ফ্রুট' | 'চকলেট' | 'কম্বো';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  oldPrice?: number;
  image: string;
  shortDescription: string;
  description: string;
  pieces: number;
  weight: string;
  ingredients: string[];
  shelfLife: string;
  rating: number;
  reviewCount: number;
  stock: number;
  featured?: boolean;
  isCombo?: boolean;
  badge?: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export type PaymentMethod = 'cod' | 'bkash' | 'nagad';
export type OrderStatus = 'অর্ডার গ্রহণ করা হয়েছে' | 'প্রস্তুত হচ্ছে' | 'প্যাকেজিং সম্পন্ন' | 'ডেলিভারিতে পাঠানো হয়েছে' | 'ডেলিভারি সম্পন্ন' | 'বাতিল হয়েছে';

export interface CheckoutForm {
  name: string;
  phone: string;
  email: string;
  district: string;
  area: string;
  address: string;
  landmark: string;
  note: string;
  paymentMethod: PaymentMethod;
  transactionId: string;
}

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  image: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  createdAt: string;
  customer: CheckoutForm;
  items: OrderItemSnapshot[];
  subtotal: number;
  discount: number;
  deliveryCharge: number;
  total: number;
  couponCode?: string;
  status: OrderStatus;
}
