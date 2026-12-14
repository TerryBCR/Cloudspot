"use client";

import { useState, useSyncExternalStore } from "react";
import { toast } from "sonner";
import { AgeGate } from "@/components/AgeGate";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Catalog } from "@/components/Catalog";
import { Reviews } from "@/components/Reviews";
import { FaqSection, SpecsSection } from "@/components/SpecsAndFaq";
import { Footer } from "@/components/Footer";
import { CartDrawer, type CartItem } from "@/components/CartDrawer";
import { PRODUCTS, type Product, type ProductVariant } from "@/data/products";

const CART_STORAGE_KEY = "cloudspot_cart_v1";
const CART_EVENT = "cloudspot-cart-change";
const EMPTY_CART: CartItem[] = [];

let cachedRaw: string | null = null;
let cachedParsed: CartItem[] = EMPTY_CART;

function subscribeCart(callback: () => void) {
  window.addEventListener(CART_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CART_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getCartSnapshot(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    cachedParsed = raw ? (JSON.parse(raw) as CartItem[]) : EMPTY_CART;
    return cachedParsed;
  } catch {
    return EMPTY_CART;
  }
}

function getCartServerSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function writeCart(next: CartItem[]) {
  try {
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    cachedParsed = next;
    localStorage.setItem(CART_STORAGE_KEY, serialized);
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // ignore storage errors
  }
}

export default function Home() {
  const cart = useSyncExternalStore(subscribeCart, getCartSnapshot, getCartServerSnapshot);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (product: Product, variant: ProductVariant) => {
    const key = `${product.id}__${variant.id}`;
    const existing = cart.find((i) => i.key === key);
    const next = existing
      ? cart.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i))
      : [...cart, { key, product, variant, quantity: 1 }];
    writeCart(next);
    toast.success(`Agregado: ${product.name} (${variant.flavorName})`);
  };

  const handleQuickAddKit = () => {
    const mainKit = PRODUCTS[0];
    const firstVariant = mainKit.variants[0];
    if (mainKit && firstVariant) {
      handleAddToCart(mainKit, firstVariant);
      setIsCartOpen(true);
    }
  };

  const handleUpdateQty = (key: string, delta: number) => {
    const next = cart
      .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
      .filter((i) => i.quantity > 0);
    writeCart(next);
  };

  const handleRemoveItem = (key: string) => {
    writeCart(cart.filter((i) => i.key !== key));
  };

  const handleClearCart = () => {
    writeCart([]);
  };

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex min-h-screen flex-col">
      <AgeGate />
      <Header cartCount={totalCount} onOpenCart={() => setIsCartOpen(true)} />
      <main className="flex-1">
        <Hero onQuickAddKit={handleQuickAddKit} />
        <Catalog onAddToCart={handleAddToCart} />
        <SpecsSection />
        <Reviews />
        <FaqSection />
      </main>
      <Footer />
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
