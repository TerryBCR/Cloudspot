import { PRODUCTS, type Product, type ProductCategory } from "@/data/products";
import { getSupabaseClient } from "@/lib/supabase";

interface DbVariantRow {
  id: string;
  product_id: string;
  flavor_name: string;
  color_hex: string;
  nicotine_pct: string;
  puffs: string;
  stock: number;
  image: string;
  sort_order: number;
}

interface DbProductRow {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  badge: string | null;
  description: string;
  price_pen: number;
  compare_at_pen: number | null;
  specs: { label: string; value: string }[];
  sort_order: number;
  product_variants: DbVariantRow[];
}

export async function fetchCatalog(): Promise<Product[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return PRODUCTS;

  const { data, error } = await supabase
    .from("products")
    .select(
      "id, slug, name, category, badge, description, price_pen, compare_at_pen, specs, sort_order, product_variants(id, product_id, flavor_name, color_hex, nicotine_pct, puffs, stock, image, sort_order)"
    )
    .eq("active", true)
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) {
    return PRODUCTS;
  }

  return (data as DbProductRow[]).map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category,
    badge: row.badge ?? undefined,
    description: row.description,
    pricePen: row.price_pen,
    compareAtPen: row.compare_at_pen ?? undefined,
    specs: Array.isArray(row.specs) ? row.specs : [],
    variants: [...(row.product_variants ?? [])]
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((v) => ({
        id: v.id,
        flavorName: v.flavor_name,
        colorHex: v.color_hex,
        nicotinePct: v.nicotine_pct,
        puffs: v.puffs,
        stock: v.stock,
        image: v.image,
      })),
  }));
}
