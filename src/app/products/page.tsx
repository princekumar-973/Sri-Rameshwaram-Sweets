import SectionHeading from "@/components/SectionHeading";
import { allProducts } from "@/data/products";
import ProductListClient from "@/components/ProductListClient";

export default async function Products({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const resolvedSearchParams = await searchParams;
  const currentCategory = (resolvedSearchParams?.category as string) || 'All';

  return (
    <div className="bg-cream pt-10 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Our Menu" subtitle="Explore Our Delicacies" />
        
        <ProductListClient 
          initialProducts={allProducts} 
          initialCategory={currentCategory} 
        />
      </div>
    </div>
  );
}
