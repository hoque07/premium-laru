import type { Product } from '../types';

export const products: Product[] = [
  {
    id: 'til-01', slug: 'sonali-tiler-laru', name: 'সোনালি তিলের লারু', category: 'তিল',
    price: 360, oldPrice: 420, image: './images/tiler-laru.svg', pieces: 12, weight: 'প্রায় ৩৫০ গ্রাম',
    shortDescription: 'ভাজা তিল ও খাঁটি গুড়ের মোলায়েম, সুগন্ধি স্বাদ।',
    description: 'নির্বাচিত তিল হালকা ভেজে খাঁটি গুড়ের সঙ্গে ধীরে ধীরে মিশিয়ে হাতে গোল করা হয়। প্রতিটি লারুতে আছে বাদামি মিষ্টতা, তিলের ঘ্রাণ এবং ঘরের পরিচিত স্বাদ।',
    ingredients: ['ভাজা তিল', 'খাঁটি গুড়', 'সামান্য ঘি'], shelfLife: 'শুষ্ক ও ঠান্ডা স্থানে ১২ দিন', rating: 4.9, reviewCount: 128, stock: 44, featured: true, badge: 'বেস্টসেলার'
  },
  {
    id: 'nar-02', slug: 'narkeler-laru', name: 'নারকেলের নরম লারু', category: 'নারকেল',
    price: 320, oldPrice: 370, image: './images/narkel-laru.svg', pieces: 12, weight: 'প্রায় ৩৮০ গ্রাম',
    shortDescription: 'তাজা নারকেল, দুধ ও হালকা মিষ্টির কোমল মিল।',
    description: 'তাজা কোরানো নারকেল, দুধ এবং নিয়ন্ত্রিত মিষ্টিতে তৈরি নরম নারকেল লারু। চা, অতিথি আপ্যায়ন বা উপহারের জন্য আদর্শ।',
    ingredients: ['তাজা নারকেল', 'দুধ', 'চিনি', 'এলাচ'], shelfLife: 'ফ্রিজে ৭ দিন', rating: 4.8, reviewCount: 96, stock: 35, featured: true
  },
  {
    id: 'gur-03', slug: 'khejurer-gurer-laru', name: 'খেজুরের গুড়ের লারু', category: 'গুড়',
    price: 390, image: './images/gurer-laru.svg', pieces: 12, weight: 'প্রায় ৩৬০ গ্রাম',
    shortDescription: 'শীতের খেজুরের গুড়ের গভীর স্বাদে তৈরি ঐতিহ্যবাহী লারু।',
    description: 'খেজুরের গুড়ের স্বাভাবিক ক্যারামেল ঘ্রাণ ধরে রেখে অল্প আঁচে তৈরি করা হয়। কৃত্রিম রং বা ফ্লেভার যোগ করা হয় না।',
    ingredients: ['খেজুরের গুড়', 'চালের গুঁড়া', 'নারকেল', 'ঘি'], shelfLife: 'শুষ্ক স্থানে ১০ দিন', rating: 4.9, reviewCount: 82, stock: 27, featured: true, badge: 'ঋতুর স্বাদ'
  },
  {
    id: 'khir-04', slug: 'kheer-elach-laru', name: 'ক্ষীর-এলাচ লারু', category: 'ক্ষীর',
    price: 460, image: './images/kheer-laru.svg', pieces: 10, weight: 'প্রায় ৩২০ গ্রাম',
    shortDescription: 'ঘন দুধ ও এলাচের রাজকীয়, মোলায়েম স্বাদ।',
    description: 'দুধ দীর্ঘসময় জ্বাল দিয়ে ঘন ক্ষীর তৈরি করে এলাচের সুগন্ধে হাতে বানানো হয় এই প্রিমিয়াম লারু।',
    ingredients: ['ঘন দুধ', 'চিনি', 'এলাচ', 'ঘি'], shelfLife: 'ফ্রিজে ৫ দিন', rating: 4.7, reviewCount: 61, stock: 18
  },
  {
    id: 'dry-05', slug: 'dry-fruit-laru', name: 'ড্রাই ফ্রুট এনার্জি লারু', category: 'ড্রাই ফ্রুট',
    price: 590, oldPrice: 650, image: './images/dryfruit-laru.svg', pieces: 10, weight: 'প্রায় ৩০০ গ্রাম',
    shortDescription: 'খেজুর, কাজু, বাদাম ও কিশমিশের পুষ্টিকর কম্বিনেশন।',
    description: 'ব্যস্ত দিন, ওয়ার্কআউট বা স্বাস্থ্যসচেতন স্ন্যাকের জন্য খেজুর ও বাদামভিত্তিক এনার্জি লারু। এতে আলাদা চিনি যোগ করা হয় না।',
    ingredients: ['খেজুর', 'কাজুবাদাম', 'কাঠবাদাম', 'কিশমিশ', 'তিল'], shelfLife: 'এয়ারটাইট বক্সে ১৪ দিন', rating: 4.8, reviewCount: 74, stock: 22, featured: true, badge: 'চিনি ছাড়া'
  },
  {
    id: 'cho-06', slug: 'chocolate-laru', name: 'চকলেট বাদাম লারু', category: 'চকলেট',
    price: 520, image: './images/chocolate-laru.svg', pieces: 10, weight: 'প্রায় ৩২০ গ্রাম',
    shortDescription: 'কোকো ও বাদামের আধুনিক স্বাদে শিশু-কিশোরদের পছন্দ।',
    description: 'বাংলার লারুকে আধুনিক রূপ দিতে কোকো, বাদাম ও দুধের মিশ্রণে তৈরি। অতিরিক্ত মিষ্টি নয়, কিন্তু স্বাদে সমৃদ্ধ।',
    ingredients: ['কোকো', 'দুধ', 'কাজুবাদাম', 'নারকেল', 'চিনি'], shelfLife: 'ফ্রিজে ৮ দিন', rating: 4.6, reviewCount: 55, stock: 29
  },
  {
    id: 'combo-07', slug: 'family-combo', name: 'পারিবারিক পছন্দ কম্বো', category: 'কম্বো',
    price: 749, oldPrice: 880, image: './images/combo-family.svg', pieces: 24, weight: 'প্রায় ৭৫০ গ্রাম',
    shortDescription: 'তিল, নারকেল, গুড় ও ক্ষীর—এক বাক্সে চারটি জনপ্রিয় স্বাদ।',
    description: 'পরিবার, অতিথি বা ছোট আয়োজনের জন্য ২৪ পিসের ভারসাম্যপূর্ণ কম্বো। প্রতিটি স্বাদের ৬টি করে লারু থাকে।',
    ingredients: ['তিলের লারু ৬টি', 'নারকেলের লারু ৬টি', 'গুড়ের লারু ৬টি', 'ক্ষীরের লারু ৬টি'], shelfLife: 'প্যাকেটের নির্দেশনা অনুযায়ী', rating: 4.9, reviewCount: 149, stock: 20, featured: true, isCombo: true, badge: 'সবচেয়ে জনপ্রিয়'
  },
  {
    id: 'combo-08', slug: 'festival-gift-box', name: 'উৎসবের প্রিমিয়াম গিফট বক্স', category: 'কম্বো',
    price: 1299, oldPrice: 1490, image: './images/combo-festival.svg', pieces: 40, weight: 'প্রায় ১.২ কেজি',
    shortDescription: 'পাঁচ স্বাদের ৪০টি লারু, প্রিমিয়াম বক্স ও শুভেচ্ছা কার্ডসহ।',
    description: 'ঈদ, পূজা, জন্মদিন, বিয়ে বা কর্পোরেট উপহারের জন্য সাজানো প্রিমিয়াম বক্স। অর্ডারের সময় ছোট শুভেচ্ছা বার্তা যোগ করা যায়।',
    ingredients: ['তিল', 'নারকেল', 'গুড়', 'ক্ষীর', 'ড্রাই ফ্রুট'], shelfLife: 'প্যাকেটের নির্দেশনা অনুযায়ী', rating: 5, reviewCount: 88, stock: 14, featured: true, isCombo: true, badge: 'উপহারের সেরা পছন্দ'
  }
];

export const categories = ['সব', 'তিল', 'নারকেল', 'গুড়', 'ক্ষীর', 'ড্রাই ফ্রুট', 'চকলেট', 'কম্বো'] as const;
export const formatPrice = (value: number) => `৳${new Intl.NumberFormat('bn-BD').format(value)}`;
export const getProductBySlug = (slug?: string) => products.find((product) => product.slug === slug);
