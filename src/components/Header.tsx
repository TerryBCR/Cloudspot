"use client";

import Image from "next/image";
import { ShoppingBag } from "lucide-react";

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-[#0A0A0A] bg-[#F5F3EE]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6">
        <a
          href="#"
          className="flex items-center gap-3"
          aria-label="Cloudspot inicio"
        >
          <Image
            src="/images/cloudspot-logo.png"
            alt="Cloudspot"
            width={220}
            height={80}
            className="h-14 w-auto object-contain sm:h-20"
            priority
          />
          <span className="hidden border-2 border-[#0A0A0A] bg-[#E60067] px-2 py-0.5 font-mono text-xs font-bold text-white sm:inline-block">
            18+
          </span>
        </a>

        <nav className="hidden items-center gap-6 font-mono text-xs font-bold uppercase tracking-wider md:flex">
          <a href="#catalogo" className="hover:text-[#E60067] transition-colors">
            CATÁLOGO
          </a>
          <a href="#specs" className="hover:text-[#E60067] transition-colors">
            DETALLES
          </a>
          <a href="#resenas" className="hover:text-[#E60067] transition-colors">
            RESEÑAS
          </a>
          <a href="#faq" className="hover:text-[#E60067] transition-colors">
            PREGUNTAS
          </a>
          <a
            href="https://instagram.com/_cloudspot"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#4A4843] hover:text-[#0A0A0A]"
          >
            @_CLOUDSPOT
          </a>
        </nav>

        <button
          type="button"
          onClick={onOpenCart}
          className="brutal-btn flex items-center gap-2 bg-[#FFFFFF] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
        >
          <ShoppingBag className="h-4 w-4" strokeWidth={2.5} />
          <span className="tabular-nums">CARRITO ({cartCount})</span>
        </button>
      </div>
    </header>
  );
}
