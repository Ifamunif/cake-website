import React, { useState } from 'react';
import { X, Star, Heart, ShoppingBag, Flame, Clock, Sparkles, Check, MessageSquare } from 'lucide-react';
import { Product, PackOption } from '../types';

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, pack: PackOption, customMessage?: string) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
}

export const ProductQuickView: React.FC<ProductQuickViewProps> = ({
  product,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}) => {
  const [selectedPackIndex, setSelectedPackIndex] = useState(0);
  const [customMessage, setCustomMessage] = useState('');
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const activePack = product.packOptions[selectedPackIndex] || product.packOptions[0];

  const handleAdd = () => {
    onAddToCart(product, activePack, customMessage.trim() ? customMessage.trim() : undefined);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#0D0D0F] border border-white/10 rounded-2xl shadow-2xl overflow-hidden my-8 text-[#E0E0E0]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-[#E0E0E0]/70 hover:text-[#E0E0E0] bg-[#161618] hover:bg-white/10 rounded-full transition-colors border border-white/10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Left Column: Image & Highlights */}
          <div className="p-6 bg-[#0A0A0B] border-r border-white/5 flex flex-col justify-between">
            <div>
              <div className="relative rounded-xl overflow-hidden border border-white/10 aspect-square bg-[#161618]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Wishlist Button */}
                <button
                  onClick={() => onToggleWishlist(product)}
                  className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md transition-all ${
                    isWishlisted ? 'bg-[#C5A059] text-[#0A0A0B]' : 'bg-[#0A0A0B]/80 text-[#E0E0E0]'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>

                {/* Dietary Tags */}
                <div className="absolute bottom-3 left-3 flex flex-wrap gap-2">
                  {product.isEggless && (
                    <span className="bg-[#0A0A0B]/90 border border-[#25D366] text-[#25D366] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm">
                      100% Eggless
                    </span>
                  )}
                  {product.darkChocolatePercent && (
                    <span className="bg-[#0A0A0B]/90 border border-[#C5A059] text-[#C5A059] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm">
                      {product.darkChocolatePercent}% Belgian Dark
                    </span>
                  )}
                </div>
              </div>

              {/* Shelf Life & Reheating Tip */}
              <div className="mt-4 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-[#E0E0E0]/80 bg-[#161618] p-2.5 rounded-sm border border-white/5">
                  <Clock className="w-4 h-4 shrink-0 text-[#C5A059]" />
                  <span><strong>Freshness:</strong> {product.shelfLife}</span>
                </div>
                {product.reheatingTips && (
                  <div className="flex items-center gap-2 text-[#E0E0E0]/80 bg-[#161618] p-2.5 rounded-sm border border-white/5">
                    <Flame className="w-4 h-4 shrink-0 text-[#C5A059]" />
                    <span><strong>Bake Tip:</strong> {product.reheatingTips}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Details & Custom Order Form */}
          <div className="p-6 space-y-5 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
            <div className="space-y-4">
              
              {/* Category & Rating */}
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-widest font-bold text-[#C5A059] bg-[#161618] px-2.5 py-1 rounded-sm text-[10px] border border-white/5">
                  {product.category}
                </span>
                <div className="flex items-center gap-1 text-[#C5A059] font-bold">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{product.rating.toFixed(2)}</span>
                  <span className="text-[#E0E0E0]/40">({product.reviewCount} reviews)</span>
                </div>
              </div>

              {/* Title & Description */}
              <div>
                <h2 className="font-serif font-bold text-2xl text-[#E0E0E0] leading-snug">{product.name}</h2>
                <p className="text-xs text-[#C5A059] italic mt-1">&quot;{product.tagline}&quot;</p>
              </div>

              <p className="text-xs text-[#E0E0E0]/70 leading-relaxed font-sans">
                {product.description}
              </p>

              {/* Ingredients List */}
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5A059] mb-1.5">Handcrafted Ingredients</h4>
                <div className="flex flex-wrap gap-1.5">
                  {product.ingredients.map((ing, i) => (
                    <span key={i} className="text-[10px] bg-[#161618] border border-white/5 text-[#E0E0E0]/80 px-2.5 py-0.5 rounded-sm">
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              {/* Pack Size Selector */}
              <div>
                <label className="block text-[10px] font-bold text-[#C5A059] uppercase tracking-[0.2em] mb-2">
                  Choose Pack Size
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {product.packOptions.map((pack, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedPackIndex(idx)}
                      className={`p-2.5 rounded-sm text-left border transition-all flex items-center justify-between ${
                        selectedPackIndex === idx
                          ? 'bg-[#161618] border-[#C5A059] text-[#E0E0E0]'
                          : 'bg-[#161618]/60 border-white/5 text-[#E0E0E0]/60 hover:border-[#C5A059]/40'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-bold">{pack.size}</p>
                        <p className="text-xs font-mono font-bold text-[#C5A059]">₹{pack.price}</p>
                      </div>
                      {selectedPackIndex === idx && <Check className="w-4 h-4 text-[#C5A059]" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Gift Note / Message */}
              <div>
                <label className="block text-xs font-semibold text-[#E0E0E0]/80 mb-1 flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5 text-[#C5A059]" /> Add Custom Gift Message / Piping Text (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g., Happy Birthday Rahul! ❤️"
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  className="w-full bg-[#161618] text-xs text-[#E0E0E0] placeholder-[#E0E0E0]/40 rounded-sm px-3 py-2 border border-white/10 focus:border-[#C5A059] focus:outline-none"
                />
              </div>

            </div>

            {/* Price Total & Add Button */}
            <div className="pt-4 border-t border-white/5 flex items-center gap-3">
              <div className="flex-1">
                <span className="text-[10px] text-[#E0E0E0]/50 uppercase tracking-widest block">Total Price</span>
                <span className="font-serif font-extrabold text-2xl text-[#C5A059]">₹{activePack.price}</span>
              </div>

              <button
                onClick={handleAdd}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-sm font-bold text-xs uppercase tracking-widest transition-all ${
                  added
                    ? 'bg-[#25D366] text-[#0A0A0B]'
                    : 'bg-[#C5A059] hover:bg-[#D8B46E] text-[#0A0A0B]'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" /> Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" /> Add To Bag
                  </>
                )}
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
