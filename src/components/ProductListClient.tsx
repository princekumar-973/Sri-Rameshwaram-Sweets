"use client";

import { useState, useMemo } from "react";
import { Product, categories } from "@/data/products";
import ProductCard from "./ProductCard";
import { Filter, ChevronDown, Check } from "lucide-react";

interface ProductListClientProps {
  initialProducts: Product[];
  initialCategory: string;
}

export default function ProductListClient({ initialProducts, initialCategory }: ProductListClientProps) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [dietaryFilter, setDietaryFilter] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"featured" | "price-low" | "price-high">("featured");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...initialProducts];

    // Category Filter
    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }

    // Dietary Filter
    if (dietaryFilter) {
      result = result.filter(p => p.dietary?.includes(dietaryFilter));
    }

    // Sort
    if (sortBy === "price-low") {
      result.sort((a, b) => (a.variants[0]?.price || 0) - (b.variants[0]?.price || 0));
    } else if (sortBy === "price-high") {
      result.sort((a, b) => (b.variants[0]?.price || 0) - (a.variants[0]?.price || 0));
    }

    return result;
  }, [initialProducts, activeCategory, dietaryFilter, sortBy]);

  const dietaryOptions = ["Sugar Free", "Vegan", "Gluten Free"];

  return (
    <div className="flex flex-col lg:flex-row gap-8 mt-8">
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden flex justify-between items-center mb-4">
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="flex items-center gap-2 bg-cream-dark px-4 py-2 rounded-md font-medium"
        >
          <Filter className="w-4 h-4" /> Filters
        </button>
        <span className="text-sm font-medium">{filteredProducts.length} Products</span>
      </div>

      {/* Sidebar */}
      <aside className={`w-full lg:w-64 shrink-0 ${isSidebarOpen ? 'block' : 'hidden lg:block'}`}>
        <div className="bg-white rounded-xl shadow-sm border border-gold/20 p-6 sticky top-24">
          
          {/* Categories */}
          <div className="mb-8">
            <h3 className="font-serif font-bold text-lg text-brand-red mb-4 border-b border-gold/30 pb-2">Categories</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => setActiveCategory('All')}
                  className={`w-full text-left flex justify-between items-center py-1 ${activeCategory === 'All' ? 'text-brand-red font-bold' : 'text-foreground/80 hover:text-brand-red'}`}
                >
                  All Sweets
                  {activeCategory === 'All' && <Check className="w-4 h-4" />}
                </button>
              </li>
              {categories.map((cat, i) => (
                <li key={i}>
                  <button 
                    onClick={() => setActiveCategory(cat.name)}
                    className={`w-full text-left flex justify-between items-center py-1 ${activeCategory === cat.name ? 'text-brand-red font-bold' : 'text-foreground/80 hover:text-brand-red'}`}
                  >
                    {cat.name}
                    {activeCategory === cat.name && <Check className="w-4 h-4" />}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Dietary Needs */}
          <div className="mb-8">
            <h3 className="font-serif font-bold text-lg text-brand-red mb-4 border-b border-gold/30 pb-2">Dietary Needs</h3>
            <ul className="space-y-3">
              {dietaryOptions.map((opt, i) => (
                <li key={i}>
                  <label className="flex items-center cursor-pointer group">
                    <input 
                      type="checkbox" 
                      className="form-checkbox text-brand-red rounded border-gold/50 focus:ring-brand-red h-5 w-5 mr-3 cursor-pointer"
                      checked={dietaryFilter === opt}
                      onChange={() => setDietaryFilter(dietaryFilter === opt ? null : opt)}
                    />
                    <span className="text-foreground/80 group-hover:text-brand-red">{opt}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        {/* Top Bar */}
        <div className="hidden lg:flex justify-between items-center mb-8 bg-white p-4 rounded-xl border border-gold/20 shadow-sm">
          <span className="font-medium text-foreground/80">Showing {filteredProducts.length} items</span>
          
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground/60">Sort by:</span>
            <div className="relative">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="appearance-none bg-cream-dark border border-gold/30 rounded-md py-2 pl-4 pr-10 focus:outline-none focus:ring-1 focus:ring-brand-red font-medium"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
              <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-foreground/60" />
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-white rounded-xl border border-gold/20 shadow-sm">
            <h3 className="text-2xl font-serif text-foreground/50 mb-4">No products found matching your filters.</h3>
            <button 
              onClick={() => { setActiveCategory('All'); setDietaryFilter(null); }}
              className="text-brand-red font-medium hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
