import React from 'react';
import { X, Heart, Trash2, ShoppingBag } from 'lucide-react';
import { Product, PackOption } from '../types';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onAddToCart: (product: Product, pack: PackOption) => void;
}

export const WishlistModal: React.FC<WishlistModalProps> = ({
  isOpen,
  onClose,
  wishlist,
  onRemoveFromWishlist,
  onAddToCart,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#0D0D0F] border border-white/10 rounded-2xl shadow-2xl overflow-hidden text-[#E0E0E0] my-8 p-6 space-y-4">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500 fill-current" />
            <h2 className="font-serif font-bold text-lg text-[#E0E0E0]">Saved Wishlist ({wishlist.length})</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#E0E0E0]/70 hover:text-[#E0E0E0] bg-[#161618] rounded-full border border-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {wishlist.length === 0 ? (
          <div className="py-12 text-center space-y-3">
            <Heart className="w-12 h-12 text-[#E0E0E0]/20 mx-auto" />
            <p className="text-sm text-[#E0E0E0]/50">Your wishlist is currently empty.</p>
          </div>
        ) : (
          <div className="max-h-[60vh] overflow-y-auto space-y-3 divide-y divide-white/5">
            {wishlist.map((item) => (
              <div key={item.id} className="pt-3 first:pt-0 flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 object-cover rounded-md border border-white/10 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-serif font-bold text-sm text-[#E0E0E0] truncate">{item.name}</h4>
                  <p className="text-xs text-[#C5A059] font-mono font-bold">₹{item.price}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      onAddToCart(item, item.packOptions[0]);
                    }}
                    className="bg-[#C5A059] hover:bg-[#D8B46E] text-[#0A0A0B] text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-sm flex items-center gap-1"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" /> Add
                  </button>

                  <button
                    onClick={() => onRemoveFromWishlist(item)}
                    className="p-1.5 text-[#E0E0E0]/40 hover:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
