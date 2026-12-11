"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Minus, Plus, Trash2, X, CheckCircle2, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import type { Product, ProductVariant } from "@/data/products";
import { getSupabaseClient } from "@/lib/supabase";

export interface CartItem {
  key: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

type DeliveryPoint = "Real Plaza Cusco" | "Por coordinación";
type PaymentMethod = "Contraentrega" | "Yape (coordinar por WhatsApp)" | "Plin (coordinar por WhatsApp)";

const WHATSAPP_NUMBER = "51965317418";

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState("");
  const [deliveryPoint, setDeliveryPoint] = useState<DeliveryPoint>("Real Plaza Cusco");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("Contraentrega");
  const [orderInfo, setOrderInfo] = useState<{ code: string; waUrl: string } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOrderInfo(null);
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.pricePen * item.quantity, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      toast.error("Ingresa tu nombre para armar el pedido.");
      return;
    }

    const code = `CS-${Math.floor(1000 + Math.random() * 9000)}`;
    const lines = items.map(
      (i) =>
        `• ${i.quantity}x ${i.product.name} (${i.variant.flavorName}) - S/ ${
          i.product.pricePen * i.quantity
        }`
    );

    const message = [
      `Hola Cloudspot! Quiero confirmar mi pedido *${code}*:`,
      "",
      ...lines,
      "",
      `*Total:* S/ ${subtotal}`,
      `*Nombre:* ${customerName.trim()}`,
      `*Entrega:* ${deliveryPoint}`,
      `*Método de pago:* ${paymentMethod}`,
    ].join("\n");

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    const newOrder = {
      orderCode: code,
      customerName: customerName.trim(),
      deliveryPoint,
      paymentMethod,
      items: items.map((i) => ({
        name: i.product.name,
        flavor: i.variant.flavorName,
        qty: i.quantity,
        pricePen: i.product.pricePen,
      })),
      totalPen: subtotal,
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem("cloudspot_local_orders") || "[]");
      localStorage.setItem("cloudspot_local_orders", JSON.stringify([newOrder, ...existing]));
    } catch {
      // ignore storage errors
    }

    const supabase = getSupabaseClient();
    if (supabase) {
      void supabase.from("orders").insert({
        order_code: code,
        customer_name: customerName.trim(),
        delivery_point: deliveryPoint,
        payment_method: paymentMethod,
        items: newOrder.items,
        total_pen: subtotal,
      });
    }

    setOrderInfo({ code, waUrl });
    onClearCart();
    toast.success(`Pedido ${code} listo. Abriendo WhatsApp...`);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Carrito de compras"
      className="fixed inset-0 z-50 flex justify-end bg-[#0A0A0A]/70"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l-2 border-[#0A0A0A] bg-[#F5F3EE]">
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-[#0A0A0A] bg-[#0A0A0A] px-5 py-4 text-white">
          <span className="font-mono text-sm font-bold uppercase tracking-wider">
            TU CARRITO
          </span>
          <button
            type="button"
            onClick={() => {
              setOrderInfo(null);
              onClose();
            }}
            aria-label="Cerrar carrito"
            className="border border-white p-1 hover:bg-[#E60067] hover:border-[#E60067] cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2.5} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5">
          {orderInfo ? (
            <div className="border-2 border-[#0A0A0A] bg-white p-6 brutal-shadow">
              <div className="mb-3 flex items-center gap-2 text-[#E60067]">
                <CheckCircle2 className="h-6 w-6" strokeWidth={2.5} />
                <span className="font-mono text-xs font-bold uppercase">PEDIDO GENERADO</span>
              </div>
              <h3 className="font-display text-2xl uppercase">ORDEN {orderInfo.code}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A4843]">
                Tu pedido está listo para enviarse por WhatsApp y coordinar la entrega en Cusco y
                el pago. Si no se abrió automáticamente, usa el botón de abajo.
              </p>
              <a
                href={orderInfo.waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-btn mt-5 flex w-full items-center justify-center gap-2 bg-[#E60067] px-4 py-3 font-mono text-xs font-bold uppercase text-white"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
                <span>ABRIR WHATSAPP</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setOrderInfo(null);
                  onClose();
                }}
                className="brutal-btn mt-3 w-full bg-[#0A0A0A] px-4 py-3 font-mono text-xs font-bold uppercase text-white cursor-pointer"
              >
                SEGUIR VIENDO
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="border-2 border-dashed border-[#0A0A0A] bg-white p-8 text-center">
              <p className="font-mono text-xs font-bold uppercase text-[#4A4843]">
                TU CARRITO ESTÁ VACÍO
              </p>
              <p className="mt-2 text-sm text-[#4A4843]">
                Elige un Kit Life Pod Eco II o cartucho del catálogo para empezar.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-3 border-2 border-[#0A0A0A] bg-white p-3"
                >
                  <div className="relative h-20 w-16 shrink-0 border border-[#0A0A0A] bg-white">
                    <Image
                      src={item.variant.image}
                      alt={item.product.name}
                      fill
                      sizes="64px"
                      className="object-contain p-1"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display text-sm uppercase leading-tight truncate">
                          {item.product.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label="Eliminar producto"
                          className="p-2 -mr-2 -mt-1 text-[#4A4843] hover:text-[#E60067] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-0.5 font-mono text-xs text-[#4A4843] truncate">
                        {item.variant.flavorName}
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center border-2 border-[#0A0A0A]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label="Reducir cantidad"
                          className="flex h-9 w-9 items-center justify-center hover:bg-[#F5F3EE] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="flex h-9 min-w-[2.25rem] items-center justify-center border-x-2 border-[#0A0A0A] px-2 font-mono text-xs font-bold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label="Aumentar cantidad"
                          className="flex h-9 w-9 items-center justify-center hover:bg-[#F5F3EE] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-display text-base tabular-nums">
                        S/ {item.product.pricePen * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Checkout Form */}
              <form
                id="checkout-form"
                onSubmit={handleCheckout}
                className="mt-6 space-y-3 border-t-2 border-[#0A0A0A] pt-5"
              >
                <div className="font-mono text-xs font-bold uppercase tracking-wider">
                  DATOS DE ENTREGA
                </div>
                <label htmlFor="checkout-name" className="sr-only">
                  Tu nombre
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  placeholder="Tu nombre"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full border-2 border-[#0A0A0A] bg-white px-3 py-2.5 text-sm focus:border-[#E60067]"
                  required
                />
                <select
                  value={deliveryPoint}
                  onChange={(e) => setDeliveryPoint(e.target.value as DeliveryPoint)}
                  aria-label="Punto de entrega"
                  className="w-full border-2 border-[#0A0A0A] bg-white px-3 py-2.5 font-mono text-xs font-bold uppercase focus:border-[#E60067]"
                >
                  <option value="Real Plaza Cusco">ENTREGA: REAL PLAZA CUSCO</option>
                  <option value="Por coordinación">ENTREGA: POR COORDINACIÓN</option>
                </select>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                  aria-label="Método de pago"
                  className="w-full border-2 border-[#0A0A0A] bg-white px-3 py-2.5 font-mono text-xs font-bold uppercase focus:border-[#E60067]"
                >
                  <option value="Contraentrega">PAGO: CONTRAENTREGA</option>
                  <option value="Yape (coordinar por WhatsApp)">PAGO: YAPE (POR WHATSAPP)</option>
                  <option value="Plin (coordinar por WhatsApp)">PAGO: PLIN (POR WHATSAPP)</option>
                </select>
              </form>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !orderInfo && (
          <div className="border-t-2 border-[#0A0A0A] bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase text-[#4A4843]">
                TOTAL A PAGAR
              </span>
              <span className="font-display text-3xl tabular-nums">S/ {subtotal}</span>
            </div>
            <button
              type="submit"
              form="checkout-form"
              className="brutal-btn flex w-full items-center justify-center gap-2 bg-[#E60067] px-4 py-3.5 font-mono text-sm font-bold uppercase text-white cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
              <span>CONFIRMAR POR WHATSAPP</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
