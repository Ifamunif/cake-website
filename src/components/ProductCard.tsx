import React, { useState } from 'react';
import { Heart, Star, Eye, Plus, Check } from 'lucide-react';
import { Product, PackOption } from '../types';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, pack: PackOption) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}) => {
  const [selectedPackIndex, setSelectedPackIndex] = useState(0);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const activePack = product.packOptions[selectedPackIndex] || product.packOptions[0];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, activePack);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1200);
  };

  return (
    <div className="group bg-[#0D0D0F] border border-white/5 hover:border-[#C5A059]/40 rounded-xl overflow-hidden transition-all duration-300 flex flex-col justify-between">
      
      {/* Top Image Section */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#161618] cursor-pointer" onClick={() => onQuickView(product)}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
          referrerPolicy="no-referrer"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isEggless && (
            <span className="bg-[#0A0A0B]/90 backdrop-blur-sm border border-[#25D366]/40 text-[#25D366] text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-sm flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" /> Eggless
            </span>
          )}
          {product.isBestseller && (
            <span className="bg-[#C5A059] text-[#0A0A0B] text-[9px] font-extrabold px-2.5 py-0.5 rounded-sm uppercase tracking-widest">
              Bestseller
            </span>
          )}
          {product.isNew && (
            <span className="bg-white/90 text-[#0A0A0B] text-[9px] font-extrabold px-2.5 py-0.5 rounded-sm uppercase tracking-widest">
              New
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all ${
            isWishlisted
              ? 'bg-[#C5A059] text-[#0A0A0B]'
              : 'bg-[#0A0A0B]/70 text-[#E0E0E0] hover:text-[#C5A059]'
          }`}
          aria-label="Add to Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Floating Overlay Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="absolute inset-x-4 bottom-3 bg-[#161618]/90 hover:bg-[#C5A059] text-[#E0E0E0] hover:text-[#0A0A0B] text-xs font-bold uppercase tracking-wider py-2 rounded-sm border border-white/10 transition-all opacity-0 group-hover:opacity-100 flex items-center justify-center gap-1.5 backdrop-blur-sm shadow-lg"
        >
          <Eye className="w-3.5 h-3.5" /> Quick View
        </button>
      </div>

      {/* Product Content Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-1 text-xs">
            <div className="flex items-center text-[#C5A059]">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="ml-1 font-bold">{product.rating.toFixed(2)}</span>
            </div>
            <span className="text-[#E0E0E0]/40 text-[11px]">({product.reviewCount})</span>
          </div>

          {/* Title & Tagline */}
          <h3
            onClick={() => onQuickView(product)}
            className="font-serif font-bold text-base text-[#E0E0E0] group-hover:text-[#C5A059] transition-colors cursor-pointer leading-snug"
          >
            {product.name}
          </h3>
          <p className="text-xs text-[#E0E0E0]/60 font-medium line-clamp-1 mt-1">
            {product.tagline}
          </p>
        </div>

        {/* Pack Selector Dropdown */}
        {product.packOptions.length > 1 && (
          <div className="space-y-1">
            <label className="text-[9px] text-[#E0E0E0]/50 uppercase tracking-[0.2em] font-bold">Select Size</label>
            <select
              value={selectedPackIndex}
              onChange={(e) => setSelectedPackIndex(Number(e.target.value))}
              className="w-full bg-[#161618] text-[#E0E0E0] text-xs rounded-sm px-2.5 py-1.5 border border-white/10 focus:border-[#C5A059] focus:outline-none"
            >
              {product.packOptions.map((pack, idx) => (
                <option key={idx} value={idx}>
                  {pack.size} — ₹{pack.price}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Price & Add To Cart Action */}
        <div className="pt-2 border-t border-white/5 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-bold font-mono text-[#C5A059]">₹{activePack.price}</span>
              {activePack.originalPrice && (
                <span className="text-xs text-[#E0E0E0]/40 line-through">₹{activePack.originalPrice}</span>
              )}
            </div>
            <p className="text-[10px] text-[#E0E0E0]/50">{activePack.size}</p>
          </div>

          <button
            onClick={handleAddToCart}
            className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-sm transition-all ${
              addedAnimation
                ? 'bg-[#25D366] text-[#0A0A0B]'
                : 'bg-[#C5A059] hover:bg-[#D8B46E] text-[#0A0A0B]'
            }`}
          >
            {addedAnimation ? (
              <>
                <Check className="w-4 h-4" /> Added!
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" /> Add
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
