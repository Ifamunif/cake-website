export type Category = 'all' | 'brownies' | 'chocolates' | 'mousse' | 'cookies' | 'hampers';

export interface PackOption {
  size: string; // e.g., "Pack of 4", "Box of 6", "Single Jar"
  price: number;
  originalPrice?: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  location?: string;
  verified: boolean;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: Category;
  description: string;
  price: number; // base price
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  secondaryImages?: string[];
  isEggless: boolean;
  isBestseller?: boolean;
  isNew?: boolean;
  isGlutenFree?: boolean;
  darkChocolatePercent?: number;
  packOptions: PackOption[];
  ingredients: string[];
  shelfLife: string;
  reheatingTips?: string;
  reviews: Review[];
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  image: string;
  selectedPack: PackOption;
  quantity: number;
  customMessage?: string;
  isGiftWrapped?: boolean;
}

export interface CustomBoxSelection {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  category: Category;
}

export type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'cod';

export interface ShippingDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  landmark?: string;
  preOrderDate: string;
  deliverySlot: 'morning' | 'evening';
  deliveryType: 'express' | 'pickup' | 'standard';
  specialInstructions?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  shipping: ShippingDetails;
  paymentMethod: PaymentMethod;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  giftWrapFee: number;
  total: number;
  promoCode?: string;
  orderDate: string;
  status: 'received' | 'baking' | 'packaging' | 'out_for_delivery' | 'delivered';
}

export interface FilterState {
  searchQuery: string;
  category: Category;
  dietary: {
    egglessOnly: boolean;
    glutenFreeOnly: boolean;
    bestsellersOnly: boolean;
  };
  priceRange: [number, number];
  sortBy: 'featured' | 'price-low' | 'price-high' | 'rating' | 'popular';
}
