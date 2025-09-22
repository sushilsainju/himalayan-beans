"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Product } from "@himalayan-brew/types";
// import { useCart } from "@/components/cart-provider";
import Image from "next/image";
import { useDispatch } from "react-redux";
import { addToCart } from "@/store/cartSlice";

interface FeaturedCoffeeCardProps {
  product: Product;
}

export const FeaturedProductCard = ({ product }: FeaturedCoffeeCardProps) => {
  // const { addToCart } = useCart();
  const dispatch = useDispatch();

  // Destination path uses product.handle when available, otherwise fallback to id
  const handle = (product as any).handle ?? product.id;

  return (
    <Link
      href={`/products/${handle}`}
      className="block"
      aria-label={`View details for ${product.title}`}
    >
      <Card className="overflow-hidden hover:shadow-medium transition-shadow">
        <div className="aspect-video bg-muted">
          <Image
            src={product.imageUrl}
            alt={product.title}
            width={400}
            height={300}
            className="object-cover"
          />
        </div>
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold text-coffee-dark mb-2">
            {product.title}
          </h3>
          <p className="text-muted-foreground mb-4">{product.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-highland-gold">
              ${product.price}
            </span>
            <Button
              className="bg-coffee-dark text-white hover:bg-coffee-dark/90"
              onClick={(e) => {
                // Prevent the Link navigation when clicking the button
                e.stopPropagation();
                e.preventDefault();
                dispatch(addToCart(product));
                // addToCart(product);
              }}
            >
              Add to Cart
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
