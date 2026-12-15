"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS, TECH_SPECS } from "@/data/products";

export function SpecsSection() {
  return (
    <section
      id="specs"
      className="border-b-[3px] border-[#0A0A0A] bg-[#0A0A0A] py-16 text-[#F5F3EE] sm:py-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <div className="border-[3px] border-[#F5F3EE] bg-[#F5F3EE] text-[#0A0A0A] shadow-[8px_8px_0px_#E60067]">
            <div className="flex items-center justify-between border-b-[3px] border-[#0A0A0A] bg-[#E60067] px-3.5 py-2.5 font-mono text-xs font-bold uppercase text-white">
              <span>COMBO +1 CARTUCHO — S/ 105</span>
              <span className="bg-[#0A0A0A] px-2 py-0.5 text-white">20K PUFFS</span>
            </div>
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#FFFFFF]">
              <Image
                src="/images/product-eco2-combo.jpg"
                alt="Kit Life Pod Eco II + 1 cartucho adicional"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-contain p-4"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <h2 className="font-display text-4xl uppercase leading-none tracking-tight sm:text-5xl">
            ASÍ FUNCIONA EL{" "}
            <span className="inline-block border-[3px] border-[#F5F3EE] bg-[#E60067] px-2.5 py-0.5 text-white">
              ECO II
            </span>
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#F5F3EE]/80">
            Diseñado para no botar la batería cada semana. Recargas por USB-C, controlas el nivel
            en la pantalla LED y solo intercambias el cartucho cuando se termina.
          </p>

          <div className="mt-8 grid grid-cols-1 border-t-[3px] border-l-[3px] border-[#F5F3EE] sm:grid-cols-2">
            {TECH_SPECS.map((spec) => (
              <div
                key={spec.code}
                className="border-r-[3px] border-b-[3px] border-[#F5F3EE] bg-[#141414] p-5"
              >
                <div className="font-mono text-xs font-bold text-[#E60067]">{spec.code}</div>
                <h3 className="mt-1 font-display text-lg uppercase tracking-tight text-white">
                  {spec.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F3EE]/75">{spec.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b-[3px] border-[#0A0A0A] bg-[#FFFFFF] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2 className="mb-8 font-display text-4xl uppercase leading-none tracking-tight sm:text-5xl">
          PREGUNTAS FRECUENTES
        </h2>

        <div className="border-t-[3px] border-[#0A0A0A] shadow-[6px_6px_0px_#0A0A0A]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="border-b-[3px] border-x-[3px] border-[#0A0A0A] bg-[#F5F3EE]">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left font-display text-base uppercase tracking-tight hover:bg-white transition-colors cursor-pointer sm:text-lg"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-150 ${
                      isOpen ? "rotate-180 text-[#E60067]" : ""
                    }`}
                    strokeWidth={2.5}
                  />
                </button>
                {isOpen && (
                  <div className="border-t-[3px] border-[#0A0A0A] bg-white p-5 text-sm leading-relaxed text-[#0A0A0A]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
