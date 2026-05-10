"use client";

import Link from 'next/link';
import { ShoppingCart, Search, Menu as MenuIcon, X, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { categories } from '@/data/products';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount, toggleCart } = useCart();

  return (
    <nav className="sticky top-0 z-50 w-full bg-cream shadow-md transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex flex-col items-center">
              <span className="font-serif text-2xl font-bold text-brand-red uppercase tracking-wide">Sri Rameshwaram</span>
              <span className="text-saffron-dark text-sm tracking-widest uppercase font-medium">Sweets</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 items-center h-full">
            <Link href="/" className="text-foreground hover:text-saffron-dark font-medium transition-colors">Home</Link>
            <Link href="/about" className="text-foreground hover:text-saffron-dark font-medium transition-colors">About Us</Link>
            
            {/* Mega Menu Trigger */}
            <div className="group h-full flex items-center relative">
              <Link href="/products" className="text-foreground hover:text-saffron-dark font-medium transition-colors flex items-center">
                Menu <ChevronDown className="w-4 h-4 ml-1 opacity-70 group-hover:rotate-180 transition-transform" />
              </Link>
              
              {/* Mega Menu Dropdown */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-[800px] bg-white shadow-2xl rounded-b-xl border border-gold/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 p-8 grid grid-cols-4 gap-8 pointer-events-none group-hover:pointer-events-auto">
                {categories.map((cat, i) => (
                  <div key={i}>
                    <h3 className="font-serif font-bold text-brand-red border-b border-gold/30 pb-2 mb-4">{cat.name}</h3>
                    <ul className="space-y-2">
                      {cat.subcategories.map((sub, j) => (
                        <li key={j}>
                          <Link href={`/products?category=${encodeURIComponent(cat.name)}`} className="text-sm text-foreground/80 hover:text-saffron-dark transition-colors block">
                            {sub}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <Link href="/contact" className="text-foreground hover:text-saffron-dark font-medium transition-colors">Contact</Link>
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <button className="text-foreground hover:text-saffron-dark transition-colors" aria-label="Search">
              <Search className="w-5 h-5" />
            </button>
            <button onClick={toggleCart} className="relative text-foreground hover:text-saffron-dark transition-colors" aria-label="Cart">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-brand-red text-cream text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">{cartCount}</span>
              )}
            </button>
            <a href="https://wa.me/919973403456" target="_blank" rel="noopener noreferrer" className="bg-brand-red text-cream px-5 py-2 rounded-full font-medium hover:bg-brand-red-dark transition-colors duration-300 shadow-sm border border-brand-red-dark/20">
              Order on WhatsApp
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4">
            <button onClick={toggleCart} className="relative text-foreground hover:text-saffron-dark transition-colors" aria-label="Cart">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-brand-red text-cream text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">{cartCount}</span>
              )}
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              className="text-foreground hover:text-saffron-dark focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-cream-dark absolute w-full shadow-lg border-t border-gold/20 max-h-[calc(100vh-80px)] overflow-y-auto">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <Link href="/" className="block px-3 py-3 text-base font-medium text-foreground hover:bg-saffron/10 hover:text-saffron-dark rounded-md">Home</Link>
            <Link href="/about" className="block px-3 py-3 text-base font-medium text-foreground hover:bg-saffron/10 hover:text-saffron-dark rounded-md">About Us</Link>
            
            <div className="px-3 py-2">
              <span className="block text-base font-medium text-brand-red mb-2">Menu</span>
              <div className="pl-4 space-y-2 border-l border-gold/30">
                {categories.map((cat, i) => (
                  <div key={i} className="mb-2">
                    <Link href={`/products?category=${encodeURIComponent(cat.name)}`} className="block text-sm font-bold text-foreground hover:text-saffron-dark">{cat.name}</Link>
                  </div>
                ))}
              </div>
            </div>

            <Link href="/contact" className="block px-3 py-3 text-base font-medium text-foreground hover:bg-saffron/10 hover:text-saffron-dark rounded-md">Contact</Link>
            <div className="flex items-center space-x-6 px-3 py-3">
              <button className="text-foreground hover:text-saffron-dark transition-colors flex items-center w-full" aria-label="Search">
                <Search className="w-5 h-5 mr-3" /> Search
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
