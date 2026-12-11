"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { ShieldAlert } from "lucide-react";

const STORAGE_KEY = "cloudspot_age_verified_v1";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getSnapshot() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "true" ? "verified" : "open";
  } catch {
    return "open";
  }
}

function getServerSnapshot() {
  return "loading" as const;
}

export function AgeGate() {
  const storedStatus = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [localOverride, setLocalOverride] = useState<"verified" | "denied" | "open" | null>(null);

  const status = localOverride ?? storedStatus;

  const handleConfirm = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // ignore storage errors
    }
    setLocalOverride("verified");
  };

  if (status === "loading" || status === "verified") {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/90 p-4"
    >
      <div className="w-full max-w-md border-2 border-[#0A0A0A] bg-[#F5F3EE] p-6 sm:p-8 brutal-shadow-accent">
        <div className="mb-5 flex items-center justify-between border-b-2 border-[#0A0A0A] pb-3">
          <Image
            src="/images/cloudspot-logo.png"
            alt="Cloudspot"
            width={180}
            height={64}
            className="h-14 w-auto object-contain sm:h-16"
            priority
          />
          <span className="border-2 border-[#0A0A0A] bg-[#0A0A0A] px-2.5 py-0.5 font-mono text-sm font-bold text-white">
            18+
          </span>
        </div>

        <div className="mb-4 flex items-center gap-3">
          <ShieldAlert className="h-7 w-7 shrink-0 text-[#E60067]" strokeWidth={2.5} />
          <h2
            id="age-gate-title"
            className="font-display text-2xl uppercase leading-none tracking-tight sm:text-3xl"
          >
            SOLO MAYORES DE 18 AÑOS
          </h2>
        </div>

        {status === "denied" ? (
          <div className="space-y-4">
            <p className="font-mono text-sm leading-relaxed text-[#0A0A0A]">
              Acceso restringido. Los productos con nicotina están prohibidos para menores de edad.
            </p>
            <button
              type="button"
              onClick={() => setLocalOverride("open")}
              className="brutal-btn w-full bg-white px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              VOLVER A VERIFICAR
            </button>
          </div>
        ) : (
          <>
            <p className="mb-6 text-sm leading-relaxed text-[#4A4843]">
              Este sitio vende vaporizadores y cartuchos que contienen nicotina. Al entrar confirmas
              que tienes al menos 18 años de edad.
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleConfirm}
                className="brutal-btn bg-[#E60067] px-4 py-3 font-mono text-sm font-bold uppercase text-white cursor-pointer"
              >
                SÍ, TENGO 18+
              </button>
              <button
                type="button"
                onClick={() => setLocalOverride("denied")}
                className="brutal-btn bg-white px-4 py-3 font-mono text-sm font-bold uppercase text-[#0A0A0A] cursor-pointer"
              >
                SALIR
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
