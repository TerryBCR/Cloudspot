"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Star, Plus, X } from "lucide-react";
import { toast } from "sonner";
import { PRODUCTS, type ReviewItem } from "@/data/products";
import { getSupabaseClient } from "@/lib/supabase";

const REVIEWS_STORAGE_KEY = "cloudspot_reviews_v1";
const REVIEWS_EVENT = "cloudspot-reviews-change";
const EMPTY_REVIEWS: ReviewItem[] = [];

let cachedReviewsRaw: string | null = null;
let cachedReviewsParsed: ReviewItem[] = EMPTY_REVIEWS;

function subscribeReviews(callback: () => void) {
  window.addEventListener(REVIEWS_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(REVIEWS_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getReviewsSnapshot(): ReviewItem[] {
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (raw === cachedReviewsRaw) return cachedReviewsParsed;
    cachedReviewsRaw = raw;
    if (!raw) {
      cachedReviewsParsed = EMPTY_REVIEWS;
      return cachedReviewsParsed;
    }
    cachedReviewsParsed = JSON.parse(raw) as ReviewItem[];
    return cachedReviewsParsed;
  } catch {
    return EMPTY_REVIEWS;
  }
}

function getReviewsServerSnapshot(): ReviewItem[] {
  return EMPTY_REVIEWS;
}

export function Reviews() {
  const localReviews = useSyncExternalStore(
    subscribeReviews,
    getReviewsSnapshot,
    getReviewsServerSnapshot
  );
  const [remoteReviews, setRemoteReviews] = useState<ReviewItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [author, setAuthor] = useState("");
  const [productName, setProductName] = useState(PRODUCTS[0]?.name ?? "KIT LIFE POD ECO II");
  const [deliveryPlace, setDeliveryPlace] = useState("Real Plaza Cusco");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    let mounted = true;
    supabase
      .from("reviews")
      .select("id, author, product_name, delivery_place, rating, comment")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (!mounted || !data) return;
        setRemoteReviews(
          data.map((r) => ({
            id: String(r.id),
            author: r.author,
            productName: r.product_name,
            deliveryPlace: r.delivery_place,
            rating: r.rating,
            comment: r.comment,
            dateLabel: "VERIFICADO",
          }))
        );
      });
    return () => {
      mounted = false;
    };
  }, []);

  const reviews = remoteReviews.length > 0 ? remoteReviews : localReviews;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) {
      toast.error("Completa tu nombre y comentario.");
      return;
    }

    const newReview: ReviewItem = {
      id: `rev-${Date.now()}`,
      author: author.trim(),
      productName,
      deliveryPlace,
      rating,
      comment: comment.trim(),
      dateLabel: "RECIENTE",
    };

    try {
      const existing = JSON.parse(localStorage.getItem(REVIEWS_STORAGE_KEY) || "[]") as ReviewItem[];
      const updated = [newReview, ...existing];
      const serialized = JSON.stringify(updated);
      cachedReviewsRaw = serialized;
      cachedReviewsParsed = updated;
      localStorage.setItem(REVIEWS_STORAGE_KEY, serialized);
      window.dispatchEvent(new Event(REVIEWS_EVENT));
    } catch {
      // ignore storage errors
    }

    const supabase = getSupabaseClient();
    if (supabase) {
      void supabase.from("reviews").insert({
        author: newReview.author,
        product_name: newReview.productName,
        delivery_place: newReview.deliveryPlace,
        rating: newReview.rating,
        comment: newReview.comment,
      });
      setRemoteReviews((prev) => [newReview, ...prev]);
    }

    setAuthor("");
    setComment("");
    setRating(5);
    setShowForm(false);
    toast.success("Reseña publicada. ¡Gracias por tu compra!");
  };

  return (
    <section id="resenas" className="border-b-2 border-[#0A0A0A] bg-[#F5F3EE] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-5 border-b-2 border-[#0A0A0A] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-4xl uppercase leading-none tracking-tight sm:text-5xl">
              RESEÑAS
            </h2>
            <p className="mt-2 font-mono text-xs uppercase tracking-wider text-[#4A4843]">
              OPINIONES DE CLIENTES VERIFICADOS
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="brutal-btn inline-flex items-center gap-2 self-start bg-[#0A0A0A] px-5 py-3 font-mono text-xs font-bold uppercase text-white cursor-pointer md:self-auto"
          >
            {showForm ? (
              <>
                <X className="h-4 w-4" strokeWidth={2.5} />
                <span>CERRAR FORMULARIO</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 text-[#E60067]" strokeWidth={2.5} />
                <span>DEJAR RESEÑA</span>
              </>
            )}
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mb-10 border-2 border-[#0A0A0A] bg-white p-6 brutal-shadow"
          >
            <div className="mb-4 font-mono text-xs font-bold uppercase tracking-wider text-[#E60067]">
              CUÉNTANOS CÓMO FUE TU ENTREGA
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <label htmlFor="review-author" className="mb-1 block font-mono text-xs font-bold uppercase">
                  TU NOMBRE O @IG
                </label>
                <input
                  id="review-author"
                  type="text"
                  placeholder="Ej. @carlos_c"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  maxLength={40}
                  required
                  className="w-full border-2 border-[#0A0A0A] bg-[#F5F3EE] px-3 py-2.5 text-sm focus:border-[#E60067]"
                />
              </div>

              <div>
                <label htmlFor="review-product" className="mb-1 block font-mono text-xs font-bold uppercase">
                  PRODUCTO
                </label>
                <select
                  id="review-product"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full border-2 border-[#0A0A0A] bg-[#F5F3EE] px-3 py-2.5 font-mono text-xs font-bold uppercase focus:border-[#E60067]"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="review-place" className="mb-1 block font-mono text-xs font-bold uppercase">
                  ENTREGA
                </label>
                <select
                  id="review-place"
                  value={deliveryPlace}
                  onChange={(e) => setDeliveryPlace(e.target.value)}
                  className="w-full border-2 border-[#0A0A0A] bg-[#F5F3EE] px-3 py-2.5 font-mono text-xs font-bold uppercase focus:border-[#E60067]"
                >
                  <option value="Real Plaza Cusco">Real Plaza Cusco</option>
                  <option value="Por coordinación">Por coordinación</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <span className="mb-1.5 block font-mono text-xs font-bold uppercase">
                CALIFICACIÓN
              </span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    aria-label={`Calificar con ${value} estrellas`}
                    className="p-1 cursor-pointer"
                  >
                    <Star
                      className={`h-6 w-6 ${
                        value <= rating
                          ? "fill-[#E60067] text-[#E60067]"
                          : "text-[#0A0A0A]/30"
                      }`}
                      strokeWidth={2}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="review-comment" className="mb-1 block font-mono text-xs font-bold uppercase">
                TU COMENTARIO
              </label>
              <textarea
                id="review-comment"
                rows={3}
                placeholder="¿Qué tal el sabor, equipo y entrega?"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                maxLength={280}
                required
                className="w-full border-2 border-[#0A0A0A] bg-[#F5F3EE] px-3 py-2.5 text-sm focus:border-[#E60067]"
              />
            </div>

            <button
              type="submit"
              className="brutal-btn mt-4 bg-[#E60067] px-6 py-3 font-mono text-xs font-bold uppercase text-white cursor-pointer"
            >
              PUBLICAR RESEÑA
            </button>
          </form>
        )}

        {reviews.length === 0 ? (
          <div className="border-2 border-dashed border-[#0A0A0A] bg-white p-8 text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#4A4843]">
              AÚN NO HAY RESEÑAS PUBLICADAS
            </p>
            <p className="mt-2 text-sm text-[#4A4843]">
              ¿Ya compraste en Cloudspot? Sé el primero en contar tu experiencia.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {reviews.map((rev) => (
              <article key={rev.id} className="brutal-card flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b-2 border-[#0A0A0A] bg-[#0A0A0A] px-4 py-2.5 text-white">
                    <div className="flex items-center gap-1" aria-label={`${rev.rating} de 5 estrellas`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${
                            i < rev.rating ? "fill-[#E60067] text-[#E60067]" : "text-white/30"
                          }`}
                          strokeWidth={2}
                        />
                      ))}
                    </div>
                    <span className="font-mono text-[11px] font-bold uppercase text-[#F5F3EE]">
                      {rev.deliveryPlace}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="mb-2 inline-block border border-[#0A0A0A] bg-[#F5F3EE] px-2 py-0.5 font-mono text-[10px] font-bold uppercase">
                      {rev.productName}
                    </div>
                    <p className="text-sm leading-relaxed text-[#0A0A0A]">
                      &ldquo;{rev.comment}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t-2 border-[#0A0A0A] bg-[#F5F3EE] px-5 py-3 font-mono text-xs">
                  <span className="font-bold truncate max-w-[180px]">{rev.author}</span>
                  <span className="text-[#4A4843] uppercase">{rev.dateLabel}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
