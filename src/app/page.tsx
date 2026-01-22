import React from 'react';
import Image from 'next/image';
import { ArrowRight, Star, Clock, ShieldCheck } from 'lucide-react';
import CategorySection from '@/components/CategorySection';
import RestaurantSection from '@/components/RestaurantSection';

export default function Home() {
  return (
    <div className="flex flex-col gap-12 pb-20">
      {/* Hero Section */}
      <section className="relative bg-gray-50 pt-16 pb-20 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left">
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-bold rounded-full mb-6">
                Fast & Healthy Delivery
              </span>
              <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Delicious Food <br />
                <span className="text-primary">Delivered</span> to Your Door
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-xl">
                Order from your favorite restaurants and enjoy premium meals delivered in under 30 minutes. Today, we have 50+ locations waiting to serve you!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <button className="px-8 py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
                  Order Now <ArrowRight className="h-5 w-5" />
                </button>
                <button className="px-8 py-4 bg-white text-gray-900 font-bold rounded-xl border border-gray-200 hover:border-primary transition-all flex items-center justify-center gap-2">
                  View Restaurants
                </button>
              </div>

              <div className="mt-10 flex items-center gap-8 justify-center md:justify-start">
                <div className="flex items-center gap-2">
                  <div className="bg-white p-2 rounded-lg shadow-sm">
                    <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">4.8/5</p>
                    <p className="text-xs text-gray-500">Rating</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-white p-2 rounded-lg shadow-sm">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">20-30 min</p>
                    <p className="text-xs text-gray-500">Delivery</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-white p-2 rounded-lg shadow-sm">
                    <ShieldCheck className="h-5 w-5 text-green-500" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">100% Secure</p>
                    <p className="text-xs text-gray-500">Payment</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 relative">
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"></div>

              {/* Main Image placeholder */}
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] bg-gray-200 flex items-center justify-center">
                 <Image
                   src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1000"
                   alt="Delicious Food"
                   fill
                   className="object-cover"
                   priority
                 />
                 <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur px-6 py-4 rounded-2xl shadow-lg flex items-center justify-between">
                   <div>
                     <p className="text-xs font-bold text-primary uppercase">Trending Now</p>
                     <p className="text-lg font-bold">Healthy Poke Bowl</p>
                   </div>
                   <p className="text-xl font-black text-primary">$12.99</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CategorySection />
      <RestaurantSection />
    </div>
  );
}
