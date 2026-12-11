"use client";

import Image from "next/image";
import { ArrowDownRight, Flame } from "lucide-react";

interface HeroProps {
  onQuickAddKit: () => void;
}

export function Hero({ onQuickAddKit }: HeroProps) {
  return (
    <section className="border-b-2 border-[#0A0A0A] bg-[#F5F3EE]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
        {/* Left copy & CTA column */}
        <div className="flex flex-col justify-between border-b-2 border-[#0A0A0A] p-6 sm:p-10 lg:col-span-7 lg:border-b-0 lg:border-r-2 lg:p-14">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 border-2 border-[#0A0A0A] bg-[#0A0A0A] px-3 py-1 font-mono text-xs font-bold uppercase text-white">
              <Flame className="h-3.5 w-3.5 text-[#E60067]" strokeWidth={2.5} />
              <span>KIT LIFE POD ECO II — STOCK DISPONIBLE</span>
            </div>

            <h1 className="font-display text-5xl uppercase leading-[0.92] tracking-tight sm:text-7xl xl:text-[5.25rem]">
              SÚBETE A LA{" "}
              <span className="inline-block bg-[#E60067] px-2 text-white">NUBE.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#4A4843] sm:text-lg">
              Vapes recargables, cartuchos de 10,000 puffs y combos directos sin vueltas. Equipos
              sellados con pantalla digital. Entregas solo en Cusco (Real Plaza o coordinación).
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-6 border-t-2 border-[#0A0A0A] pt-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#4A4843]">
                PRECIO DESDE
              </div>
              <div className="font-display text-5xl tracking-tight text-[#E60067] tabular-nums sm:text-6xl">
                S/ 70
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#catalogo"
                className="brutal-btn inline-flex items-center gap-2 bg-[#0A0A0A] px-6 py-3.5 font-mono text-sm font-bold uppercase text-white"
              >
                <span>VER CATÁLOGO</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={2.5} />
              </a>
              <button
                type="button"
                onClick={onQuickAddKit}
                className="brutal-btn bg-[#E60067] px-6 py-3.5 font-mono text-sm font-bold uppercase text-white cursor-pointer"
              >
                COMPRAR ECO II
              </button>
            </div>
          </div>
        </div>

        {/* Right visual flyer column */}
        <div className="relative flex items-center justify-center bg-[#FFFFFF] p-6 sm:p-10 lg:col-span-5">
          <div className="relative w-full max-w-sm border-2 border-[#0A0A0A] bg-[#F5F3EE] brutal-shadow">
            <div className="flex items-center justify-between border-b-2 border-[#0A0A0A] bg-[#0A0A0A] px-3 py-2 font-mono text-xs font-bold uppercase text-white">
              <span>LIFE POD ECO II</span>
              <span className="text-[#E60067]">99% LED</span>
            </div>
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#FFFFFF] p-4">
              <Image
                src="/images/product-eco2-pink.jpg"
                alt="Kit Life Pod Eco II - Cloudspot"
                fill
                sizes="(max-width: 1024px) 100vw, 384px"
                className="object-contain p-4"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Marquee strip */}
      <div className="overflow-hidden border-t-2 border-[#0A0A0A] bg-[#0A0A0A] py-2.5 text-white">
        <div className="animate-marquee font-mono text-xs font-bold uppercase tracking-widest">
          {Array.from({ length: 6 }).map((_, idx) => (
            <span key={idx} className="mx-6 flex items-center gap-6 whitespace-nowrap">
              <span>CLOUDSPOT CUSCO @_CLOUDSPOT</span>
              <span className="text-[#E60067]">■</span>
              <span>ENTREGAS REAL PLAZA O COORDINACIÓN</span>
              <span className="text-[#E60067]">■</span>
              <span>YAPE / PLIN / CONTRAENTREGA</span>
              <span className="text-[#E60067]">■</span>
              <span>SOLO MAYORES 18+</span>
              <span className="text-[#E60067]">■</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
