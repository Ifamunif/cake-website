import { Product } from '../types';

import heroBrowniesImg from '../assets/images/hero_brownies_box_1786051804352.jpg';
import chocolatesImg from '../assets/images/artisanal_chocolates_1786051813320.jpg';
import mousseImg from '../assets/images/chocolate_mousse_jar_1786051823011.jpg';
import cookiesImg from '../assets/images/assorted_cookies_1786051837325.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'godwin-signature-brownies',
    name: 'Signature Fudgy Walnut Brownies',
    tagline: 'Not just a brownie, a whole mood.',
    category: 'brownies',
    description: 'Thick, ultra-fudgy Belgian chocolate brownies crafted with roasted walnuts, topped with a delicate crinkle crust and dusted with edible 24k gold leaf flakes. Freshly baked per order.',
    price: 480,
    originalPrice: 550,
    rating: 4.95,
    reviewCount: 142,
    image: heroBrowniesImg,
    isEggless: true,
    isBestseller: true,
    darkChocolatePercent: 70,
    packOptions: [
      { size: 'Box of 4', price: 480, originalPrice: 550 },
      { size: 'Box of 6', price: 690, originalPrice: 780 },
      { size: 'Box of 12 (Party Pack)', price: 1290, originalPrice: 1450 }
    ],
    ingredients: ['70% Belgian Dark Chocolate', 'Pure Butter', 'Dutch Cocoa', 'Californian Walnuts', 'Vanilla Bean Extract', 'Edible Gold Leaf'],
    shelfLife: '5 days at room temperature, up to 12 days refrigerated.',
    reheatingTips: 'Microwave for 12 seconds for a warm molten center. Pair with vanilla bean ice cream!',
    reviews: [
      {
        id: 'r1',
        author: 'Ananya S.',
        rating: 5,
        date: '2 days ago',
        comment: 'Hands down the most fudgy brownies in Bangalore! The crinkle top and walnut crunch were absolute perfection.',
        location: 'Indiranagar, Bangalore',
        verified: true
      },
      {
        id: 'r2',
        author: 'Rohan Mehta',
        rating: 5,
        date: '1 week ago',
        comment: 'Ordered for my wife’s birthday box. Super fresh, melted in the mouth and the packaging is so luxury!',
        location: 'Koramangala, Bangalore',
        verified: true
      }
    ]
  },
  {
    id: 'nutella-lava-brownie-bites',
    name: 'Nutella Overload Lava Brownies',
    tagline: 'Oozing warm Hazelnut Nutella core.',
    category: 'brownies',
    description: 'Decadent cocoa brownies stuffed with an insane center core of creamy hazelnut Nutella. Warm up before eating for an explosive Nutella lava flow.',
    price: 520,
    originalPrice: 600,
    rating: 4.9,
    reviewCount: 98,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    isEggless: true,
    isBestseller: true,
    packOptions: [
      { size: 'Box of 4', price: 520, originalPrice: 600 },
      { size: 'Box of 6', price: 750, originalPrice: 850 },
      { size: 'Box of 12', price: 1390, originalPrice: 1550 }
    ],
    ingredients: ['Hazelnut Nutella Spread', 'Belgian Cocoa', 'Butter', 'Wheat Flour', 'Sea Salt'],
    shelfLife: '4 days at room temp, 10 days refrigerated.',
    reheatingTips: 'Warm in microwave for 15 seconds to let Nutella melt completely.',
    reviews: [
      {
        id: 'r3',
        author: 'Priya K.',
        rating: 5,
        date: '3 days ago',
        comment: 'The Nutella pool inside is insane! Highly recommend ordering a box of 6.',
        location: 'HSR Layout, Bangalore',
        verified: true
      }
    ]
  },
  {
    id: 'salted-caramel-espresso-brownie',
    name: 'Salted Caramel & Espresso Brownies',
    tagline: 'Intense espresso notes balanced with gooey homemade caramel.',
    category: 'brownies',
    description: 'Freshly brewed Arabica espresso infused chocolate brownies drizzled with slow-cooked slow-burnt salted butter caramel and Maldon sea salt flakes.',
    price: 490,
    originalPrice: 560,
    rating: 4.88,
    reviewCount: 64,
    image: 'https://images.unsplash.com/photo-1589218436045-ee320057f443?auto=format&fit=crop&w=800&q=80',
    isEggless: false,
    isNew: true,
    darkChocolatePercent: 65,
    packOptions: [
      { size: 'Box of 4', price: 490, originalPrice: 560 },
      { size: 'Box of 6', price: 720, originalPrice: 800 }
    ],
    ingredients: ['Arabica Coffee Beans', 'Maldon Sea Salt', 'Homemade Caramel', '70% Cocoa', 'Butter'],
    shelfLife: '6 days refrigerated.',
    reheatingTips: 'Enjoy cold or slightly warmed.',
    reviews: []
  },
  {
    id: 'artisanal-gold-chocolate-bars',
    name: 'Artisanal Gold-Dusted Chocolate Bars',
    tagline: 'Crafted with passion, meant to indulge.',
    category: 'chocolates',
    description: 'Hand-poured dark chocolate bars infused with roasted pistachios, dried raspberries, and finished with 24k gold leaf dust. A regal chocolate luxury.',
    price: 390,
    originalPrice: 450,
    rating: 4.96,
    reviewCount: 112,
    image: chocolatesImg,
    isEggless: true,
    isBestseller: true,
    isGlutenFree: true,
    darkChocolatePercent: 72,
    packOptions: [
      { size: 'Pack of 2 Bars (150g)', price: 390, originalPrice: 450 },
      { size: 'Pack of 4 Bars (300g)', price: 720, originalPrice: 850 },
      { size: 'Luxury Gift Tin (6 Bars)', price: 1080, originalPrice: 1250 }
    ],
    ingredients: ['72% Dark Chocolate', 'Pistachios', 'Freeze-dried Raspberries', '24K Edible Gold', 'Cocoa Butter'],
    shelfLife: '30 days in a cool dry place.',
    reviews: [
      {
        id: 'r4',
        author: 'Vikram R.',
        rating: 5,
        date: '5 days ago',
        comment: 'Rich, smooth, not overly sweet. You can taste the quality cocoa.',
        location: 'Whitefield, Bangalore',
        verified: true
      }
    ]
  },
  {
    id: 'godwins-red-foil-heart-bonbons',
    name: 'Handcrafted Heart Pralines & Truffles',
    tagline: 'Wrapped with love in glossy red foil.',
    category: 'chocolates',
    description: 'Silky smooth French chocolate ganache pralines with hazelnut gianduja fillings, carefully wrapped in vibrant red foil. The ultimate romantic or anniversary treat.',
    price: 550,
    originalPrice: 650,
    rating: 4.92,
    reviewCount: 87,
    image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80',
    isEggless: true,
    isGlutenFree: true,
    isBestseller: true,
    packOptions: [
      { size: 'Gift Box of 9 Pralines', price: 550, originalPrice: 650 },
      { size: 'Luxury Heart Box of 16', price: 920, originalPrice: 1100 }
    ],
    ingredients: ['French Couverture Chocolate', 'Roasted Hazelnut Paste', 'Cream', 'Vanilla'],
    shelfLife: '20 days in a cool place (below 22°C).',
    reviews: []
  },
  {
    id: 'belgian-chocolate-mousse-jar',
    name: 'Belgian Chocolate Mousse Jar',
    tagline: 'Light as air, velvet smooth indulgence.',
    category: 'mousse',
    description: 'Layered dark chocolate mousse prepared with whipped French cream, dark cocoa nibs, topped with fresh vanilla bean whipped cream and dark chocolate curls.',
    price: 280,
    originalPrice: 320,
    rating: 4.98,
    reviewCount: 175,
    image: mousseImg,
    isEggless: true,
    isBestseller: true,
    isGlutenFree: true,
    packOptions: [
      { size: 'Single Glass Jar (200ml)', price: 280, originalPrice: 320 },
      { size: 'Duo Pack (2 Jars)', price: 520, originalPrice: 600 },
      { size: 'Party Pack of 4 Jars', price: 980, originalPrice: 1150 }
    ],
    ingredients: ['Belgian Dark Chocolate 60%', 'Heavy Dairy Cream', 'Vanilla Bean', 'Dark Chocolate Shavings'],
    shelfLife: '3 days under continuous refrigeration.',
    reheatingTips: 'Serve ice-cold directly from the jar!',
    reviews: [
      {
        id: 'r5',
        author: 'Sanjana Nair',
        rating: 5,
        date: 'Yesterday',
        comment: 'So airy and rich! My family devoured both jars in one evening.',
        location: 'JP Nagar, Bangalore',
        verified: true
      }
    ]
  },
  {
    id: 'chunky-gourmet-cookie-stack',
    name: 'Chunky Homemade Chocolate Chip Cookies',
    tagline: 'Crispy edges, soft chewy center, mega chocolate chunks.',
    category: 'cookies',
    description: 'Classic NYC-style oversized cookies loaded with pools of semi-sweet dark chocolate chunks and a touch of sea salt.',
    price: 360,
    originalPrice: 420,
    rating: 4.89,
    reviewCount: 110,
    image: cookiesImg,
    isEggless: true,
    isBestseller: true,
    packOptions: [
      { size: 'Box of 4 Chunky Cookies', price: 360, originalPrice: 420 },
      { size: 'Box of 8 Chunky Cookies', price: 680, originalPrice: 780 }
    ],
    ingredients: ['Brown Sugar', 'Pure Butter', 'Dark Chocolate Chunks 55%', 'Sea Salt', 'Flour'],
    shelfLife: '7 days in airtight cookie jar.',
    reheatingTips: 'Microwave for 10 seconds for a freshly baked gooey warmth.',
    reviews: []
  },
  {
    id: 'double-dark-chocolate-cookie',
    name: 'Double Dark Cocoa & Walnut Cookies',
    tagline: 'Deep dark cocoa dough loaded with roasted walnuts.',
    category: 'cookies',
    description: 'For true dark chocolate purists! Extra rich dark Dutch cocoa cookie dough packed with white chocolate chunks and toasted walnuts.',
    price: 380,
    originalPrice: 440,
    rating: 4.85,
    reviewCount: 53,
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80',
    isEggless: true,
    isNew: true,
    darkChocolatePercent: 70,
    packOptions: [
      { size: 'Box of 4 Cookies', price: 380, originalPrice: 440 },
      { size: 'Box of 8 Cookies', price: 720, originalPrice: 820 }
    ],
    ingredients: ['Dutch Dark Cocoa', 'White Chocolate Chunks', 'Walnut Kernels', 'Butter', 'Brown Sugar'],
    shelfLife: '7 days.',
    reviews: []
  },
  {
    id: 'godwins-grand-celebration-hamper',
    name: 'The Godwin’s Royal Gift Hamper',
    tagline: 'The ultimate luxury box for birthdays & festive gifting.',
    category: 'hampers',
    description: 'An elegant keepsake wooden box containing 4 Signature Fudgy Brownies, 2 Chocolate Mousse Jars, 1 Gold Chocolate Bar, 4 Pralines, and 2 Chunky Choc Cookies with personalized golden greeting ribbon.',
    price: 1890,
    originalPrice: 2200,
    rating: 5.0,
    reviewCount: 41,
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
    isEggless: true,
    isBestseller: true,
    packOptions: [
      { size: 'Signature Wooden Keepsake Box', price: 1890, originalPrice: 2200 },
      { size: 'Deluxe Grand Box + Silk Flowers', price: 2390, originalPrice: 2750 }
    ],
    ingredients: ['Assorted Brownies, Mousse Jars, Chocolate Bars, Truffles and Cookies.'],
    shelfLife: 'Varied per item (3 to 20 days). Packed with insulation ice pads.',
    reviews: [
      {
        id: 'r6',
        author: 'Kavita Reddy',
        rating: 5,
        date: '4 days ago',
        comment: 'Gifted this hamper to my client in Bangalore. The customized ribbon message and presentation were top notch!',
        location: 'MGD Road, Bangalore',
        verified: true
      }
    ]
  }
];

export const PROMO_CODES: Record<string, { discountPercent: number; description: string }> = {
  GODWIN10: { discountPercent: 10, description: '10% OFF on your order' },
  FIRSTTREAT: { discountPercent: 15, description: '15% OFF for new chocolate lovers' },
  BANGALOREDELIGHT: { discountPercent: 20, description: '20% OFF special pre-order discount' }
};

export const BANGALORE_PINCODES: Record<string, string> = {
  '560001': 'MG Road / Brigade Road',
  '560038': 'Indiranagar',
  '560095': 'Koramangala',
  '560102': 'HSR Layout',
  '560078': 'JP Nagar',
  '560066': 'Whitefield',
  '560037': 'Marathahalli',
  '560004': 'Basavanagudi',
  '560003': 'Malleshwaram',
  '560076': 'BTM Layout',
  '560100': 'Electronic City',
  '560092': 'Hebbal / Sahakar Nagar'
};
