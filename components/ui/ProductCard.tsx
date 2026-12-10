
"use client";

import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/products";
import ProductVisual from "@/components/ui/ProductVisual";

interface ProductCardProps {
  product: Product;
  onExplore: (product: Product) => void;
}

export default function ProductCard({
  product,
  onExplore,
}: ProductCardProps) {
  return (
    <article className="product-card group min-w-0">

      {/* Product image area */}
      <button
        type="button"
        onClick={() => onExplore(product)}
        aria-label={`Explore ${product.name}`}
        style={{ backgroundColor: product.background }}
        className="relative flex aspect-[4/4.8] w-full items-center justify-center overflow-hidden"
      >
        {/* Product number */}
        <span className="absolute left-5 top-5 text-[10px] font-semibold tracking-[0.2em] text-black/50">
          DM / {product.number}
        </span>

        {/* Category */}
        <span className="absolute right-5 top-5 text-[9px] font-bold uppercase tracking-widest text-black/50">
          {product.category}
        </span>

        {/* Background typography */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute select-none font-heading text-[clamp(70px,10vw,150px)] font-black italic leading-none text-black/[0.035]"
        >
          {product.number}
        </span>

        {/* Product spotlight */}
        <div className="absolute h-[70%] w-[70%] rounded-full bg-white/40 blur-[70px]" />

        {/* Ground shadow */}
        <div className="absolute bottom-[12%] h-5 w-[55%] rounded-full bg-black/20 blur-xl" />

        {/* Product visual */}
        <div className="relative z-10 flex h-[80%] w-[90%] items-center justify-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-110">
          <ProductVisual product={product} />
        </div>

        {/* Explore icon */}
        <span className="absolute bottom-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-black/20 bg-white/50 text-black transition-all duration-300 group-hover:border-black group-hover:bg-black group-hover:text-white">
          <ArrowUpRight size={20} strokeWidth={1.5} />
        </span>
      </button>

      {/* Product information */}
      <div className="border-b border-black/15 pb-6 pt-6">

        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/45">
          {product.number} / {product.category}
        </p>

        <h3 className="mt-2 font-heading text-3xl font-extrabold uppercase leading-none md:text-4xl">
          {product.name}
        </h3>

        <p className="mt-3 max-w-xs text-sm leading-relaxed text-black/60">
          {product.description}
        </p>

        <button
          type="button"
          onClick={() => onExplore(product)}
          className="group/link mt-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest"
        >
          Explore Product

          <ArrowUpRight
            size={15}
            className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
          />
        </button>
      </div>
    </article>
  );
}
