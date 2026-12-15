"use client";

import Image from "next/image";
import { ArrowDownRight, Flame } from "lucide-react";

interface HeroProps {
  onQuickAddKit: () => void;
}

export function Hero({ onQuickAddKit }: HeroProps) {
  return (
    <section className="border-b-[3px] border-[#0A0A0A] bg-[#F5F3EE]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
        {/* Left copy & CTA column */}
        <div className="flex flex-col justify-between border-b-[3px] border-[#0A0A0A] p-6 sm:p-10 lg:col-span-7 lg:border-b-0 lg:border-r-[3px] lg:p-14">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 border-[3px] border-[#0A0A0A] bg-[#0A0A0A] px-3.5 py-1.5 font-mono text-xs font-bold uppercase text-white brutal-shadow-accent">
              <Flame className="h-4 w-4 text-[#E60067]" strokeWidth={2.5} />
              <span>KIT LIFE POD ECO II — STOCK DISPONIBLE</span>
            </div>

            <h1 className="font-display text-5xl uppercase leading-[0.86] tracking-tighter sm:text-7xl xl:text-[5.75rem]">
              SÚBETE A LA{" "}
              <span className="mt-1 inline-block -rotate-1 border-[3px] border-[#0A0A0A] bg-[#E60067] px-3 py-1 text-white brutal-shadow">
                NUBE.
              </span>
            </h1>

            <p className="max-w-xl border-l-[4px] border-[#0A0A0A] pl-4 text-base font-medium leading-relaxed text-[#0A0A0A] sm:text-lg">
              Vapes recargables, cartuchos de 10,000 puffs y combos directos sin vueltas. Equipos
              sellados con pantalla digital. Entregas solo en Cusco (Real Plaza o coordinación).
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-6 border-t-[3px] border-[#0A0A0A] pt-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="inline-block border-[3px] border-[#0A0A0A] bg-[#FFFFFF] px-4 py-2 brutal-shadow">
              <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#4A4843]">
                PRECIO DESDE
              </div>
              <div className="font-display text-4xl leading-none tracking-tight text-[#E60067] tabular-nums sm:text-5xl">
                S/ 70
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#catalogo"
                className="brutal-btn inline-flex items-center gap-2 bg-[#0A0A0A] px-6 py-4 font-mono text-sm font-bold uppercase text-white"
              >
                <span>VER CATÁLOGO</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={2.5} />
              </a>
              <button
                type="button"
                onClick={onQuickAddKit}
                className="brutal-btn bg-[#E60067] px-6 py-4 font-mono text-sm font-bold uppercase text-white cursor-pointer"
              >
                COMPRAR ECO II
              </button>
            </div>
          </div>
        </div>

        {/* Right visual product column */}
        <div className="relative flex items-center justify-center bg-[#FFFFFF] p-6 sm:p-10 lg:col-span-5">
          <div className="relative w-full max-w-sm border-[3px] border-[#0A0A0A] bg-[#F5F3EE] shadow-[8px_8px_0px_#0A0A0A]">
            <div className="flex items-center justify-between border-b-[3px] border-[#0A0A0A] bg-[#0A0A0A] px-3.5 py-2.5 font-mono text-xs font-bold uppercase text-white">
              <span>LIFE POD ECO II</span>
              <span className="bg-[#E60067] px-2 py-0.5 text-white">650 mAh</span>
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
      <div className="overflow-hidden border-t-[3px] border-[#0A0A0A] bg-[#0A0A0A] py-3 text-white">
        <div className="animate-marquee font-mono text-xs font-bold uppercase tracking-widest">
          {Array.from({ length: 6 }).map((_, idx) => (
            <span key={idx} className="mx-6 flex items-center gap-6 whitespace-nowrap">
              <span>CLOUDSPOT @_CLOUDSPOT</span>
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
