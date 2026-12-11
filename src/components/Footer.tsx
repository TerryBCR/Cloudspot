import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-[#F5F3EE]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="inline-block border-2 border-[#F5F3EE] bg-[#F5F3EE] px-4 py-2.5">
            <Image
              src="/images/cloudspot-logo.png"
              alt="Cloudspot"
              width={260}
              height={96}
              className="h-20 w-auto object-contain sm:h-24"
            />
          </div>
          <p className="mt-3 font-mono text-xs uppercase tracking-wider text-[#F5F3EE]/80">
            SÚBETE A LA NUBE. • @_CLOUDSPOT • SOLO CUSCO
          </p>
          <a
            href="https://wa.me/51965317418"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block font-mono text-xs font-bold uppercase text-[#E60067] hover:underline"
          >
            PEDIR POR WHATSAPP →
          </a>
        </div>

        <div className="space-y-2 font-mono text-xs uppercase">
          <div className="font-bold text-[#E60067]">NAVEGACIÓN</div>
          <div className="flex flex-col gap-1.5">
            <a href="#catalogo" className="hover:underline">
              CATÁLOGO
            </a>
            <a href="#specs" className="hover:underline">
              ANATOMÍA ECO II
            </a>
            <a href="#faq" className="hover:underline">
              PREGUNTAS FRECUENTES
            </a>
          </div>
        </div>

        <div className="border-2 border-[#F5F3EE] p-4 font-mono text-xs leading-relaxed">
          <div className="mb-1 inline-block bg-white px-2 py-0.5 font-bold text-[#0A0A0A]">
            ADVERTENCIA 18+
          </div>
          <p className="mt-2 text-[#F5F3EE]/85">
            PRODUCTO CON NICOTINA. SU VENTA ESTÁ PROHIBIDA A MENORES DE 18 AÑOS. LA NICOTINA ES UNA
            SUSTANCIA ADICTIVA.
          </p>
        </div>
      </div>

      <div className="border-t border-[#F5F3EE]/20 px-4 py-4 text-center font-mono text-[11px] uppercase tracking-wider text-[#F5F3EE]/60">
        © 2026 CLOUDSPOT CUSCO — TODOS LOS DERECHOS RESERVADOS
      </div>
    </footer>
  );
}
