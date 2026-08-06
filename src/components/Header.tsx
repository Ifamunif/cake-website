import React, { useState, useRef, useEffect } from 'react';
import { Search, ShoppingBag, Heart, Menu, X, Sparkles, MapPin, Phone, Check } from 'lucide-react';
import { Product, Category } from '../types';

interface HeaderProps {
  categories: { id: Category; label: string }[];
  activeCategory: Category;
  onSelectCategory: (cat: Category) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenCustomBox: () => void;
  allProducts: Product[];
  onSelectProduct: (product: Product) => void;
}

export const Header: React.FC<HeaderProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenCustomBox,
  allProducts,
  onSelectProduct,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Filter products for instant header search overlay
  const searchResults = searchQuery.trim().length >= 2
    ? allProducts.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#0D0D0F] text-[#E0E0E0] shadow-2xl border-b border-white/5">
      {/* Top Announcement Bar */}
      <div className="bg-[#0A0A0B] text-xs py-2 px-4 border-b border-white/5 text-[#C5A059] flex flex-wrap items-center justify-between gap-2 font-medium">
        <div className="flex items-center gap-2 max-w-7xl mx-auto w-full justify-between">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 bg-[#161618] px-2.5 py-0.5 rounded-full text-[10px] text-[#C5A059] uppercase tracking-widest font-bold border border-white/5">
              <MapPin className="w-3 h-3 text-[#C5A059]" /> Bangalore Pre-Orders
            </span>
            <span className="hidden sm:inline text-[#E0E0E0]/70 text-[11px] tracking-wide">
              Freshly baked per order • Free local express delivery on orders over ₹999
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <a
              href="https://wa.me/918618850461"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-[#25D366] hover:text-[#C5A059] transition-colors font-medium text-[11px]"
            >
              <Phone className="w-3 h-3" /> WhatsApp: +91 861-8850461
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4">
          {/* Left: Mobile Menu Toggle & Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-[#C5A059] hover:bg-[#161618] rounded-lg transition-colors border border-white/5"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <div className="flex items-center gap-3 cursor-pointer" onClick={() => onSelectCategory('all')}>
              {/* Brand Logo Emblem */}
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C5A059] to-[#8C6221] p-0.5 flex items-center justify-center shadow-lg">
                <div className="w-full h-full bg-[#0D0D0F] rounded-full flex items-center justify-center border border-[#C5A059]/40">
                  <span className="font-serif font-bold text-lg text-[#C5A059] tracking-tighter">TG</span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-widest text-[#C5A059] underline decoration-1 underline-offset-4 leading-tight">
                  THE GODWIN’S
                </span>
                <span className="text-[9px] tracking-[0.2em] text-[#E0E0E0]/60 uppercase font-sans font-bold mt-0.5">
                  Bespoke Bakery • Bangalore
                </span>
              </div>
            </div>
          </div>

          {/* Center: Search Bar with Live Instant Overlay */}
          <div className="hidden md:flex flex-1 max-w-md relative" ref={searchRef}>
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search collection (brownies, truffles, mousse)..."
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setIsSearchFocused(true);
                }}
                onFocus={() => setIsSearchFocused(true)}
                className="w-full bg-[#161618] text-[#E0E0E0] placeholder-[#E0E0E0]/40 text-xs rounded-full pl-10 pr-10 py-2.5 border border-white/10 focus:outline-none focus:border-[#C5A059] transition-colors"
              />
              <Search className="w-4 h-4 text-[#C5A059] absolute left-3.5 top-2.5 opacity-80" />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-2.5 text-[#E0E0E0]/50 hover:text-[#E0E0E0]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Instant Search Results Dropdown */}
            {isSearchFocused && searchQuery.trim().length >= 2 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-[#0D0D0F] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50 divide-y divide-white/5">
                <div className="p-2 text-[10px] font-bold text-[#C5A059] uppercase tracking-[0.2em] bg-[#0A0A0B]">
                  Search Results ({searchResults.length})
                </div>
                {searchResults.length > 0 ? (
                  searchResults.map(product => (
                    <div
                      key={product.id}
                      onClick={() => {
                        onSelectProduct(product);
                        setIsSearchFocused(false);
                      }}
                      className="p-3 flex items-center gap-3 hover:bg-[#161618] cursor-pointer transition-colors"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-12 object-cover rounded border border-white/10"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-serif font-medium text-[#E0E0E0] truncate">{product.name}</p>
                        <p className="text-[10px] text-[#E0E0E0]/60 truncate">{product.tagline}</p>
                      </div>
                      <span className="text-xs font-mono text-[#C5A059]">₹{product.price}</span>
                    </div>
                  ))
                ) : (
                  <div className="p-4 text-center text-xs text-[#E0E0E0]/50">
                    No treats found matching &quot;{searchQuery}&quot;
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Actions (Custom Box, Wishlist, Cart) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Custom Box Builder CTA */}
            <button
              onClick={onOpenCustomBox}
              className="hidden sm:flex items-center gap-1.5 bg-[#C5A059] hover:brightness-110 text-[#0A0A0B] text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-sm transition-all shadow-md"
            >
              <Sparkles className="w-3.5 h-3.5 fill-current" /> Custom Box
            </button>

            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              className="p-2 text-[#E0E0E0]/80 hover:text-[#C5A059] bg-[#161618] border border-white/5 rounded-full relative transition-colors"
              aria-label="View Saved Wishlist"
            >
              <Heart className="w-4 h-4" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C5A059] text-[#0A0A0B] text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Drawer Toggle */}
            <button
              onClick={onOpenCart}
              className="flex items-center gap-2 bg-[#161618] border border-white/10 hover:border-[#C5A059]/40 text-[#E0E0E0] px-3.5 py-2 rounded-full transition-all relative"
              aria-label="Open Cart"
            >
              <ShoppingBag className="w-4 h-4 text-[#C5A059]" />
              <span className="text-xs font-medium uppercase tracking-wider hidden sm:inline text-[11px]">Bag</span>
              {cartCount > 0 && (
                <span className="bg-[#C5A059] text-[#0A0A0B] text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="mt-3 md:hidden">
          <div className="relative">
            <input
              type="text"
              placeholder="Search collection..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-[#161618] text-[#E0E0E0] placeholder-[#E0E0E0]/40 text-xs rounded-full pl-9 pr-8 py-2 border border-white/10 focus:outline-none focus:border-[#C5A059]"
            />
            <Search className="w-3.5 h-3.5 text-[#C5A059] absolute left-3 top-2.5 opacity-80" />
          </div>
        </div>

        {/* Desktop Category Bar */}
        <nav className="hidden md:flex items-center justify-center gap-2 mt-4 pt-3 border-t border-white/5">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-4 py-1.5 rounded-full text-xs tracking-wider uppercase transition-all ${
                  isActive
                    ? 'bg-[#C5A059] text-[#0A0A0B] font-bold'
                    : 'text-[#E0E0E0]/60 hover:text-[#C5A059] hover:bg-[#161618]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0D0D0F] border-t border-white/5 px-4 py-4 space-y-3">
          <div className="text-[10px] text-[#C5A059] uppercase tracking-[0.2em] mb-2 font-bold">Categories</div>
          <div className="grid grid-cols-2 gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  onSelectCategory(cat.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-[#C5A059] text-[#0A0A0B] font-bold'
                    : 'bg-[#161618] text-[#E0E0E0]/80 hover:bg-white/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                onOpenCustomBox();
                setIsMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 bg-[#C5A059] text-[#0A0A0B] text-xs font-bold uppercase tracking-widest py-2.5 rounded-sm shadow-md"
            >
              <Sparkles className="w-4 h-4 fill-current" /> Build Custom Box
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
