import React, { useState } from 'react';
import { Sparkles, Plus, Minus, Check, Gift, ShoppingBag, Trash2 } from 'lucide-react';
import { Product, CustomBoxSelection, PackOption } from '../types';

interface CustomBoxBuilderProps {
  products: Product[];
  onAddCustomBoxToCart: (
    boxName: string,
    items: CustomBoxSelection[],
    totalPrice: number,
    ribbonColor: string,
    giftNote: string
  ) => void;
}

export const CustomBoxBuilder: React.FC<CustomBoxBuilderProps> = ({
  products,
  onAddCustomBoxToCart,
}) => {
  const [boxCapacity, setBoxCapacity] = useState<4 | 6 | 12>(6);
  const [selections, setSelections] = useState<Record<string, number>>({});
  const [ribbonColor, setRibbonColor] = useState('Golden Silk');
  const [giftNote, setGiftNote] = useState('');
  const [addedSuccess, setAddedSuccess] = useState(false);

  // Filter products suitable for individual unit addition to custom box
  const boxableProducts = products.filter(p => p.category !== 'hampers');

  const totalItemsCount = Object.values(selections).reduce((a, b) => a + b, 0);
  const remainingSlots = boxCapacity - totalItemsCount;

  // Calculate box pricing
  const calculateTotalPrice = () => {
    if (boxCapacity === 4) return 490;
    if (boxCapacity === 6) return 720;
    return 1350;
  };

  const handleAddItem = (product: Product) => {
    if (totalItemsCount >= boxCapacity) return;
    setSelections(prev => ({
      ...prev,
      [product.id]: (prev[product.id] || 0) + 1,
    }));
  };

  const handleRemoveItem = (product: Product) => {
    setSelections(prev => {
      const current = prev[product.id] || 0;
      if (current <= 1) {
        const copy = { ...prev };
        delete copy[product.id];
        return copy;
      }
      return { ...prev, [product.id]: current - 1 };
    });
  };

  const handleClearBox = () => {
    setSelections({});
  };

  const handleAddToCart = () => {
    if (totalItemsCount !== boxCapacity) return;

    const formattedSelections: CustomBoxSelection[] = Object.entries(selections).map(([pid, qty]) => {
      const p = products.find(item => item.id === pid)!;
      return {
        productId: pid,
        name: p.name,
        image: p.image,
        price: p.price,
        quantity: qty,
        category: p.category,
      };
    });

    onAddCustomBoxToCart(
      `Custom Luxury Box of ${boxCapacity}`,
      formattedSelections,
      calculateTotalPrice(),
      ribbonColor,
      giftNote.trim()
    );

    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2000);
  };

  return (
    <section className="bg-[#0D0D0F] border border-white/5 rounded-2xl p-6 md:p-8 my-12 text-[#E0E0E0] shadow-2xl relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 bg-[#161618] border border-[#C5A059]/30 px-3.5 py-1 rounded-full text-[10px] font-bold text-[#C5A059] uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5 fill-current" /> Interactive Treat Builder
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#E0E0E0]">
            Build Your Custom Godwin’s Box
          </h2>
          <p className="text-xs sm:text-sm text-[#E0E0E0]/70">
            Mix and match your favorite brownies, gold chocolates, cookies, and mousse jars into a personalized luxury gift box.
          </p>
        </div>

        {/* Step 1: Select Capacity */}
        <div className="bg-[#161618] p-4 rounded-xl border border-white/5 space-y-3">
          <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5A059] text-center sm:text-left">
            1. Choose Box Size
          </label>
          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto sm:mx-0">
            {[4, 6, 12].map((cap) => (
              <button
                key={cap}
                onClick={() => {
                  setBoxCapacity(cap as 4 | 6 | 12);
                  setSelections({});
                }}
                className={`py-3 px-4 rounded-sm border text-center transition-all ${
                  boxCapacity === cap
                    ? 'bg-[#0D0D0F] border-[#C5A059] text-[#C5A059] font-bold'
                    : 'bg-[#0D0D0F]/50 border-white/5 text-[#E0E0E0]/60 hover:border-[#C5A059]/40'
                }`}
              >
                <div className="text-xs uppercase font-bold tracking-wider">Box of {cap}</div>
                <div className="text-[10px] font-mono text-[#E0E0E0]/50 mt-0.5">
                  ₹{cap === 4 ? 490 : cap === 6 ? 720 : 1350}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Progress Tracker */}
        <div className="bg-[#161618] p-4 rounded-xl border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="w-10 h-10 rounded-full bg-[#C5A059] text-[#0A0A0B] font-extrabold flex items-center justify-center text-sm shadow">
              {totalItemsCount}/{boxCapacity}
            </div>
            <div>
              <p className="text-sm font-bold text-[#E0E0E0]">
                {remainingSlots > 0 ? `Select ${remainingSlots} more treat${remainingSlots > 1 ? 's' : ''}` : '✨ Your Box is Ready!'}
              </p>
              <p className="text-xs text-[#C5A059]">
                {totalItemsCount === 0 ? 'Tap items below to fill your box' : 'Custom luxury packaging included'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            {totalItemsCount > 0 && (
              <button
                onClick={handleClearBox}
                className="text-xs text-[#E0E0E0]/60 hover:text-red-400 flex items-center gap-1 font-semibold px-3 py-1.5 rounded-sm border border-white/10 uppercase tracking-wider"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear Box
              </button>
            )}
          </div>
        </div>

        {/* Step 2: Item Selection Grid */}
        <div className="space-y-3">
          <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5A059]">
            2. Choose Your Indulgences ({totalItemsCount}/{boxCapacity})
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {boxableProducts.map((product) => {
              const qty = selections[product.id] || 0;
              return (
                <div
                  key={product.id}
                  className={`bg-[#161618] border rounded-xl p-3.5 flex items-center gap-3 transition-all ${
                    qty > 0 ? 'border-[#C5A059] bg-[#0D0D0F]' : 'border-white/5 hover:border-[#C5A059]/40'
                  }`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-14 h-14 object-cover rounded-md border border-white/10 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-serif font-bold text-[#E0E0E0] truncate">{product.name}</p>
                    <p className="text-[10px] text-[#E0E0E0]/60 truncate">{product.tagline}</p>
                    <div className="flex items-center gap-1 mt-1">
                      {product.isEggless && (
                        <span className="text-[9px] text-[#25D366] font-bold">Eggless</span>
                      )}
                    </div>
                  </div>

                  {/* Increment/Decrement */}
                  <div className="flex items-center gap-1 shrink-0">
                    {qty > 0 && (
                      <button
                        onClick={() => handleRemoveItem(product)}
                        className="w-7 h-7 rounded-sm bg-[#0D0D0F] text-[#E0E0E0] flex items-center justify-center hover:bg-[#C5A059] hover:text-[#0A0A0B] transition-colors border border-white/10"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {qty > 0 && <span className="text-xs font-extrabold px-1 text-[#C5A059] font-mono">{qty}</span>}
                    <button
                      disabled={totalItemsCount >= boxCapacity}
                      onClick={() => handleAddItem(product)}
                      className={`w-7 h-7 rounded-sm flex items-center justify-center transition-all ${
                        totalItemsCount >= boxCapacity
                          ? 'bg-[#0D0D0F] text-[#E0E0E0]/30 cursor-not-allowed border border-white/5'
                          : 'bg-[#C5A059] text-[#0A0A0B] hover:brightness-110 font-bold'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 3: Ribbon & Custom Note */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#161618] p-4 rounded-xl border border-white/5">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5A059] mb-2 flex items-center gap-1">
              <Gift className="w-3.5 h-3.5" /> Satin Gift Ribbon Color
            </label>
            <div className="flex flex-wrap gap-2">
              {['Golden Silk', 'Royal Crimson Red', 'Emerald Green', 'Velvet Cocoa Brown'].map((color) => (
                <button
                  key={color}
                  onClick={() => setRibbonColor(color)}
                  className={`px-3 py-1.5 rounded-sm text-xs font-medium border transition-all ${
                    ribbonColor === color
                      ? 'bg-[#0D0D0F] border-[#C5A059] text-[#C5A059] font-bold'
                      : 'bg-[#0D0D0F] border-white/5 text-[#E0E0E0]/60'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5A059] mb-2">
              Printed Gift Card Message
            </label>
            <input
              type="text"
              placeholder="e.g., Happy Anniversary Priya & Rahul! Enjoy the treats!"
              value={giftNote}
              onChange={(e) => setGiftNote(e.target.value)}
              className="w-full bg-[#0D0D0F] text-xs text-[#E0E0E0] placeholder-[#E0E0E0]/40 rounded-sm px-3 py-2 border border-white/10 focus:border-[#C5A059] focus:outline-none"
            />
          </div>
        </div>

        {/* Final Action Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div>
            <span className="text-[10px] text-[#E0E0E0]/50 uppercase tracking-widest block">Custom Box Price</span>
            <span className="font-serif font-extrabold text-2xl text-[#C5A059]">
              ₹{calculateTotalPrice()}
            </span>
          </div>

          <button
            disabled={totalItemsCount !== boxCapacity}
            onClick={handleAddToCart}
            className={`w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-sm font-bold text-xs uppercase tracking-widest transition-all ${
              totalItemsCount !== boxCapacity
                ? 'bg-[#161618] text-[#E0E0E0]/30 cursor-not-allowed border border-white/5'
                : addedSuccess
                ? 'bg-[#25D366] text-[#0A0A0B]'
                : 'bg-[#C5A059] hover:bg-[#D8B46E] text-[#0A0A0B]'
            }`}
          >
            {addedSuccess ? (
              <>
                <Check className="w-5 h-5" /> Custom Box Added To Bag!
              </>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5" />
                {totalItemsCount < boxCapacity
                  ? `Select ${remainingSlots} More Item${remainingSlots > 1 ? 's' : ''}`
                  : 'Add Custom Box To Bag'}
              </>
            )}
          </button>
        </div>

      </div>
    </section>
  );
};
