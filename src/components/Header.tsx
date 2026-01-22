"use client";

import React from 'react';
import Link from 'next/link';
import { Search, ShoppingCart, Menu, User } from 'lucide-react';
import { useCart } from '@/lib/CartContext';

const Header = () => {
  const { totalItems } = useCart();
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-primary">Sitich</span>
        </Link>

        {/* Search Bar - Desktop */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-full bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              placeholder="Search for restaurants, cuisines, or dishes..."
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="md:hidden p-2 text-gray-600">
            <Search className="h-6 w-6" />
          </button>

          <Link href="/login" className="hidden sm:flex items-center gap-2 text-gray-600 hover:text-primary transition-colors">
            <User className="h-5 w-5" />
            <span className="text-sm font-medium">Sign In</span>
          </Link>

          <button className="relative p-2 text-gray-600 hover:text-primary transition-colors">
            <ShoppingCart className="h-6 w-6" />
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 h-4 w-4 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-in zoom-in">
                {totalItems}
              </span>
            )}
          </button>

          <button className="md:hidden p-2 text-gray-600">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
