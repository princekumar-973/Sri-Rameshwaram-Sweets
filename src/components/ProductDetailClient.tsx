"use client";

import { useState } from "react";
import Image from "next/image";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Minus, Plus, ShoppingCart, Truck, ShieldCheck } from "lucide-react";
import Button from "./Button";

export default function ProductDetailClient({ product }: { product: Product }) {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState("");
  const [deliveryStatus, setDeliveryStatus] = useState<string | null>(null);
  
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: selectedVariant.price,
      weight: selectedVariant.weight,
      quantity: quantity,
      image: product.image
    });
  };

  const checkPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.length === 6) {
      setDeliveryStatus("Delivery available! Estimated delivery in 2-3 business days.");
    } else {
      setDeliveryStatus("Please enter a valid 6-digit pincode.");
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white rounded-3xl shadow-sm border border-gold/10 p-6 md:p-12 overflow-hidden">
      {/* Image Gallery */}
      <div className="relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden bg-cream border border-gold/20">
        <Image 
          src={product.image} 
          alt={product.name} 
          fill 
          className="object-cover hover:scale-105 transition-transform duration-700" 
          priority
        />
        {product.dietary && product.dietary.map((tag, i) => (
          <div key={i} className="absolute top-4 left-4 bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full shadow-md border border-green-200">
            {tag}
          </div>
        ))}
      </div>

      {/* Product Info */}
      <div className="flex flex-col">
        <div className="mb-2 text-saffron-dark font-medium uppercase tracking-widest text-sm">
          {product.category} {product.subCategory && `• ${product.subCategory}`}
        </div>
        
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-brand-red mb-4">{product.name}</h1>
        
        <p className="text-foreground/80 text-lg mb-8 leading-relaxed">
          {product.description}
        </p>

        <div className="flex items-end gap-4 mb-8">
          <span className="text-4xl font-bold text-foreground">₹{selectedVariant.price}</span>
          <span className="text-xl text-foreground/50 line-through mb-1">₹{Math.round(selectedVariant.price * 1.2)}</span>
          <span className="text-brand-red font-medium text-sm mb-2 ml-2 bg-brand-red/10 px-2 py-1 rounded">Save 20%</span>
        </div>

        {/* Weight Selection */}
        <div className="mb-8">
          <h3 className="font-medium text-foreground mb-3 uppercase tracking-wider text-sm">Select Weight</h3>
          <div className="flex flex-wrap gap-3">
            {product.variants.map((v, i) => (
              <button
                key={i}
                onClick={() => setSelectedVariant(v)}
                className={`px-6 py-3 rounded-lg border-2 font-medium transition-all duration-300 ${
                  selectedVariant.weight === v.weight 
                    ? 'border-brand-red bg-brand-red/5 text-brand-red shadow-sm' 
                    : 'border-gold/30 hover:border-gold hover:bg-gold/5 text-foreground'
                }`}
              >
                {v.weight}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity & Add to Cart */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <div className="flex items-center border border-gold/40 rounded-lg bg-cream-dark h-14 w-full sm:w-32 shrink-0 overflow-hidden">
            <button 
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="flex-1 h-full flex items-center justify-center hover:bg-gold/20 hover:text-brand-red transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="flex-1 text-center font-bold text-lg">{quantity}</span>
            <button 
              onClick={() => setQuantity(quantity + 1)}
              className="flex-1 h-full flex items-center justify-center hover:bg-gold/20 hover:text-brand-red transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          
          <Button 
            variant="primary" 
            className="flex-1 h-14 text-lg shadow-xl shadow-brand-red/20 flex items-center justify-center gap-2 hover:-translate-y-1 transition-transform"
            onClick={handleAddToCart}
          >
            <ShoppingCart className="w-5 h-5" /> Add to Cart • ₹{selectedVariant.price * quantity}
          </Button>
        </div>

        <hr className="border-gold/20 mb-8" />

        {/* Pincode Checker */}
        <div className="bg-cream-dark rounded-xl p-6 border border-gold/20 mb-8">
          <h3 className="font-medium flex items-center mb-4">
            <Truck className="w-5 h-5 mr-2 text-saffron" /> Check Delivery Availability
          </h3>
          <form onSubmit={checkPincode} className="flex gap-2">
            <input 
              type="text" 
              placeholder="Enter Pincode" 
              maxLength={6}
              value={pincode}
              onChange={(e) => setPincode(e.target.value.replace(/[^0-9]/g, ''))}
              className="flex-1 px-4 py-3 rounded-md border border-gold/30 focus:outline-none focus:ring-2 focus:ring-brand-red/50 bg-white"
            />
            <button type="submit" className="bg-gold text-brand-red-dark px-6 py-3 rounded-md font-bold hover:bg-saffron transition-colors">
              Check
            </button>
          </form>
          {deliveryStatus && (
            <p className={`mt-3 text-sm font-medium ${deliveryStatus.includes('available') ? 'text-green-600' : 'text-brand-red'}`}>
              {deliveryStatus}
            </p>
          )}
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-green-50 text-green-800 border border-green-100">
            <ShieldCheck className="w-6 h-6 text-green-600" />
            <span className="text-sm font-medium leading-tight">100% Pure<br/>Ingredients</span>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-saffron/10 text-saffron-dark border border-saffron/20">
            <Truck className="w-6 h-6 text-saffron" />
            <span className="text-sm font-medium leading-tight">Fast & Fresh<br/>Delivery</span>
          </div>
        </div>

      </div>
    </div>
  );
}
