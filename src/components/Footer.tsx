import React from 'react';
import { Phone, MapPin, Instagram, Mail, Heart, Sparkles, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A0A0B] text-[#E0E0E0] border-t border-white/5 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Top Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#C5A059] to-white/10 p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-[#0A0A0B] rounded-full flex items-center justify-center border border-[#C5A059]">
                  <span className="font-serif font-bold text-base text-[#C5A059]">TG</span>
                </div>
              </div>
              <span className="font-serif text-xl font-bold tracking-wide text-[#E0E0E0]">
                The Godwin’s
              </span>
            </div>

            <p className="text-xs text-[#E0E0E0]/60 leading-relaxed">
              Fresh Homemade Brownies, Artisanal Chocolates, Cookies, and Chocolate Mousse Jars. Made with love, meant to indulge in Bangalore.
            </p>

            <div className="text-xs text-[#C5A059] space-y-1 font-medium">
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> Bangalore, KA | Pre-orders Only
              </p>
              <a
                href="https://wa.me/918618850461"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:underline"
              >
                <Phone className="w-3.5 h-3.5 text-[#25D366]" /> WhatsApp: +91 861-8850461
              </a>
            </div>
          </div>

          {/* Col 2: Pre-Order FAQ */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-xs text-[#C5A059] uppercase tracking-[0.2em]">
              Pre-Order Guidelines
            </h4>
            <ul className="space-y-2 text-xs text-[#E0E0E0]/70">
              <li>• Orders placed before 6 PM baked for next-day dispatch</li>
              <li>• Temperature-controlled insulated bakery packaging</li>
              <li>• 100% Pure Cocoa & Belgian Couverture</li>
              <li>• Custom message ribbons available for celebrations</li>
            </ul>
          </div>

          {/* Col 3: Care & Reheating */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-xs text-[#C5A059] uppercase tracking-[0.2em]">
              Baking Care Tips
            </h4>
            <ul className="space-y-2 text-xs text-[#E0E0E0]/70">
              <li>• <strong>Brownies:</strong> Microwave 12 secs for molten center</li>
              <li>• <strong>Cookies:</strong> Keep airtight; 10s warm up for gooey chips</li>
              <li>• <strong>Mousse Jars:</strong> Keep refrigerated; serve cold</li>
              <li>• <strong>Chocolates:</strong> Store in a cool place below 22°C</li>
            </ul>
          </div>

          {/* Col 4: Newsletter / Quick Contact */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-xs text-[#C5A059] uppercase tracking-[0.2em]">
              Stay Indulgent
            </h4>
            <p className="text-xs text-[#E0E0E0]/60">
              Get secret menu drops, seasonal hampers, and discount codes.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter email..."
                className="bg-[#161618] text-xs text-[#E0E0E0] placeholder-[#E0E0E0]/40 rounded-sm px-3 py-2 border border-white/10 focus:border-[#C5A059] focus:outline-none flex-1"
              />
              <button className="bg-[#C5A059] text-[#0A0A0B] font-bold text-xs uppercase tracking-wider px-3.5 py-2 rounded-sm">
                Join
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E0E0E0]/40">
          <p>© {new Date().getFullYear()} The Godwin’s Bakery Studio, Bangalore. All Rights Reserved.</p>
          <div className="flex items-center gap-1 text-[#C5A059]">
            Crafted with <Heart className="w-3.5 h-3.5 text-red-500 fill-current" /> for Chocolate Lovers in Bangalore
          </div>
        </div>

      </div>
    </footer>
  );
};
