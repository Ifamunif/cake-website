import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, Clock, MapPin, Phone, Download, MessageSquare, Sparkles, Package, ArrowRight, Home } from 'lucide-react';
import { Order } from '../types';

interface OrderConfirmationModalProps {
  order: Order | null;
  onClose: () => void;
}

export const OrderConfirmationModal: React.FC<OrderConfirmationModalProps> = ({ order, onClose }) => {
  useEffect(() => {
    if (order) {
      // Trigger festive confetti burst!
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#C5A059', '#E0E0E0', '#161618', '#25D366'],
      });
    }
  }, [order]);

  if (!order) return null;

  // Format pre-filled WhatsApp message for +91 861-8850461
  const waItemsList = order.items.map(i => `• ${i.name} (${i.selectedPack.size}) x${i.quantity}`).join('%0A');
  const waText = `Hello The Godwin's Bakery! I just placed an order on your website.%0A%0A*Order ID:* ${order.id}%0A*Customer:* ${order.shipping.fullName}%0A*Delivery Date:* ${order.shipping.preOrderDate} (${order.shipping.deliverySlot})%0A*Address:* ${order.shipping.address}, Bangalore - ${order.shipping.pincode}%0A%0A*Items:*%0A${waItemsList}%0A%0A*Total Amount:* ₹${order.total} (${order.paymentMethod.toUpperCase()})`;
  const waUrl = `https://wa.me/918618850461?text=${waText}`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#0D0D0F] border border-[#C5A059]/40 rounded-2xl shadow-2xl overflow-hidden text-[#E0E0E0] my-8 p-6 md:p-8 space-y-6">
        
        {/* Top Success Banner */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-tr from-[#25D366] to-[#0A0A0B] p-0.5 flex items-center justify-center shadow-xl">
            <div className="w-full h-full bg-[#0A0A0B] rounded-full flex items-center justify-center border border-[#25D366]">
              <CheckCircle2 className="w-8 h-8 text-[#25D366]" />
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 bg-[#161618] border border-[#C5A059]/30 px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider text-[#C5A059]">
            <Sparkles className="w-3.5 h-3.5 fill-current" /> Order Confirmed & Scheduled!
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E0E0E0]">
            Thank You, {order.shipping.fullName.split(' ')[0]}!
          </h2>
          <p className="text-xs text-[#E0E0E0]/80">
            Order Reference: <strong className="text-[#C5A059] font-mono text-sm">{order.id}</strong>
          </p>
        </div>

        {/* Live Baking Tracker Timeline */}
        <div className="bg-[#161618] p-4 sm:p-5 rounded-sm border border-white/5 space-y-3">
          <h4 className="text-xs font-bold text-[#C5A059] uppercase tracking-[0.15em] flex items-center gap-2">
            <Clock className="w-4 h-4" /> Live Bakery Progress Status
          </h4>

          <div className="grid grid-cols-5 gap-1 text-center text-[10px]">
            <div className="space-y-1">
              <div className="w-7 h-7 mx-auto rounded-full bg-[#25D366] text-[#0A0A0B] font-bold flex items-center justify-center">
                ✓
              </div>
              <p className="font-bold text-[#25D366]">Received</p>
            </div>

            <div className="space-y-1">
              <div className="w-7 h-7 mx-auto rounded-full bg-[#C5A059] text-[#0A0A0B] font-bold flex items-center justify-center animate-pulse">
                🔥
              </div>
              <p className="font-bold text-[#C5A059]">Baking</p>
            </div>

            <div className="space-y-1 opacity-50">
              <div className="w-7 h-7 mx-auto rounded-full bg-[#0D0D0F] text-[#E0E0E0] flex items-center justify-center border border-white/10">
                3
              </div>
              <p>Quality</p>
            </div>

            <div className="space-y-1 opacity-50">
              <div className="w-7 h-7 mx-auto rounded-full bg-[#0D0D0F] text-[#E0E0E0] flex items-center justify-center border border-white/10">
                4
              </div>
              <p>Packaging</p>
            </div>

            <div className="space-y-1 opacity-50">
              <div className="w-7 h-7 mx-auto rounded-full bg-[#0D0D0F] text-[#E0E0E0] flex items-center justify-center border border-white/10">
                5
              </div>
              <p>Out Today</p>
            </div>
          </div>
        </div>

        {/* Pre-Order Delivery Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#161618] p-4 rounded-sm border border-white/5 text-xs">
          <div>
            <p className="text-[10px] uppercase font-bold text-[#C5A059] tracking-wider">Delivery Address</p>
            <p className="font-bold text-[#E0E0E0] mt-0.5">{order.shipping.fullName}</p>
            <p className="text-[#E0E0E0]/80">{order.shipping.address}</p>
            <p className="text-[#C5A059] font-medium">{order.shipping.city} - {order.shipping.pincode}</p>
          </div>

          <div>
            <p className="text-[10px] uppercase font-bold text-[#C5A059] tracking-wider">Pre-Order Schedule</p>
            <p className="font-bold text-[#E0E0E0] mt-0.5 font-mono">📅 {order.shipping.preOrderDate}</p>
            <p className="text-[#E0E0E0]/80">
              ⏰ Slot: {order.shipping.deliverySlot === 'morning' ? 'Morning (10 AM - 2 PM)' : 'Evening (3 PM - 8 PM)'}
            </p>
            <p className="text-[#25D366] font-semibold mt-1">Payment: {order.paymentMethod.toUpperCase()}</p>
          </div>
        </div>

        {/* Ordered Items List */}
        <div className="space-y-2">
          <p className="text-xs font-bold text-[#C5A059] uppercase tracking-[0.15em] flex items-center gap-1">
            <Package className="w-3.5 h-3.5" /> Order Invoice Items
          </p>
          <div className="bg-[#161618] rounded-sm border border-white/5 divide-y divide-white/5 text-xs p-3 space-y-2">
            {order.items.map((item) => (
              <div key={item.id} className="pt-2 first:pt-0 flex items-center justify-between">
                <div>
                  <p className="font-bold text-[#E0E0E0]">{item.name}</p>
                  <p className="text-[10px] text-[#C5A059]">{item.selectedPack.size} x {item.quantity}</p>
                </div>
                <span className="font-bold font-mono text-[#C5A059]">₹{item.selectedPack.price * item.quantity}</span>
              </div>
            ))}
            <div className="pt-2 flex justify-between font-extrabold text-sm text-[#C5A059] border-t border-white/5 font-mono">
              <span>Total Paid</span>
              <span>₹{order.total}</span>
            </div>
          </div>
        </div>

        {/* Actions: Send to WhatsApp & Download Receipt */}
        <div className="space-y-3 pt-2">
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-[#0A0A0B] font-extrabold text-xs uppercase tracking-wider py-3.5 rounded-sm shadow-xl transition-all"
          >
            <MessageSquare className="w-4 h-4 fill-current" /> Confirm Order via WhatsApp (+91 861-8850461)
          </a>

          <div className="flex gap-3">
            <button
              onClick={handlePrint}
              className="flex-1 flex items-center justify-center gap-2 bg-[#161618] hover:bg-white/10 text-[#E0E0E0] border border-white/10 font-bold text-xs uppercase tracking-wider py-2.5 rounded-sm transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#C5A059]" /> Print Receipt
            </button>

            <button
              onClick={onClose}
              className="flex-1 flex items-center justify-center gap-2 bg-[#C5A059] hover:bg-[#D8B46E] text-[#0A0A0B] font-bold text-xs uppercase tracking-wider py-2.5 rounded-sm transition-colors"
            >
              <Home className="w-3.5 h-3.5" /> Back to Store
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
