
import Image from "next/image";
import type { Product } from "@/lib/products";

interface ProductVisualProps {
  product: Product;
}

export default function ProductVisual({
  product,
}: ProductVisualProps) {
  if (product.image) {
    return (
      <div className="relative h-full w-full">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 90vw, 33vw"
          className="object-contain p-8"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative w-[165px] drop-shadow-2xl sm:w-[185px] xl:w-[220px]"
    >
      {/* Product lid */}
      <div className="relative z-10 h-10 rounded-t-xl rounded-b-md border-b-2 border-neutral-400 bg-gradient-to-r from-neutral-400 via-white to-neutral-300" />

      {/* Product body */}
      <div className="relative -mt-1 overflow-hidden rounded-b-3xl rounded-t-lg bg-gradient-to-r from-neutral-400 via-white to-neutral-300 pb-4 pt-6 text-black">

        {/* Brand */}
        <div className="text-center">
          <p className="font-heading text-2xl font-black leading-none">
            Deepmuscle
          </p>

          <p className="mt-1 text-[6px] font-bold uppercase tracking-[0.4em]">
            Nutrition
          </p>
        </div>

        {/* Product name */}
        <div className="px-3 pb-5 pt-8 text-center">
          <p className="font-heading text-4xl font-black uppercase leading-none">
            {product.subtitle}
          </p>

          <p className="mt-2 text-[8px] font-semibold uppercase tracking-widest text-black/60">
            {product.category}
          </p>
        </div>

        {/* Accent label */}
        <div
          style={{ backgroundColor: product.accent }}
          className="py-3 text-center text-[8px] font-bold uppercase tracking-[0.2em] text-white"
        >
          Sports Nutrition
        </div>

        <div className="px-3 py-5 text-center">
          <p className="font-heading text-sm font-bold uppercase">
            Strength Refined
          </p>

          <p className="text-[8px] uppercase tracking-widest">
            By Silence
          </p>
        </div>

        <div className="mx-4 h-px bg-black/20" />

        <p className="mt-3 text-center text-[7px] uppercase tracking-widest">
          Deepmuscle Nutrition
        </p>
      </div>
    </div>
  );
}
