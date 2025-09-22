"use client";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";
import { use } from "react";
import { selectCartSubtotal } from "@/store/cartSlice";

export function CartIcon() {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = useSelector(selectCartSubtotal);

  return (
    <Link href="/cart" className="relative inline-flex items-center">
      <ShoppingCart className="h-6 w-6 text-coffee-dark" />
      {totalItems > 0 && (
        <>
          <span className="ml-2 text-sm font-medium text-coffee-dark">
            ${subtotal.toFixed(2)}
          </span>
          <span className="absolute -top-3 left-4   bg-highland-gold text-coffee-dark text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
            {totalItems}
          </span>
        </>
      )}
    </Link>
  );
}
