import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#F5F3EE] text-[#0A0A0A]">
      <header className="border-b-[3px] border-[#0A0A0A] bg-[#F5F3EE]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" aria-label="Volver a Cloudspot">
            <Image
              src="/images/cloudspot-logo.png"
              alt="Cloudspot"
              width={200}
              height={72}
              className="h-12 w-auto object-contain sm:h-16"
              priority
            />
          </Link>
          <span className="border-[3px] border-[#0A0A0A] bg-[#E60067] px-2.5 py-0.5 font-mono text-xs font-bold text-white">
            18+
          </span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-4xl flex-1 items-center justify-center px-4 py-16 sm:px-6">
        <div className="w-full border-[3px] border-[#0A0A0A] bg-white p-6 shadow-[8px_8px_0px_#0A0A0A] sm:p-12">
          <div className="mb-6 inline-block border-[3px] border-[#0A0A0A] bg-[#0A0A0A] px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-white">
            ERROR DE RUTA
          </div>

          <div className="font-display text-7xl leading-none tracking-tighter text-[#E60067] tabular-nums sm:text-9xl">
            404
          </div>

          <h1 className="mt-4 font-display text-3xl uppercase leading-none tracking-tight sm:text-5xl">
            ESTA NUBE NO EXISTE.
          </h1>

          <p className="mt-4 max-w-lg border-l-[4px] border-[#0A0A0A] pl-4 text-base leading-relaxed text-[#4A4843]">
            El enlace que abriste no está disponible o fue movido. Vuelve al catálogo para ver los
            equipos y cartuchos disponibles.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="brutal-btn inline-flex items-center gap-2 bg-[#0A0A0A] px-6 py-3.5 font-mono text-sm font-bold uppercase text-white"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2.5} />
              <span>VOLVER A CLOUDSPOT</span>
            </Link>
            <Link
              href="/#catalogo"
              className="brutal-btn bg-[#E60067] px-6 py-3.5 font-mono text-sm font-bold uppercase text-white"
            >
              VER CATÁLOGO
            </Link>
          </div>
        </div>
      </main>

      <footer className="border-t-[3px] border-[#0A0A0A] bg-[#0A0A0A] px-4 py-4 text-center font-mono text-[11px] uppercase tracking-wider text-[#F5F3EE]/70">
        © 2026 CLOUDSPOT CUSCO — @_CLOUDSPOT
      </footer>
    </div>
  );
}
