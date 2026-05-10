"use client";

import { useCart } from "@/context/CartContext";
import { X, Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Button from "./Button";

export default function CartDrawer() {
  const { items, isCartOpen, toggleCart, removeFromCart, updateQuantity, subtotal } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-50 transition-opacity backdrop-blur-sm"
        onClick={toggleCart}
      />
      
      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 w-full max-w-md bg-cream shadow-2xl z-50 flex flex-col transform transition-transform duration-300">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gold/20 flex justify-between items-center bg-cream-dark">
          <h2 className="font-serif text-2xl font-bold text-brand-red flex items-center">
            <ShoppingBag className="w-6 h-6 mr-3 text-saffron" />
            Your Cart
          </h2>
          <button 
            onClick={toggleCart}
            className="text-foreground/60 hover:text-brand-red transition-colors p-2 rounded-full hover:bg-gold/10"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-70">
              <ShoppingBag className="w-16 h-16 text-gold mb-2" />
              <p className="text-lg font-medium text-foreground">Your cart is empty</p>
              <p className="text-sm">Looks like you haven't added any sweets yet.</p>
              <Button onClick={toggleCart} href="/products" className="mt-4">
                Explore Menu
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map(item => (
                <div key={item.id} className="flex gap-4 bg-white p-3 rounded-lg border border-gold/10 shadow-sm relative">
                  {/* Remove Button */}
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="absolute top-2 right-2 text-foreground/40 hover:text-brand-red transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  {/* Image */}
                  <div className="w-20 h-20 relative rounded-md overflow-hidden shrink-0 bg-saffron/10">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-serif font-bold text-foreground pr-6 leading-tight">{item.name}</h4>
                      <p className="text-xs text-foreground/60 mt-1">{item.weight}</p>
                    </div>
                    
                    <div className="flex justify-between items-end mt-2">
                      <div className="font-bold text-saffron-dark">₹{item.price * item.quantity}</div>
                      
                      {/* Quantity Control */}
                      <div className="flex items-center border border-gold/30 rounded-md overflow-hidden bg-cream/50 h-7">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-full flex items-center justify-center text-foreground hover:bg-gold/20 hover:text-brand-red transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-full flex items-center justify-center text-foreground hover:bg-gold/20 hover:text-brand-red transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-gold/20 bg-cream-dark">
            <div className="flex justify-between text-foreground/80 mb-2">
              <span>Subtotal</span>
              <span className="font-medium">₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs text-foreground/60 mb-6">
              <span>Taxes and shipping calculated at checkout</span>
            </div>
            
            <Link 
              href="/cart" 
              onClick={toggleCart}
              className="w-full block text-center bg-brand-red text-cream py-4 rounded-lg font-bold shadow-lg hover:bg-brand-red-dark hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
            >
              Checkout • ₹{subtotal.toFixed(2)}
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
