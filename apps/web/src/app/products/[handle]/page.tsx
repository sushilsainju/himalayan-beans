"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import { useGetProductsQuery } from "@/store/api";
import { Button } from "@/components/ui/button";
// import { useCart } from "@/components/cart-provider";
import { useDispatch } from "react-redux";
import { addToCart } from "@/store/cartSlice";

export default function ProductPage() {
  const params = useParams<{ handle: string }>();
  const handle = params?.handle;
  const { data: products, isLoading, isError } = useGetProductsQuery();
  // const { addToCart } = useCart();
  const dispatch = useDispatch();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        Loading...
      </div>
    );
  }

  if (isError || !products) {
    return (
      <div className="flex justify-center items-center min-h-screen text-red-600">
        Error loading product
      </div>
    );
  }

  const product = products.find(
    (p: any) => p.id === handle || p.handle === handle
  );

  if (!product) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        Product not found
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-muted rounded-lg overflow-hidden">
          <Image
            src={product.imageUrl}
            alt={product.title}
            width={600}
            height={600}
            className="object-cover w-full h-auto"
          />
        </div>
        <div>
          <h1 className="text-4xl font-bold text-coffee-dark mb-4">
            {product.title}
          </h1>
          <p className="text-muted-foreground mb-6">{product.description}</p>
          <p className="text-2xl font-bold text-highland-gold mb-6">
            ${product.price}
          </p>
          <p className="text-lg text-muted-foreground mb-6">
            {product.weight}g
          </p>
          <div className="flex items-center gap-4">
            <Button
              className="bg-coffee-dark text-white hover:bg-coffee-dark/90"
              onClick={() => dispatch(addToCart(product))}
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
