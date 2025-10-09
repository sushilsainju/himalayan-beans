"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useGetProductsQuery } from "@/store/api";
import { FeaturedProductCard } from "./featuredProductCard";
import { Product } from "@himalayan-brew/types";

export const FeaturedCoffee = () => {
  const { data: products, isLoading, isError } = useGetProductsQuery();

  if (isLoading) {
    return (
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <p>Loading featured coffees...</p>
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="py-20">
        <div className="container mx-auto px-4 text-center text-red-600">
          <p>Failed to load featured coffees.</p>
        </div>
      </section>
    );
  }
  console.log("Products in FeaturedCoffee:", products);
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-coffee-dark mb-4">
            Featured Coffees
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our carefully curated selection of single-origin and blended
            coffees
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products?.map((product: Product) => (
            <FeaturedProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/products">
            <Button
              variant="outline"
              size="lg"
              className="border-coffee-dark text-coffee-dark hover:bg-coffee-dark hover:text-white"
            >
              View All Coffee
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
