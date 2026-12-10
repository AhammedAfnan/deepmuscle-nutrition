
"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { Product } from "@/lib/products";
import ProductVisual from "@/components/ui/ProductVisual";

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

export default function ProductModal({
  product,
  onClose,
}: ProductModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="product-modal-title"
      data-lenis-prevent
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-32px)] max-w-[950px] overflow-y-auto border-0 bg-ivory p-0 text-deep-black backdrop:bg-black/75 backdrop:backdrop-blur-md"
    >
      <div className="relative grid md:grid-cols-2">

        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-neutral-700"
        >
          <X size={20} />
        </button>

        {/* Product image */}
        <div
          style={{ backgroundColor: product.background }}
          className="relative flex min-h-[320px] items-center justify-center overflow-hidden md:min-h-[520px]"
        >
          <div className="absolute h-[70%] w-[70%] rounded-full bg-white/50 blur-[80px]" />

          <div className="relative flex h-[300px] w-[90%] items-center justify-center md:h-[420px]">
            <div className="relative min-h-[350px] w-full overflow-hidden bg-[#151515] lg:min-h-[500px]">
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              ) : (
                <ProductVisual product={product} />
              )}
            </div>
          </div>
        </div>

        {/* Product content */}
        <div className="flex flex-col justify-center p-7 md:p-12">

          <p className="eyebrow text-black/50">
            {product.number} / {product.category}
          </p>

          <h2
            id="product-modal-title"
            className="mt-5 font-heading text-5xl font-black italic uppercase leading-[0.9] md:text-6xl"
          >
            {product.name}
          </h2>

          <p className="mt-6 text-sm leading-relaxed text-black/65">
            {product.details}
          </p>

          {product.specifications.length > 0 && (
            <div className="mt-8 grid grid-cols-2 gap-4">
              {product.specifications.map((item) => (
                <div
                  key={item.label}
                  className="border-t border-black/15 pt-4"
                >
                  <p className="font-heading text-3xl font-bold">
                    {item.value}
                  </p>

                  <p className="mt-1 text-[10px] uppercase tracking-wider text-black/50">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 border-t border-black/15 pt-5">
            <p className="font-heading text-lg font-bold italic uppercase">
              Strength refined by silence.
            </p>
          </div>
        </div>
      </div>
    </dialog>
  );
}
