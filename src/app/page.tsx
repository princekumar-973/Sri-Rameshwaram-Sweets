import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Clock, Award } from "lucide-react";
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import { allProducts, categories } from "@/data/products";

export default function Home() {
  const bestsellers = allProducts.filter(p => p.isBestseller).slice(0, 4);
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[75vh] lg:h-[85vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/hero_mithai.png" 
            alt="Sri Rameshwaram Sweets" 
            fill 
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-brand-red-dark/80 via-transparent to-black/20"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-10">
          <span className="text-gold font-bold tracking-[0.4em] uppercase mb-4 block animate-fade-in drop-shadow-sm">Since 1985</span>
          <h1 className="font-serif text-5xl md:text-8xl font-bold text-cream mb-6 leading-tight drop-shadow-2xl">
            Tradition in <span className="text-gold">Every Bite</span>
          </h1>
          <p className="text-cream text-lg md:text-2xl mb-10 max-w-2xl mx-auto font-medium drop-shadow-md">
            Experience the rich heritage of Indian sweets, crafted with pure ghee, premium ingredients, and generations of love.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button href="/products" variant="primary" className="w-full sm:w-auto text-lg px-10 py-4 shadow-xl shadow-brand-red-dark/50">
              Explore Our Menu
            </Button>
            <Button href="#bestsellers" variant="outline" className="w-full sm:w-auto text-lg px-10 py-4 border-gold text-gold hover:bg-gold hover:text-brand-red-dark">
              View Bestsellers
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Shop by Category" subtitle="Our Specialties" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {categories.slice(0, 3).map((category, idx) => (
              <Link href={`/products?category=${category.name}`} key={idx} className="group relative h-80 rounded-2xl overflow-hidden shadow-md block">
                <Image src={category.image} alt={category.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="font-serif text-2xl font-bold text-cream mb-2 group-hover:text-gold transition-colors">{category.name}</h3>
                  <p className="text-cream/80 text-sm flex items-center">
                    Explore <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform" />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="py-16 bg-saffron text-brand-red-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#5C0000 2px, transparent 2px)', backgroundSize: '20px 20px' }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4">Festive Season Pre-Orders Open!</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto font-medium">Get 15% off on all assorted gift boxes. Use code: <span className="bg-brand-red text-gold px-3 py-1 rounded font-bold ml-2 shadow-sm">FESTIVE15</span></p>
          <Button href="/products" variant="primary" className="bg-brand-red-dark text-gold hover:bg-black">
            Pre-order Now
          </Button>
        </div>
      </section>

      {/* Bestsellers Section */}
      <section id="bestsellers" className="py-24 bg-cream-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Our Bestsellers" subtitle="Loved by Thousands" />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {bestsellers.map(product => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button href="/products" variant="outline" className="border-brand-red text-brand-red hover:bg-brand-red hover:text-cream">
              View All Sweets
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
