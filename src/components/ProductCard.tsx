"use client";

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';

export default function ProductCard(product: Product) {
  const { id, name, variants, image, category, isBestseller } = product;
  const { addToCart } = useCart();
  const price = variants[0]?.price || 0;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      productId: id,
      name,
      price,
      weight: variants[0].weight,
      quantity: 1,
      image
    });
  };

  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gold/10 flex flex-col h-full">
      <Link href={`/products/${id}`} className="relative h-64 w-full overflow-hidden block">
        <Image 
          src={image} 
          alt={name} 
          fill 
          className="object-cover transform group-hover:scale-105 transition-transform duration-500" 
        />
        
        {isBestseller && (
          <div className="absolute top-4 right-4 bg-brand-red text-gold text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md z-10">
            Bestseller
          </div>
        )}
        
        {/* Quick Add Button Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex justify-center z-10">
          <button 
            onClick={handleQuickAdd}
            className="bg-white/95 backdrop-blur-sm text-brand-red hover:bg-brand-red hover:text-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg transition-all duration-300 transform hover:scale-110 active:scale-95"
            title="Quick Add to Cart"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </Link>
      
      <div className="p-5 text-center flex-1 flex flex-col justify-between">
        <div>
          <span className="text-saffron-dark text-[10px] font-bold uppercase tracking-[0.2em] mb-2 block">{category}</span>
          <Link href={`/products/${id}`}>
            <h3 className="font-serif text-xl font-bold text-foreground mb-2 hover:text-brand-red transition-colors line-clamp-1">{name}</h3>
          </Link>
        </div>
        <div className="flex justify-center items-center space-x-2 mt-auto">
          <span className="text-foreground font-bold text-lg">₹{price}</span>
          <span className="text-foreground/40 text-sm line-through">₹{Math.round(price * 1.2)}</span>
        </div>
      </div>
    </div>
  );
}
