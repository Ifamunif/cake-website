import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductQuickView } from './components/ProductQuickView';
import { ProductSearchFilter } from './components/ProductSearchFilter';
import { CustomBoxBuilder } from './components/CustomBoxBuilder';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import { InstagramGrid } from './components/InstagramGrid';
import { WishlistModal } from './components/WishlistModal';
import { Footer } from './components/Footer';

import { PRODUCTS } from './data/products';
import { Product, Category, FilterState, CartItem, PackOption, CustomBoxSelection, Order } from './types';

export default function App() {
  // Navigation & Category state
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  // Filter State
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    category: 'all',
    dietary: {
      egglessOnly: false,
      glutenFreeOnly: false,
      bestsellersOnly: false,
    },
    priceRange: [200, 2500],
    sortBy: 'featured',
  });

  // Cart & Wishlist State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);

  // Modals state
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  // Pre-order configuration passed to checkout
  const [checkoutParams, setCheckoutParams] = useState<{
    discount: number;
    promoCode?: string;
    preOrderDate: string;
    deliverySlot: 'morning' | 'evening';
    isGiftWrapped: boolean;
  }>({
    discount: 0,
    preOrderDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    deliverySlot: 'evening',
    isGiftWrapped: false,
  });

  const categories: { id: Category; label: string }[] = [
    { id: 'all', label: 'All Indulgences' },
    { id: 'brownies', label: 'Fudgy Brownies' },
    { id: 'chocolates', label: 'Artisanal Chocolates' },
    { id: 'mousse', label: 'Mousse Jars' },
    { id: 'cookies', label: 'Chunky Cookies' },
    { id: 'hampers', label: 'Luxury Gift Hampers' },
  ];

  // Sync category changes between Header & Filter
  const handleSelectCategory = (cat: Category) => {
    setActiveCategory(cat);
    setFilters(prev => ({ ...prev, category: cat }));
  };

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    if (newFilters.category !== activeCategory) {
      setActiveCategory(newFilters.category);
    }
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Search query check
      if (filters.searchQuery.trim()) {
        const query = filters.searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesTagline = product.tagline.toLowerCase().includes(query);
        const matchesDesc = product.description.toLowerCase().includes(query);
        const matchesIngredients = product.ingredients.some(i => i.toLowerCase().includes(query));
        if (!matchesName && !matchesTagline && !matchesDesc && !matchesIngredients) {
          return false;
        }
      }

      // Category check
      if (filters.category !== 'all' && product.category !== filters.category) {
        return false;
      }

      // Dietary checks
      if (filters.dietary.egglessOnly && !product.isEggless) return false;
      if (filters.dietary.glutenFreeOnly && !product.isGlutenFree) return false;
      if (filters.dietary.bestsellersOnly && !product.isBestseller) return false;

      // Price range check
      if (product.price > filters.priceRange[1]) return false;

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price-low') return a.price - b.price;
      if (filters.sortBy === 'price-high') return b.price - a.price;
      if (filters.sortBy === 'rating') return b.rating - a.rating;
      if (filters.sortBy === 'popular') return b.reviewCount - a.reviewCount;
      return 0; // featured default
    });
  }, [filters]);

  // Cart Handlers
  const handleAddToCart = (product: Product, pack: PackOption, customMessage?: string) => {
    const cartItemId = `${product.id}-${pack.size}`;
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.id === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        if (customMessage) updated[existingIndex].customMessage = customMessage;
        return updated;
      } else {
        return [
          ...prev,
          {
            id: cartItemId,
            productId: product.id,
            name: product.name,
            image: product.image,
            selectedPack: pack,
            quantity: 1,
            customMessage,
          },
        ];
      }
    });
  };

  const handleAddCustomBoxToCart = (
    boxName: string,
    items: CustomBoxSelection[],
    totalPrice: number,
    ribbonColor: string,
    giftNote: string
  ) => {
    const boxId = `custom-box-${Date.now()}`;
    const itemsDescription = items.map(i => `${i.quantity}x ${i.name}`).join(', ');
    const noteText = `Ribbon: ${ribbonColor}${giftNote ? ` | Note: "${giftNote}"` : ''} [${itemsDescription}]`;

    const customCartItem: CartItem = {
      id: boxId,
      productId: 'custom-godwins-box',
      name: boxName,
      image: items[0]?.image || PRODUCTS[0].image,
      selectedPack: {
        size: `Custom Assorted Pack (${items.reduce((a, b) => a + b.quantity, 0)} items)`,
        price: totalPrice,
      },
      quantity: 1,
      customMessage: noteText,
    };

    setCart(prev => [...prev, customCartItem]);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart(prev =>
      prev
        .map(item => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  // Wishlist Handlers
  const handleToggleWishlist = (product: Product) => {
    setWishlist(prev => {
      const exists = prev.some(item => item.id === product.id);
      if (exists) return prev.filter(item => item.id !== product.id);
      return [...prev, product];
    });
  };

  // Proceed to Checkout
  const handleProceedToCheckout = (
    discountAmount: number,
    appliedPromoCode: string,
    preOrderDate: string,
    deliverySlot: 'morning' | 'evening',
    isGiftWrapped: boolean
  ) => {
    setCheckoutParams({
      discount: discountAmount,
      promoCode: appliedPromoCode || undefined,
      preOrderDate,
      deliverySlot,
      isGiftWrapped,
    });
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderPlaced = (order: Order) => {
    setIsCheckoutOpen(false);
    setCart([]);
    setCompletedOrder(order);
  };

  const subtotal = cart.reduce((acc, item) => acc + item.selectedPack.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#E0E0E0] font-sans selection:bg-[#C5A059] selection:text-[#0A0A0B] antialiased">
      
      {/* Header */}
      <Header
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        searchQuery={filters.searchQuery}
        onSearchChange={(q) => setFilters(prev => ({ ...prev, searchQuery: q }))}
        cartCount={cart.reduce((acc, i) => acc + i.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenCustomBox={() => {
          const el = document.getElementById('custom-box-builder-section');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
        allProducts={PRODUCTS}
        onSelectProduct={(p) => setQuickViewProduct(p)}
      />

      {/* Hero Banner */}
      <Hero
        onExploreClick={() => {
          const el = document.getElementById('catalog-section');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
        onCustomBoxClick={() => {
          const el = document.getElementById('custom-box-builder-section');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Main Catalog Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="catalog-section">
        
        {/* Instant Search & Filter Bar */}
        <ProductSearchFilter
          categories={categories}
          filters={filters}
          onFilterChange={handleFilterChange}
          totalResults={filteredProducts.length}
        />

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={(p) => setQuickViewProduct(p)}
                onAddToCart={handleAddToCart}
                isWishlisted={wishlist.some(w => w.id === product.id)}
                onToggleWishlist={handleToggleWishlist}
              />
            ))}
          </div>
        ) : (
          <div className="bg-[#0D0D0F] border border-white/10 rounded-3xl p-12 text-center space-y-4">
            <p className="text-[#C5A059] font-serif font-bold text-xl">No treats matched your search criteria.</p>
            <p className="text-xs text-[#E0E0E0]/60 max-w-md mx-auto">
              Try adjusting your dietary filters or searching for terms like &quot;Nutella&quot;, &quot;Walnut&quot;, &quot;Mousse&quot;, or &quot;Praline&quot;.
            </p>
            <button
              onClick={() => handleFilterChange({
                searchQuery: '',
                category: 'all',
                dietary: { egglessOnly: false, glutenFreeOnly: false, bestsellersOnly: false },
                priceRange: [200, 2500],
                sortBy: 'featured',
              })}
              className="bg-[#C5A059] text-[#0A0A0B] font-bold text-xs uppercase tracking-widest px-6 py-2.5 rounded-sm hover:brightness-110"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Custom Box Builder Section */}
        <div id="custom-box-builder-section">
          <CustomBoxBuilder
            products={PRODUCTS}
            onAddCustomBoxToCart={handleAddCustomBoxToCart}
          />
        </div>

        {/* Instagram Social Feed Section */}
        <InstagramGrid />

      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Drawers */}
      <ProductQuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        isWishlisted={quickViewProduct ? wishlist.some(w => w.id === quickViewProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        subtotal={subtotal}
        discount={checkoutParams.discount}
        promoCode={checkoutParams.promoCode}
        preOrderDate={checkoutParams.preOrderDate}
        deliverySlot={checkoutParams.deliverySlot}
        isGiftWrapped={checkoutParams.isGiftWrapped}
        onOrderPlaced={handleOrderPlaced}
      />

      <OrderConfirmationModal
        order={completedOrder}
        onClose={() => setCompletedOrder(null)}
      />

      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlist={wishlist}
        onRemoveFromWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

    </div>
  );
}
