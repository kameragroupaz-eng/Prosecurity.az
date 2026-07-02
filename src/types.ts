export type UserRole = 'customer' | 'dealer' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  fullName: string;
  role: UserRole;
  phone?: string;
  companyName?: string;
  isApprovedDealer?: boolean;
  isActive: boolean;
  createdAt: string;
}

export interface Product {
  id: string;
  name: {
    az: string;
    en: string;
    ru: string;
  };
  code: string;
  brand: string;
  category: string;
  retailPrice: number;
  dealerPrice: number;
  stock: number;
  badge?: 'new' | 'sale' | 'hot' | 'featured';
  images: string[];
  description: {
    az: string;
    en: string;
    ru: string;
  };
  specifications: {
    name: { az: string; en: string; ru: string };
    value: { az: string; en: string; ru: string };
  }[];
  variants?: {
    name: { az: string; en: string; ru: string };
    options: string[];
  }[];
}

export interface Category {
  id: string;
  name: {
    az: string;
    en: string;
    ru: string;
  };
  description: {
    az: string;
    en: string;
    ru: string;
  };
  icon: string; // Lucide icon name
}

export interface Order {
  id: string;
  userId?: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  customerRole: UserRole;
  items: {
    productId: string;
    name: string;
    code: string;
    price: number;
    quantity: number;
    variantSelected?: string;
  }[];
  totalAmount: number;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: string;
  channel: 'whatsapp' | 'web';
}

export interface BlogPost {
  id: string;
  title: {
    az: string;
    en: string;
    ru: string;
  };
  content: {
    az: string;
    en: string;
    ru: string;
  };
  excerpt: {
    az: string;
    en: string;
    ru: string;
  };
  category: string;
  image: string;
  author: string;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  details: string;
  timestamp: string;
  userEmail?: string;
}

export interface SiteSettings {
  companyName: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: {
    az: string;
    en: string;
    ru: string;
  };
  workingHours: {
    az: string;
    en: string;
    ru: string;
  };
  instagram: string;
  tiktok: string;
  facebook?: string;
  youtube?: string;
  // Template settings for real-time remote editing
  heroTitleAz?: string;
  heroSubtitleAz?: string;
  homeBannerUrl?: string;
  homePromoTextAz?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  variantSelected?: string;
}

export type Language = 'az' | 'en' | 'ru';
