import React, { useState } from 'react';
import { X, ShieldCheck, MapPin, Phone, CreditCard, QrCode, Truck, Check, Lock, AlertCircle, ArrowLeft, Building } from 'lucide-react';
import { CartItem, PaymentMethod, ShippingDetails, Order } from '../types';
import { BANGALORE_PINCODES } from '../data/products';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  subtotal: number;
  discount: number;
  promoCode?: string;
  preOrderDate: string;
  deliverySlot: 'morning' | 'evening';
  isGiftWrapped: boolean;
  onOrderPlaced: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  subtotal,
  discount,
  promoCode,
  preOrderDate,
  deliverySlot,
  isGiftWrapped,
  onOrderPlaced,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [loading, setLoading] = useState(false);

  // Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('560038');
  const [landmark, setLandmark] = useState('');
  const [deliveryType, setDeliveryType] = useState<'express' | 'pickup' | 'standard'>('express');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [specialInstructions, setSpecialInstructions] = useState('');

  // Card details state
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const deliveryFee = deliveryType === 'pickup' ? 0 : subtotal >= 999 ? 0 : 80;
  const giftWrapFee = isGiftWrapped ? 60 : 0;
  const grandTotal = Math.max(0, subtotal - discount + deliveryFee + giftWrapFee);

  const pincodeNeighborhood = BANGALORE_PINCODES[pincode.trim()] || 'Bangalore Region';

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = 'Full Name is required';
    if (!email.trim() || !email.includes('@')) errs.email = 'Valid Email required for receipt';
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) errs.phone = 'Valid 10-digit WhatsApp phone required';
    if (!address.trim()) errs.address = 'Delivery Street Address required';
    if (!pincode.trim() || pincode.length !== 6) errs.pincode = 'Valid 6-digit Bangalore pincode required';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (validateStep1()) setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handlePlaceOrder = () => {
    if (paymentMethod === 'card') {
      if (!cardNumber || !cardExpiry || !cardCvv) {
        setErrors({ card: 'Please enter complete card details' });
        return;
      }
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      const newOrder: Order = {
        id: `TGW-${Math.floor(100000 + Math.random() * 900000)}`,
        items,
        shipping: {
          fullName,
          email,
          phone,
          address,
          city: 'Bangalore',
          pincode,
          landmark,
          preOrderDate,
          deliverySlot,
          deliveryType,
          specialInstructions,
        },
        paymentMethod,
        subtotal,
        discount,
        deliveryFee,
        giftWrapFee,
        total: grandTotal,
        promoCode,
        orderDate: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        status: 'received',
      };

      onOrderPlaced(newOrder);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#0D0D0F] border border-white/10 rounded-2xl shadow-2xl overflow-hidden text-[#E0E0E0] my-8">
        
        {/* Header */}
        <div className="p-5 bg-[#0A0A0B] border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {step > 1 && (
              <button
                onClick={() => setStep((step - 1) as 1 | 2)}
                className="p-1.5 text-[#E0E0E0]/70 hover:text-[#C5A059] bg-[#161618] rounded-full border border-white/10"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div>
              <h2 className="font-serif font-bold text-lg text-[#E0E0E0] flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#25D366]" /> Secure Checkout
              </h2>
              <p className="text-[10px] text-[#C5A059] font-medium">The Godwin’s Bakery • Bangalore Studio</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#E0E0E0]/70 hover:text-[#E0E0E0] bg-[#161618] rounded-full border border-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Stepper */}
        <div className="bg-[#0D0D0F] px-6 py-3 border-b border-white/5 flex items-center justify-between text-xs font-bold uppercase tracking-wider">
          <div className={`flex items-center gap-2 ${step >= 1 ? 'text-[#C5A059]' : 'text-[#E0E0E0]/40'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono ${step >= 1 ? 'bg-[#C5A059] text-[#0A0A0B]' : 'bg-[#161618]'}`}>
              1
            </span>
            <span>Delivery Info</span>
          </div>

          <div className="h-0.5 flex-1 bg-white/5 mx-3" />

          <div className={`flex items-center gap-2 ${step >= 2 ? 'text-[#C5A059]' : 'text-[#E0E0E0]/40'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono ${step >= 2 ? 'bg-[#C5A059] text-[#0A0A0B]' : 'bg-[#161618]'}`}>
              2
            </span>
            <span>Slot & Shipping</span>
          </div>

          <div className="h-0.5 flex-1 bg-white/5 mx-3" />

          <div className={`flex items-center gap-2 ${step >= 3 ? 'text-[#C5A059]' : 'text-[#E0E0E0]/40'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono ${step >= 3 ? 'bg-[#C5A059] text-[#0A0A0B]' : 'bg-[#161618]'}`}>
              3
            </span>
            <span>Payment</span>
          </div>
        </div>

        {/* Step Content */}
        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-5">
          
          {/* STEP 1: CONTACT & DELIVERY ADDRESS */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-[#C5A059] uppercase tracking-[0.15em] flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Customer & Delivery Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#E0E0E0]/80 mb-1 font-medium">Full Name *</label>
                  <input
                    type="text"
                    placeholder="e.g., Ananya Sharma"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-[#161618] text-xs text-[#E0E0E0] rounded-sm p-2.5 border border-white/10 focus:border-[#C5A059] focus:outline-none"
                  />
                  {errors.fullName && <p className="text-[10px] text-red-400 mt-0.5">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-xs text-[#E0E0E0]/80 mb-1 font-medium">Email Address (For Invoice) *</label>
                  <input
                    type="email"
                    placeholder="ananya@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#161618] text-xs text-[#E0E0E0] rounded-sm p-2.5 border border-white/10 focus:border-[#C5A059] focus:outline-none"
                  />
                  {errors.email && <p className="text-[10px] text-red-400 mt-0.5">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#E0E0E0]/80 mb-1 font-medium flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-[#25D366]" /> WhatsApp Phone Number *
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#161618] text-xs text-[#E0E0E0] rounded-sm p-2.5 border border-white/10 focus:border-[#C5A059] focus:outline-none"
                  />
                  {errors.phone && <p className="text-[10px] text-red-400 mt-0.5">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-xs text-[#E0E0E0]/80 mb-1 font-medium">Bangalore Pincode *</label>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="560038"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                    className="w-full bg-[#161618] text-xs text-[#E0E0E0] rounded-sm p-2.5 border border-white/10 focus:border-[#C5A059] focus:outline-none font-mono"
                  />
                  <p className="text-[10px] text-[#C5A059] mt-1 font-medium">
                    📍 Area detected: {pincodeNeighborhood}
                  </p>
                  {errors.pincode && <p className="text-[10px] text-red-400 mt-0.5">{errors.pincode}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#E0E0E0]/80 mb-1 font-medium">Street Address / House No. / Apartment *</label>
                <textarea
                  rows={2}
                  placeholder="Flat 302, Palm Heights, 12th Main Road, Indiranagar"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-[#161618] text-xs text-[#E0E0E0] rounded-sm p-2.5 border border-white/10 focus:border-[#C5A059] focus:outline-none"
                />
                {errors.address && <p className="text-[10px] text-red-400 mt-0.5">{errors.address}</p>}
              </div>

              <div>
                <label className="block text-xs text-[#E0E0E0]/80 mb-1 font-medium">Landmark (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g., Near Toit Brewery"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  className="w-full bg-[#161618] text-xs text-[#E0E0E0] rounded-sm p-2.5 border border-white/10 focus:border-[#C5A059] focus:outline-none"
                />
              </div>

            </div>
          )}

          {/* STEP 2: SHIPPING METHOD & SLOT */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-[#C5A059] uppercase tracking-[0.15em] flex items-center gap-2">
                <Truck className="w-4 h-4" /> Shipping & Delivery Preferences
              </h3>

              <div className="space-y-3">
                <label
                  onClick={() => setDeliveryType('express')}
                  className={`p-3.5 rounded-sm border flex items-center justify-between cursor-pointer transition-all ${
                    deliveryType === 'express'
                      ? 'bg-[#161618] border-[#C5A059]'
                      : 'bg-[#0D0D0F] border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Truck className="w-5 h-5 text-[#C5A059]" />
                    <div>
                      <p className="text-xs font-bold text-[#E0E0E0]">Express Fresh Bakery Delivery (Bangalore)</p>
                      <p className="text-[10px] text-[#E0E0E0]/60">Delivered in temperature-controlled bakery box</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold font-mono text-[#C5A059]">
                    {subtotal >= 999 ? 'FREE' : '₹80'}
                  </span>
                </label>

                <label
                  onClick={() => setDeliveryType('pickup')}
                  className={`p-3.5 rounded-sm border flex items-center justify-between cursor-pointer transition-all ${
                    deliveryType === 'pickup'
                      ? 'bg-[#161618] border-[#C5A059]'
                      : 'bg-[#0D0D0F] border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Building className="w-5 h-5 text-[#C5A059]" />
                    <div>
                      <p className="text-xs font-bold text-[#E0E0E0]">Self Pickup from Bakery Studio</p>
                      <p className="text-[10px] text-[#E0E0E0]/60">Koramangala 5th Block, Bangalore</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#25D366]">FREE</span>
                </label>
              </div>

              {/* Pre-order Slot Confirmation Card */}
              <div className="bg-[#161618] p-4 rounded-sm border border-white/5 space-y-2 text-xs">
                <div className="flex justify-between items-center text-[#C5A059] font-bold">
                  <span>Selected Pre-Order Slot</span>
                  <span className="font-mono">{preOrderDate}</span>
                </div>
                <p className="text-[#E0E0E0]/80">
                  Time Slot: <strong className="text-[#E0E0E0]">{deliverySlot === 'morning' ? 'Morning (10 AM - 2 PM)' : 'Evening (3 PM - 8 PM)'}</strong>
                </p>
              </div>

              <div>
                <label className="block text-xs text-[#E0E0E0]/80 mb-1 font-medium">Special Delivery Note / Gate Code (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g., Leave with security / Call upon arrival"
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  className="w-full bg-[#161618] text-xs text-[#E0E0E0] rounded-sm p-2.5 border border-white/10 focus:border-[#C5A059] focus:outline-none"
                />
              </div>

            </div>
          )}

          {/* STEP 3: PAYMENT METHOD */}
          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-[#C5A059] uppercase tracking-[0.15em] flex items-center gap-2">
                <CreditCard className="w-4 h-4" /> Select Payment Method
              </h3>

              {/* Payment Tabs */}
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-3 rounded-sm border text-center transition-all flex flex-col items-center gap-1 ${
                    paymentMethod === 'upi'
                      ? 'bg-[#161618] border-[#C5A059] text-[#C5A059] font-bold shadow-lg'
                      : 'bg-[#0D0D0F] border-white/10 text-[#E0E0E0]/70'
                  }`}
                >
                  <QrCode className="w-5 h-5 text-[#25D366]" />
                  <span className="text-xs font-bold">UPI / GPay</span>
                </button>

                <button
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-sm border text-center transition-all flex flex-col items-center gap-1 ${
                    paymentMethod === 'card'
                      ? 'bg-[#161618] border-[#C5A059] text-[#C5A059] font-bold shadow-lg'
                      : 'bg-[#0D0D0F] border-white/10 text-[#E0E0E0]/70'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-[#C5A059]" />
                  <span className="text-xs font-bold">Card</span>
                </button>

                <button
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-3 rounded-sm border text-center transition-all flex flex-col items-center gap-1 ${
                    paymentMethod === 'cod'
                      ? 'bg-[#161618] border-[#C5A059] text-[#C5A059] font-bold shadow-lg'
                      : 'bg-[#0D0D0F] border-white/10 text-[#E0E0E0]/70'
                  }`}
                >
                  <Truck className="w-5 h-5 text-[#C5A059]" />
                  <span className="text-xs font-bold">Cash on Delivery</span>
                </button>
              </div>

              {/* Payment Form Fields */}
              {paymentMethod === 'upi' && (
                <div className="bg-[#161618] p-4 rounded-sm border border-white/5 text-center space-y-3">
                  <p className="text-xs text-[#E0E0E0]/80">Instant UPI QR Code Payment (Google Pay / PhonePe / Paytm / BHIM)</p>
                  <div className="w-36 h-36 mx-auto bg-white p-2 rounded-sm flex items-center justify-center shadow-md">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=thegodwinz@okicici&pn=TheGodwinsBakery&am=${grandTotal}&cu=INR`}
                      alt="Godwin's UPI QR Code"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="text-[11px] text-[#C5A059] font-mono">UPI ID: thegodwinz@okicici</p>
                  <p className="text-[10px] text-[#E0E0E0]/50">Scan QR code above with any UPI app to pay ₹{grandTotal}</p>
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="bg-[#161618] p-4 rounded-sm border border-white/5 space-y-3">
                  <div>
                    <label className="block text-xs text-[#E0E0E0]/80 mb-1">Card Number</label>
                    <input
                      type="text"
                      maxLength={19}
                      placeholder="4532 •••• •••• 8921"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-[#0D0D0F] text-xs text-[#E0E0E0] rounded-sm p-2.5 border border-white/10 focus:border-[#C5A059] font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs text-[#E0E0E0]/80 mb-1">Expiry (MM/YY)</label>
                      <input
                        type="text"
                        maxLength={5}
                        placeholder="08/28"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-[#0D0D0F] text-xs text-[#E0E0E0] rounded-sm p-2.5 border border-white/10 focus:border-[#C5A059] font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#E0E0E0]/80 mb-1">CVV Security Code</label>
                      <input
                        type="password"
                        maxLength={4}
                        placeholder="•••"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full bg-[#0D0D0F] text-xs text-[#E0E0E0] rounded-sm p-2.5 border border-white/10 focus:border-[#C5A059] font-mono"
                      />
                    </div>
                  </div>
                  {errors.card && <p className="text-[10px] text-red-400">{errors.card}</p>}
                </div>
              )}

              {paymentMethod === 'cod' && (
                <div className="bg-[#161618] p-4 rounded-sm border border-white/5 space-y-2 text-xs text-[#E0E0E0]/80">
                  <p className="font-bold text-[#C5A059]">Cash / UPI on Delivery</p>
                  <p className="text-[11px]">Pay ₹{grandTotal} in cash or via QR scanner directly to our bakery courier upon delivery.</p>
                </div>
              )}

            </div>
          )}

          {/* Order Summary Box */}
          <div className="bg-[#161618] p-4 rounded-sm border border-white/5 space-y-2 text-xs">
            <div className="flex justify-between font-bold text-[#C5A059]">
              <span>Order Summary ({items.length} items)</span>
              <span className="font-mono">₹{grandTotal}</span>
            </div>
            <div className="text-[11px] text-[#E0E0E0]/70 flex justify-between">
              <span>Items Subtotal: ₹{subtotal}</span>
              {discount > 0 && <span className="text-[#25D366]">Discount: -₹{discount}</span>}
              <span>Delivery: {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-5 bg-[#0A0A0B] border-t border-white/5 flex items-center justify-between gap-4">
          <div className="text-xs">
            <span className="text-[#E0E0E0]/60 block">Total Amount</span>
            <span className="font-mono font-extrabold text-xl text-[#C5A059]">₹{grandTotal}</span>
          </div>

          {step < 3 ? (
            <button
              onClick={handleNextStep}
              className="bg-[#C5A059] hover:bg-[#D8B46E] text-[#0A0A0B] font-bold text-xs uppercase tracking-wider px-8 py-3 rounded-sm shadow-lg"
            >
              Continue to {step === 1 ? 'Slot Selection' : 'Payment'}
            </button>
          ) : (
            <button
              disabled={loading}
              onClick={handlePlaceOrder}
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-[#0A0A0B] font-extrabold text-xs uppercase tracking-wider px-8 py-3.5 rounded-sm shadow-xl transition-all"
            >
              {loading ? (
                <span className="animate-pulse">Securing Order & Baking Slot...</span>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" /> Place Order & Pay ₹{grandTotal}
                </>
              )}
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
