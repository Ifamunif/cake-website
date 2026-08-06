import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, Calendar, Clock, Tag, ShoppingBag, ArrowRight, Gift, Check, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types';
import { PROMO_CODES } from '../data/products';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: (
    promoDiscount: number,
    appliedPromoCode: string,
    preOrderDate: string,
    deliverySlot: 'morning' | 'evening',
    isGiftWrapped: boolean
  ) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');
  
  // Tomorrow's date default for fresh baking pre-order
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const defaultDateStr = tomorrow.toISOString().split('T')[0];

  const [preOrderDate, setPreOrderDate] = useState(defaultDateStr);
  const [deliverySlot, setDeliverySlot] = useState<'morning' | 'evening'>('evening');
  const [isGiftWrapped, setIsGiftWrapped] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.selectedPack.price * item.quantity, 0);

  // Promo discount calculation
  const discountPercent = appliedPromo ? PROMO_CODES[appliedPromo]?.discountPercent || 0 : 0;
  const discountAmount = Math.round((subtotal * discountPercent) / 100);

  // Free delivery threshold ₹999
  const freeDeliveryThreshold = 999;
  const deliveryFee = subtotal >= freeDeliveryThreshold || items.length === 0 ? 0 : 80;
  const giftWrapFee = isGiftWrapped ? 60 : 0;
  const total = Math.max(0, subtotal - discountAmount + deliveryFee + giftWrapFee);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoError('');
    } else {
      setPromoError('Invalid code! Try GODWIN10, FIRSTTREAT, or BANGALOREDELIGHT');
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoInput('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0D0D0F] border-l border-white/10 text-[#E0E0E0] flex flex-col justify-between shadow-2xl">
          
          {/* Cart Header */}
          <div className="p-5 bg-[#0A0A0B] border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#C5A059]" />
              <h2 className="font-serif font-bold text-lg text-[#E0E0E0]">Your Treat Bag</h2>
              <span className="bg-[#C5A059] text-[#0A0A0B] text-xs font-bold px-2 py-0.5 rounded-sm">
                {items.reduce((acc, i) => acc + i.quantity, 0)}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-[#E0E0E0]/70 hover:text-[#E0E0E0] bg-[#161618] rounded-full border border-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Meter */}
          <div className="bg-[#161618]/60 px-5 py-2.5 border-b border-white/5 text-xs">
            {subtotal >= freeDeliveryThreshold ? (
              <p className="text-[#25D366] font-bold flex items-center gap-1.5">
                <Check className="w-4 h-4" /> You unlocked FREE Bangalore Express Delivery!
              </p>
            ) : (
              <div>
                <p className="text-[#E0E0E0]/80">
                  Add <strong className="text-[#C5A059]">₹{freeDeliveryThreshold - subtotal}</strong> more for FREE Express Delivery
                </p>
                <div className="w-full bg-[#0A0A0B] h-1.5 rounded-full mt-1.5 overflow-hidden border border-white/5">
                  <div
                    className="bg-[#C5A059] h-full transition-all duration-300"
                    style={{ width: `${Math.min(100, (subtotal / freeDeliveryThreshold) * 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Cart Items Scroll Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 divide-y divide-white/5">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="w-16 h-16 rounded-full bg-[#161618] border border-white/10 flex items-center justify-center text-[#C5A059]">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-[#E0E0E0]">Your bag is empty</h3>
                  <p className="text-xs text-[#E0E0E0]/60 mt-1 max-w-xs">
                    Explore our fudgy brownies, artisanal chocolates, and mousse jars to fill your bag!
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="bg-[#C5A059] hover:bg-[#D8B46E] text-[#0A0A0B] font-bold text-xs uppercase tracking-wider px-6 py-2.5 rounded-sm"
                >
                  Start Indulging
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="pt-4 first:pt-0 flex gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-md border border-white/10 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-serif font-bold text-sm text-[#E0E0E0] leading-snug truncate">{item.name}</h4>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-[#E0E0E0]/40 hover:text-red-400 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-xs text-[#C5A059] font-medium">{item.selectedPack.size}</p>
                    
                    {item.customMessage && (
                      <p className="text-[10px] text-[#E0E0E0]/80 italic bg-[#161618] px-2 py-0.5 rounded-sm border border-white/5">
                        Note: &quot;{item.customMessage}&quot;
                      </p>
                    )}

                    <div className="flex items-center justify-between pt-1">
                      <span className="font-bold font-mono text-sm text-[#C5A059]">
                        ₹{item.selectedPack.price * item.quantity}
                      </span>

                      {/* Quantity Modifiers */}
                      <div className="flex items-center gap-2 bg-[#161618] rounded-sm px-2 py-1 border border-white/10">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="text-[#E0E0E0]/70 hover:text-[#E0E0E0]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold font-mono px-1 text-[#E0E0E0]">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="text-[#E0E0E0]/70 hover:text-[#E0E0E0]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer & Pre-Order Config */}
          {items.length > 0 && (
            <div className="p-5 bg-[#0A0A0B] border-t border-white/5 space-y-4">
              
              {/* Pre-Order Date & Time Slot */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="block text-[10px] font-bold text-[#C5A059] uppercase tracking-wider mb-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> Pre-Order Date
                  </label>
                  <input
                    type="date"
                    min={defaultDateStr}
                    value={preOrderDate}
                    onChange={(e) => setPreOrderDate(e.target.value)}
                    className="w-full bg-[#161618] text-[#E0E0E0] text-xs rounded-sm px-2.5 py-1.5 border border-white/10 focus:border-[#C5A059]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#C5A059] uppercase tracking-wider mb-1 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Delivery Slot
                  </label>
                  <select
                    value={deliverySlot}
                    onChange={(e) => setDeliverySlot(e.target.value as 'morning' | 'evening')}
                    className="w-full bg-[#161618] text-[#E0E0E0] text-xs rounded-sm px-2.5 py-1.5 border border-white/10 focus:border-[#C5A059]"
                  >
                    <option value="morning">Morning (10 AM - 2 PM)</option>
                    <option value="evening">Evening (3 PM - 8 PM)</option>
                  </select>
                </div>
              </div>

              {/* Gift Wrap Checkbox */}
              <label className="flex items-center gap-2 text-xs bg-[#161618] p-2.5 rounded-sm border border-white/5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isGiftWrapped}
                  onChange={(e) => setIsGiftWrapped(e.target.checked)}
                  className="accent-[#C5A059]"
                />
                <Gift className="w-4 h-4 text-[#C5A059]" />
                <span className="flex-1 text-[#E0E0E0]/80">Add Godwin&apos;s Ribbon & Card (+₹60)</span>
              </label>

              {/* Promo Code Section */}
              <div>
                {appliedPromo ? (
                  <div className="flex items-center justify-between bg-[#161618] text-[#25D366] text-xs font-bold p-2.5 rounded-sm border border-[#25D366]/40">
                    <span className="flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5" /> Code &quot;{appliedPromo}&quot; Applied! ({PROMO_CODES[appliedPromo].discountPercent}% OFF)
                    </span>
                    <button onClick={handleRemovePromo} className="text-[#E0E0E0]/60 hover:text-red-400">
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Promo Code (GODWIN10)"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        className="flex-1 bg-[#161618] text-xs text-[#E0E0E0] uppercase rounded-sm px-3 py-1.5 border border-white/10 focus:border-[#C5A059]"
                      />
                      <button
                        onClick={handleApplyPromo}
                        className="bg-[#161618] hover:bg-[#C5A059] hover:text-[#0A0A0B] text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-sm transition-colors border border-white/10"
                      >
                        Apply
                      </button>
                    </div>
                    {promoError && <p className="text-[10px] text-red-400">{promoError}</p>}
                  </div>
                )}
              </div>

              {/* Pricing Breakdown */}
              <div className="space-y-1 text-xs border-t border-white/5 pt-2">
                <div className="flex justify-between text-[#E0E0E0]/70">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#25D366] font-semibold">
                    <span>Discount Savings</span>
                    <span>-₹{discountAmount}</span>
                  </div>
                )}
                {isGiftWrapped && (
                  <div className="flex justify-between text-[#E0E0E0]/70">
                    <span>Luxury Gift Wrap</span>
                    <span>₹60</span>
                  </div>
                )}
                <div className="flex justify-between text-[#E0E0E0]/70">
                  <span>Express Bangalore Delivery</span>
                  <span>{deliveryFee === 0 ? <strong className="text-[#25D366]">FREE</strong> : `₹${deliveryFee}`}</span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-[#C5A059] border-t border-white/5 pt-2 font-mono">
                  <span>Total Payable</span>
                  <span>₹{total}</span>
                </div>
              </div>

              {/* Proceed Button */}
              <button
                onClick={() => onProceedToCheckout(discountAmount, appliedPromo || '', preOrderDate, deliverySlot, isGiftWrapped)}
                className="w-full flex items-center justify-center gap-2 bg-[#C5A059] hover:bg-[#D8B46E] text-[#0A0A0B] font-extrabold text-xs uppercase tracking-widest py-3.5 rounded-sm transition-all"
              >
                Proceed to Secure Checkout <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[10px] text-center text-[#E0E0E0]/40 flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#25D366]" /> 256-Bit SSL Encrypted Payment Protection
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
