import { allProducts } from "@/data/products";
import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/ProductDetailClient";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  const product = allProducts.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  // Find related products in same category
  const relatedProducts = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="bg-cream pt-10 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ProductDetailClient product={product} />

        {relatedProducts.length > 0 && (
          <div className="mt-32">
            <SectionHeading title="You May Also Like" subtitle="Related Sweets" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
              {relatedProducts.map(rp => (
                <ProductCard key={rp.id} {...rp} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
