"use client";

import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import Image from "next/image";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function Cart() {
  const { items, removeFromCart, updateQuantity, subtotal } = useCart();
  
  const tax = subtotal * 0.05; // 5% GST
  const shipping = items.length > 0 ? 50 : 0;
  const total = subtotal + tax + shipping;

  if (items.length === 0) {
    return (
      <div className="bg-cream min-h-screen pt-10 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading title="Your Cart" subtitle="Review Your Order" />
          <div className="mt-20 flex flex-col items-center">
            <ShoppingBag className="w-24 h-24 text-gold mb-6 opacity-30" />
            <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Your cart is empty</h3>
            <p className="text-foreground/60 mb-8 max-w-md mx-auto">Looks like you haven't added any of our delicious sweets to your cart yet.</p>
            <Button href="/products">Explore Our Menu</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-screen pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Your Cart" subtitle="Review Your Order" />
        
        <div className="flex flex-col lg:flex-row gap-12 mt-12">
          {/* Cart Items */}
          <div className="lg:w-2/3 space-y-6">
            {items.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row items-center bg-white p-6 rounded-xl shadow-sm border border-gold/10 gap-6 relative">
                <div className="w-24 h-24 bg-saffron/10 rounded-lg flex items-center justify-center shrink-0 overflow-hidden relative border border-gold/10">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h4 className="font-serif text-xl font-bold text-foreground">{item.name}</h4>
                  <p className="text-xs text-foreground/50 uppercase tracking-widest font-bold mt-1">{item.weight}</p>
                  <p className="text-saffron-dark font-bold mt-1">₹{item.price}</p>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="flex items-center border border-gold/30 rounded-full bg-cream/30 overflow-hidden">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-10 h-10 flex items-center justify-center text-foreground/70 hover:bg-gold/20 hover:text-brand-red transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center font-bold">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-10 h-10 flex items-center justify-center text-foreground/70 hover:bg-gold/20 hover:text-brand-red transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-foreground/30 hover:text-brand-red transition-colors hover:bg-brand-red/5 rounded-full"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-brand-red sticky top-28">
              <h3 className="font-serif text-2xl font-bold text-foreground mb-6">Order Summary</h3>
              
              <div className="space-y-4 text-foreground/80 border-b border-gold/20 pb-6 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-foreground">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (5% GST)</span>
                  <span className="font-medium text-foreground">₹{tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-medium text-foreground">₹{shipping.toFixed(2)}</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center mb-8">
                <span className="font-bold text-lg text-foreground">Total</span>
                <span className="font-bold text-3xl text-brand-red">₹{total.toFixed(2)}</span>
              </div>
              
              <Button className="w-full mb-4 py-4 text-lg">
                Proceed to Checkout
              </Button>
              
              <div className="flex flex-col space-y-4 mt-6">
                <div className="flex items-center text-xs text-foreground/60 justify-center">
                  <Truck className="w-4 h-4 mr-2" /> Free delivery on orders above ₹1000
                </div>
                <p className="text-xs text-center text-foreground/50">
                  Secure checkout powered by Razorpay.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Truck } from "lucide-react";
