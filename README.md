# Cloudspot (@_cloudspot)

Página web de **Cloudspot**, tienda de vapes y cartuchos en Cusco (18+).

## Qué tiene

- Verificación de mayoría de edad (`18+`) al entrar.
- Catálogo con filtros por categoría (kits, combos y cartuchos 10K) y selector de sabores.
- Carrito de compras que arma el pedido y abre WhatsApp directo para coordinar la entrega (Real Plaza Cusco o punto a coordinar) y el pago (contraentrega, Yape o Plin).

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Despliegue pensado para Vercel y base de datos con Supabase (por ahora los productos corren desde `src/data/products.ts`).

## Correr en local

```bash
npm install
npm run dev
```

Luego abrir `http://localhost:3000`.
