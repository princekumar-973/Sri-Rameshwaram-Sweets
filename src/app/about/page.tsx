import SectionHeading from "@/components/SectionHeading";
import Image from "next/image";

export default function About() {
  return (
    <div className="bg-cream pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Our Heritage" subtitle="About Sri Rameshwaram Sweets" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-12 items-center">
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl border-4 border-gold/20">
            <div className="absolute inset-0 bg-brand-red/10"></div>
            <div className="absolute inset-0 flex items-center justify-center bg-cream/50 backdrop-blur-sm">
              <span className="font-serif text-2xl text-brand-red font-bold">Brand Image Placeholder</span>
            </div>
          </div>
          
          <div className="space-y-6 text-lg text-foreground/80 leading-relaxed">
            <p>
              Founded in 1985 in the bustling bylanes of Old Delhi, <strong className="text-brand-red font-semibold">Sri Rameshwaram Sweets</strong> began with a simple mission: to craft traditional Indian mithai using the purest ingredients and time-honored recipes.
            </p>
            <p>
              What started as a modest sweet shop has now blossomed into a beloved heritage brand, synonymous with quality, authenticity, and celebration. Over the decades, our master halwais (confectioners) have preserved the secret blends of spices, the exact temperatures for roasting gram flour, and the perfect consistency of sugar syrup.
            </p>
            <p>
              We pride ourselves on using 100% pure desi ghee, premium nuts sourced from the finest orchards, and milk from trusted local dairies. From the melt-in-your-mouth Kaju Katli to our syrupy, golden Jalebis, every bite is a testament to our unwavering commitment to excellence.
            </p>
            <div className="bg-cream-dark p-6 rounded-xl border-l-4 border-gold mt-8">
              <p className="font-serif italic text-brand-red text-xl">
                "Our sweets are not just confections; they are memories woven with sugar, nostalgia, and love."
              </p>
              <span className="block mt-4 text-sm font-bold text-saffron-dark uppercase tracking-widest">— The Founder</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
