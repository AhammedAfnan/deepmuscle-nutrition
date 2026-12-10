
"use client";

import { useRef } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import ProductVisual from "@/components/ui/ProductVisual";
import { products } from "@/lib/products";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ProductShowcase() {
  const container = useRef<HTMLElement>(null);

  const product = products.find(
    (item) => item.id === "creatine"
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".showcase-visual", {
            clipPath: "inset(100% 0% 0% 0%)",
            duration: 1.3,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: ".showcase-visual",
              start: "top 85%",
              once: true,
            },
          });

          gsap.from(".showcase-content-item", {
            opacity: 0,
            y: 30,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".showcase-content",
              start: "top 85%",
              once: true,
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: container }
  );

  if (!product) return null;

  return (
    <section
      ref={container}
      id="featured-product"
      className="overflow-hidden bg-ivory text-deep-black"
    >
      <div className="section-container border-t border-black/15 py-20 lg:py-28">

        {/* Section label */}
        <div className="mb-8 flex items-center justify-between">
          <p className="eyebrow text-black/50">
            Featured Formula / 02
          </p>

          <span className="text-[10px] font-semibold tracking-widest text-black/40">
            DM — 001
          </span>
        </div>

        <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-16">

          {/* LEFT — Product visual */}
          <div className="showcase-visual relative isolate flex min-h-[440px] items-center justify-center overflow-hidden bg-[#D9D5CF] md:min-h-[600px]">

            {/* Background gradient */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_35%,#f8f6f2_0%,#d9d5cf_45%,#b8b2aa_100%)]" />

            {/* Decorative typography */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute select-none font-heading text-[clamp(100px,15vw,220px)] font-black italic text-black/[0.04]"
            >
              PURE
            </span>

            {/* Top labels */}
            <div className="absolute left-6 top-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-black/50">
                The Signature Formula
              </p>

              <p className="mt-1 text-[10px] text-black/40">
                Creatine Monohydrate
              </p>
            </div>

            <Plus
              size={20}
              strokeWidth={1}
              className="absolute right-6 top-6 text-black/40"
            />

            {/* Product */}
            <div className="relative z-10 flex h-[300px] w-[85%] items-center justify-center md:h-[420px]">
              <div className="flex h-full w-full items-center justify-center motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-105">
                <ProductVisual product={product} />
              </div>
            </div>

            {/* Product shadow */}
            <div className="absolute bottom-[18%] h-8 w-[45%] rounded-full bg-black/20 blur-xl" />

            {/* Decorative bottom label */}
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between border-t border-black/15 pt-4">
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-black/45">
                Deepmuscle Nutrition
              </span>

              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-black/45">
                300g
              </span>
            </div>
          </div>

          {/* RIGHT — Product content */}
          <div className="showcase-content flex flex-col justify-center py-4 lg:py-8">

            <div className="showcase-content-item mb-6 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-black" />

              <p className="eyebrow text-black/50">
                The Signature Formula
              </p>
            </div>

            {/* Main typography */}
            <h2 className="showcase-content-item font-heading text-[clamp(55px,6.5vw,105px)] font-black italic uppercase leading-[0.85] tracking-[-0.025em]">
              Pure.
              <br />
              Powerful.
              <br />
              <span className="text-[#817775]">
                Purposeful.
              </span>
            </h2>

            {/* Product description */}
            <div className="showcase-content-item mt-8">
              <h3 className="font-heading text-3xl font-bold uppercase md:text-4xl">
                Creatine Monohydrate
              </h3>

              <p className="mt-4 max-w-md text-sm leading-[1.9] text-black/60 md:text-base">
                {product.details}
              </p>
            </div>

            {/* Product specifications */}
            <div className="showcase-content-item mt-9 grid grid-cols-3 border-y border-black/15 py-6">

              {[
                { value: "3g", label: "Per Serving" },
                { value: "100", label: "Servings" },
                { value: "300g", label: "Net Weight" },
              ].map((spec, index) => (
                <div
                  key={spec.label}
                  className={`${
                    index !== 0
                      ? "border-l border-black/15 pl-4 md:pl-6"
                      : ""
                  }`}
                >
                  <p className="font-heading text-4xl font-black leading-none md:text-6xl">
                    {spec.value}
                  </p>

                  <p className="mt-2 text-[9px] font-semibold uppercase tracking-wider text-black/50 md:text-[10px]">
                    {spec.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Product tags */}
            <div className="showcase-content-item mt-6 flex flex-wrap gap-2">
              {[
                "Unflavoured",
                "Creatine Monohydrate",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-black/20 px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-black/60"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* CTA */}
            <div className="showcase-content-item mt-9">
              <a
                href="#science"
                className="group inline-flex items-center gap-6 bg-deep-black px-6 py-4 text-xs font-bold uppercase tracking-wider text-white transition-colors duration-300 hover:bg-[#817775]"
              >
                Discover the Formula

                <ArrowUpRight
                  size={18}
                  strokeWidth={1.5}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Editorial footer */}
        <div className="mt-10 flex items-center justify-between border-t border-black/15 pt-5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-black/40">
            Formulated for Purpose
          </p>

          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-black/40">
            Strength Refined by Silence
          </p>
        </div>
      </div>
    </section>
  );
}
