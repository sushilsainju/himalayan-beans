"use client";
import { store } from "@/store";
import { Provider } from "react-redux";
import "./globals.css";
import { Header } from "@/components/ui/header";
import { CartProvider } from "@/components/cart-provider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Provider store={store}>
          {/* <CartProvider> */}
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">{children}</main>
            {/* <Footer /> */}
          </div>
          {/* </CartProvider> */}
        </Provider>
      </body>
    </html>
  );
}
