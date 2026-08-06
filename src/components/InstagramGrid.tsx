import React from 'react';
import { Instagram, Heart, MessageCircle, ExternalLink, Sparkles } from 'lucide-react';
import heroBrowniesImg from '../assets/images/hero_brownies_box_1786051804352.jpg';
import chocolatesImg from '../assets/images/artisanal_chocolates_1786051813320.jpg';
import mousseImg from '../assets/images/chocolate_mousse_jar_1786051823011.jpg';
import cookiesImg from '../assets/images/assorted_cookies_1786051837325.jpg';

export const InstagramGrid: React.FC = () => {
  const posts = [
    {
      id: 1,
      image: heroBrowniesImg,
      caption: 'Not just a brownie, a whole mood. Fudgy inside, shiny crinkle top. Crafted with 70% dark Belgian chocolate.',
      likes: 342,
      comments: 28,
    },
    {
      id: 2,
      image: chocolatesImg,
      caption: 'Artisanal Gold-Dusted Chocolate Bars & Handcrafted Pralines. Meant to indulge. ✨',
      likes: 418,
      comments: 36,
    },
    {
      id: 3,
      image: mousseImg,
      caption: 'Light as air, velvet smooth chocolate mousse jars topped with whipped vanilla cream. 🤤',
      likes: 512,
      comments: 44,
    },
    {
      id: 4,
      image: cookiesImg,
      caption: 'Tasty Homemade NYC-style Chunky Chocolate Chip Cookies! Crispy edges and gooey melted pools.',
      likes: 289,
      comments: 19,
    },
  ];

  return (
    <section className="my-16 bg-[#0D0D0F] border border-white/5 rounded-2xl p-6 md:p-8 text-[#E0E0E0] shadow-2xl space-y-6">
      
      {/* IG Header Banner */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#C5A059] via-white/20 to-[#C5A059] p-0.5 shrink-0 shadow-lg">
            <div className="w-full h-full bg-[#0A0A0B] rounded-full p-1 flex items-center justify-center">
              <span className="font-serif font-bold text-xl text-[#C5A059]">TG</span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <h3 className="font-serif font-bold text-xl text-[#E0E0E0]">@the_godwinz</h3>
              <span className="bg-[#C5A059] text-[#0A0A0B] text-[9px] font-extrabold px-2 py-0.5 rounded-sm uppercase tracking-widest">
                Verified Bakery
              </span>
            </div>
            <p className="text-xs text-[#C5A059] mt-0.5 font-medium">
              Fresh Homemade Brownies, Chocolates, Cookies & Mousse • Bangalore
            </p>
            <p className="text-[11px] text-[#E0E0E0]/50 mt-0.5">1,224 Followers • Pre-orders Only</p>
          </div>
        </div>

        <a
          href="https://wa.me/918618850461"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 bg-[#161618] hover:bg-white/10 text-[#C5A059] border border-[#C5A059]/30 text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-sm transition-all"
        >
          <Instagram className="w-4 h-4" /> Follow @the_godwinz <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Grid of Posts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="group relative bg-[#161618] border border-white/5 rounded-xl overflow-hidden shadow-md transition-all duration-300 hover:border-[#C5A059]/40"
          >
            <div className="aspect-square overflow-hidden relative">
              <img
                src={post.image}
                alt="The Godwin's Instagram Treat Post"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />

              {/* Hover Stats Overlay */}
              <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center space-y-2 backdrop-blur-xs">
                <div className="flex items-center gap-4 text-xs font-bold text-[#E0E0E0]">
                  <span className="flex items-center gap-1">
                    <Heart className="w-4 h-4 fill-red-500 text-red-500" /> {post.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-4 h-4 text-[#C5A059]" /> {post.comments}
                  </span>
                </div>
                <p className="text-[11px] text-[#E0E0E0]/80 line-clamp-3 italic">
                  &quot;{post.caption}&quot;
                </p>
              </div>
            </div>

            <div className="p-3 text-[11px] text-[#E0E0E0]/70 border-t border-white/5">
              <p className="line-clamp-2">{post.caption}</p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};
