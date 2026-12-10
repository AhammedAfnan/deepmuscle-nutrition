
"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { products, type Product } from "@/lib/products";
import ProductCard from "@/components/ui/ProductCard";
import ProductModal from "@/components/ui/ProductModal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ProductCollection() {
  const container = useRef<HTMLElement>(null);

  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".collection-heading", {
            y: 35,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".collection-heading",
              start: "top 88%",
              once: true,
            },
          });

          gsap.utils
            .toArray<HTMLElement>(".product-card")
            .forEach((card) => {
              gsap.from(card, {
                y: 40,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 90%",
                  once: true,
                },
              });
            });
        }
      );

      return () => mm.revert();
    },
    { scope: container }
  );

  return (
    <section
      ref={container}
      id="supplements"
      className="section-padding relative overflow-hidden bg-ivory text-deep-black"
    >
      <div className="section-container">

        {/* Section header */}
        <div className="collection-heading mb-12 flex flex-col justify-between gap-7 lg:mb-16 lg:flex-row lg:items-end">

          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-black" />

              <p className="eyebrow text-black/60">
                The Collection / 01
              </p>
            </div>

            <h2 className="font-heading text-[clamp(60px,8vw,120px)] font-black italic uppercase leading-[0.83] tracking-[-0.025em]">
              Fuel Your
              <br />
              <span className="text-[#817775]">
                Potential.
              </span>
            </h2>
          </div>

          <div className="max-w-[300px] lg:pb-2">
            <p className="text-sm leading-relaxed text-black/65 md:text-base">
              Three formulas. One purpose.
              Performance-driven nutrition for every
              stage of your fitness journey.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-10 bg-black/30" />

              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/50">
                03 / Supplements
              </span>
            </div>
          </div>
        </div>

        {/* Product cards */}
        <div className="grid grid-cols-1 gap-x-5 gap-y-12 md:grid-cols-2 lg:grid-cols-3">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onExplore={setSelectedProduct}
            />
          ))}

        </div>

        {/* Collection footer */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">

          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-black/40">
            Deepmuscle Nutrition
          </p>

          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-black/40">
            Built for the work. Not the noise.
          </p>
        </div>
      </div>

      {/* Product details */}
      {selectedProduct && (
        <ProductModal
          key={selectedProduct.id}
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
}
