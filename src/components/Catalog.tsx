"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Plus, Check } from "lucide-react";
import { PRODUCTS, type Product, type ProductCategory, type ProductVariant } from "@/data/products";
import { fetchCatalog } from "@/lib/catalog";

interface CatalogProps {
  onAddToCart: (product: Product, variant: ProductVariant) => void;
}

const CATEGORIES: { id: "all" | ProductCategory; label: string }[] = [
  { id: "all", label: "TODOS" },
  { id: "kits", label: "KITS" },
  { id: "combos", label: "COMBOS" },
  { id: "cartuchos", label: "CARTUCHOS 10K" },
];

export function Catalog({ onAddToCart }: CatalogProps) {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [activeCategory, setActiveCategory] = useState<"all" | ProductCategory>("all");
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const product of PRODUCTS) {
      if (product.variants[0]) {
        initial[product.id] = product.variants[0].id;
      }
    }
    return initial;
  });

  useEffect(() => {
    let mounted = true;
    fetchCatalog().then((loaded) => {
      if (!mounted) return;
      setProducts(loaded);
      setSelectedVariants((prev) => {
        const next = { ...prev };
        for (const p of loaded) {
          if (!next[p.id] && p.variants[0]) {
            next[p.id] = p.variants[0].id;
          }
        }
        return next;
      });
    });
    return () => {
      mounted = false;
    };
  }, []);

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section id="catalogo" className="border-b-[3px] border-[#0A0A0A] bg-[#F5F3EE] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-6 border-b-[3px] border-[#0A0A0A] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-4xl uppercase leading-none tracking-tight sm:text-5xl">
              CATÁLOGO
            </h2>
            <p className="mt-2 font-mono text-xs font-bold uppercase tracking-wider text-[#4A4843]">
              SELECCIONA TU SABOR O PACK • PRECIOS EN SOLES (S/)
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`border-[3px] border-[#0A0A0A] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#0A0A0A] text-white shadow-[4px_4px_0px_#E60067]"
                      : "bg-white text-[#0A0A0A] hover:bg-[#E60067] hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const activeVariantId = selectedVariants[product.id];
            const activeVariant =
              product.variants.find((v) => v.id === activeVariantId) ?? product.variants[0];

            return (
              <article key={product.id} className="brutal-card flex flex-col justify-between">
                <div>
                  {/* Top bar */}
                  <div className="flex items-center justify-between border-b-2 border-[#0A0A0A] bg-[#0A0A0A] px-4 py-2 font-mono text-xs font-bold uppercase text-white">
                    <span>{product.category}</span>
                    {product.badge ? (
                      <span className="bg-[#E60067] px-2 py-0.5 text-white">{product.badge}</span>
                    ) : (
                      <span className="text-[#F5F3EE]">STOCK: {activeVariant.stock}</span>
                    )}
                  </div>

                  {/* Product image */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b-2 border-[#0A0A0A] bg-[#FFFFFF]">
                    <Image
                      src={activeVariant.image}
                      alt={`${product.name} - ${activeVariant.flavorName}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-contain p-4 transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>

                  {/* Body */}
                  <div className="p-5">
                    <h3 className="font-display text-xl uppercase leading-tight tracking-tight">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A4843]">
                      {product.description}
                    </p>

                    {/* Specs grid */}
                    <div className="mt-4 grid grid-cols-2 border-t-2 border-l-2 border-[#0A0A0A]">
                      {product.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="border-r-2 border-b-2 border-[#0A0A0A] bg-[#F5F3EE] px-2.5 py-1.5"
                        >
                          <div className="font-mono text-[10px] uppercase text-[#4A4843]">
                            {spec.label}
                          </div>
                          <div className="font-mono text-xs font-bold uppercase tabular-nums">
                            {spec.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Variant selector */}
                    <div className="mt-4">
                      <div className="mb-2 flex items-center justify-between font-mono text-xs">
                        <span className="font-bold uppercase">SABOR / VARIANTE:</span>
                        <span className="truncate max-w-[170px] text-[#4A4843]">
                          {activeVariant.flavorName}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {product.variants.map((variant) => {
                          const selected = variant.id === activeVariant.id;
                          return (
                            <button
                              key={variant.id}
                              type="button"
                              onClick={() =>
                                setSelectedVariants((prev) => ({
                                  ...prev,
                                  [product.id]: variant.id,
                                }))
                              }
                              title={variant.flavorName}
                              aria-label={`Seleccionar ${variant.flavorName}`}
                              className={`flex items-center gap-1.5 border-2 border-[#0A0A0A] px-2.5 py-1 font-mono text-xs font-bold cursor-pointer ${
                                selected ? "bg-[#0A0A0A] text-white" : "bg-white text-[#0A0A0A]"
                              }`}
                            >
                              <span
                                className="inline-block h-3 w-3 shrink-0 border border-[#0A0A0A]"
                                style={{ backgroundColor: variant.colorHex }}
                              />
                              <span className="max-w-[110px] truncate">{variant.flavorName}</span>
                              {selected && <Check className="h-3 w-3 shrink-0 text-[#E60067]" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Price & Add to Cart */}
                <div className="flex items-center justify-between border-t-[3px] border-[#0A0A0A] bg-[#0A0A0A] p-4 text-white">
                  <div>
                    {product.compareAtPen && (
                      <div className="font-mono text-xs text-white/60 line-through tabular-nums">
                        S/ {product.compareAtPen}
                      </div>
                    )}
                    <div className="font-display text-3xl leading-none tabular-nums text-white">
                      S/ {product.pricePen}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddToCart(product, activeVariant)}
                    disabled={activeVariant.stock <= 0}
                    className="flex items-center gap-1.5 border-[3px] border-white bg-[#E60067] px-4 py-2.5 font-mono text-xs font-bold uppercase text-white shadow-[3px_3px_0px_#FFFFFF] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 disabled:opacity-50 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" strokeWidth={2.5} />
                    <span>AÑADIR</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
