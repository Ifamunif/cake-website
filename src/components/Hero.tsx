import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, HeartHandshake, Clock, Award } from 'lucide-react';
import heroImg from '../assets/images/hero_brownies_box_1786051804352.jpg';

interface HeroProps {
  onExploreClick: () => void;
  onCustomBoxClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onCustomBoxClick }) => {
  return (
    <section className="relative bg-[#0A0A0B] text-[#E0E0E0] overflow-hidden border-b border-white/5">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-[#0D0D0F] border border-[#C5A059]/30 px-4 py-1.5 rounded-full text-[11px] font-bold text-[#C5A059] uppercase tracking-[0.2em]">
              <Sparkles className="w-3.5 h-3.5 fill-current text-[#C5A059]" />
              EST. 2024 • Bangalore Handcrafted Bakery
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#E0E0E0] leading-tight">
              Not Just A Brownie, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F3E5AB] via-[#C5A059] to-[#D8B46E]">
                A Whole Mood.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#E0E0E0]/70 max-w-2xl mx-auto lg:mx-0 font-sans leading-relaxed">
              Indulge in thick fudgy Belgian chocolate brownies, gold-dusted pralines, velvety mousse jars, and NYC-style chunky cookies. Made with love and premium ingredients in Bangalore.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#C5A059] hover:bg-[#D8B46E] text-[#0A0A0B] font-extrabold text-xs uppercase tracking-widest px-8 py-4 rounded-sm transition-all shadow-xl"
              >
                Order Pre-Orders Online <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onCustomBoxClick}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#0D0D0F] border border-white/10 hover:border-[#C5A059]/50 text-[#E0E0E0] font-bold text-xs uppercase tracking-widest px-7 py-4 rounded-sm transition-all hover:bg-[#161618]"
              >
                <Sparkles className="w-4 h-4 text-[#C5A059]" /> Build Custom Treat Box
              </button>
            </div>

            {/* Feature Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-white/5">
              <div className="flex items-center gap-2.5 text-xs text-[#E0E0E0]/80">
                <HeartHandshake className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>100% Homemade</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#E0E0E0]/80">
                <Clock className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Baked Fresh Daily</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#E0E0E0]/80">
                <Award className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>70% Belgian Cocoa</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#E0E0E0]/80">
                <ShieldCheck className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Eggless Options</span>
              </div>
            </div>
          </div>

          {/* Right Hero Image Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative Frame */}
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-[#C5A059]/20 to-transparent blur-md opacity-60" />
              
              <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-[#0D0D0F]">
                <img
                  src={heroImg}
                  alt="The Godwin's Fudgy Walnut Brownies Box"
                  className="w-full h-[360px] sm:h-[420px] object-cover transform hover:scale-105 transition-transform duration-700 opacity-90 hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#0A0A0B]/90 backdrop-blur-md border border-[#C5A059]/30 p-3.5 rounded-lg flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold text-[#C5A059] uppercase tracking-[0.2em]">Most Loved</p>
                    <p className="text-sm font-serif font-bold text-[#E0E0E0]">Signature Fudgy Brownies Box</p>
                  </div>
                  <span className="bg-[#C5A059] text-[#0A0A0B] text-xs font-bold px-3 py-1.5 rounded-sm shadow">
                    ₹480
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
