"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Coffee, Product } from "@himalayan-brew/types";
import { useCart } from "@/components/cart-provider";

interface FeaturedCoffeeCardProps {
  product: Product;
}

export const FeaturedProductCard = ({ product }: FeaturedCoffeeCardProps) => {
  const { addToCart } = useCart();
  const imageUrl = "https://your-bucket-name.s3.amazonaws.com/image.jpg";

  return (
    <Card className="overflow-hidden hover:shadow-medium transition-shadow">
      <div className="aspect-video bg-muted"></div>
      <CardContent className="p-6">
        <Image
          src={imageUrl}
          alt="Coffee Product"
          width={400}
          height={300}
          className="object-cover rounded-lg"
        />
        <h3 className="text-xl font-semibold text-coffee-dark mb-2">
          {product.name}
        </h3>
        <p className="text-muted-foreground mb-4">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-highland-gold">
            {product.price}
          </span>
          <Button
            className="bg-coffee-dark text-white hover:bg-coffee-dark/90"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
