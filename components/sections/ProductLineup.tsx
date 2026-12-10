
"use client";

import { useState } from "react";
import Image from "next/image";

import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import { products } from "@/lib/products";
import ProductModal from "@/components/ui/ProductModal";

const gallery = [
  {
    id: "creatine",
    title: "Creatine",
    subtitle: "Monohydrate",
    category: "Performance",
    image: "/lineup-creatine.webp",
    background: "#151515",
    position: "57% center",
  },
  {
    id: "whey-80",
    title: "Whey 80",
    subtitle: "Whey Protein Concentrate",
    category: "Muscle Nutrition",
    image: "/lineup-whey-80.webp",
    background: "#211b14",
    position: "50% center",
  },
  {
    id: "iso-ultra",
    title: "ISO Ultra",
    subtitle: "Whey Protein Isolate",
    category: "Protein Nutrition",
    image: "/lineup-iso-ultra.webp",
    background: "#1a1e22",
    position: "53% center",
  },
];

export default function ProductLineup() {
  const [active, setActive] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  const reducedMotion = useReducedMotion();

  const current = gallery[active];

  const product = products.find(
    (item) => item.id === current.id
  );

  const duration = reducedMotion ? 0 : 0.65;

  const navigate = (step: number) => {
    setActive(
      (previous) =>
        (previous + step + gallery.length) %
        gallery.length
    );
  };

  return (
    <section
      id="supplements"
      className="relative overflow-hidden bg-[#080808] text-white"
    >
      <div className="section-container py-16 lg:py-24">

        {/* Section metadata */}

        <div className="flex items-center justify-between border-t border-white/15 pt-6">

          <span className="font-mono text-[10px] uppercase tracking-widest text-white/50">
            02 / The Lineup
          </span>

          <span className="font-mono text-[10px] uppercase tracking-widest text-white/50">
            03 Formulas
          </span>

        </div>

        {/* Editorial heading */}

        <div className="mb-12 mt-12 flex flex-col justify-between gap-7 lg:mb-16 lg:flex-row lg:items-end">

          <h2 className="text-[clamp(48px,7vw,120px)] font-semibold leading-[0.95] tracking-[-0.075em]">
            Find your
            <br />

            <span className="text-white/40">
              formula.
            </span>

          </h2>

          <p className="max-w-[280px] text-sm leading-[1.8] text-white/55">
            Different goals. Different formulas.
            One commitment to the work.
          </p>

        </div>

        {/* Product navigation */}

        <div className="grid grid-cols-3 border-t border-white/15">

          {gallery.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              className={`group relative flex items-center justify-between gap-3 px-2 py-6 text-left transition-colors sm:px-5 lg:py-8 ${
                active === index
                  ? "text-white"
                  : "text-white/40 hover:text-white"
              }`}
            >

              <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-5">

                <span className="font-mono text-[10px]">
                  0{index + 1}
                </span>

                <span className="text-sm font-medium uppercase tracking-tight sm:text-base lg:text-xl">
                  {item.title}
                </span>

              </div>

              <ArrowUpRight
                size={20}
                strokeWidth={1.5}
                className={`hidden transition-opacity sm:block ${
                  active === index
                    ? "opacity-100"
                    : "opacity-0 group-hover:opacity-100"
                }`}
              />

              {active === index && (
                <motion.div
                  layoutId="active-product-line"
                  transition={{ duration: reducedMotion ? 0 : 0.4 }}
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-white"
                />
              )}

            </button>
          ))}

        </div>

        {/* Cinematic product gallery */}

        <motion.div
          animate={{
            backgroundColor: current.background,
          }}
          transition={{ duration }}
          className="grid overflow-hidden lg:grid-cols-[1.9fr_1fr]"
        >

          {/* Product photography */}

          <div className="relative isolate aspect-[4/3] overflow-hidden bg-[#151515] sm:aspect-video lg:aspect-auto lg:min-h-[580px]">

            <AnimatePresence initial={false}>

              <motion.div
                key={current.id}
                initial={{
                  opacity: 0,
                  scale: reducedMotion ? 1 : 1.045,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                }}
                transition={{
                  duration,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-0"
              >

                <Image
                  src={current.image}
                  alt={`Deepmuscle ${current.title} ${current.subtitle} product concept`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className="object-cover"
                  style={{
                    objectPosition: current.position,
                  }}
                />

              </motion.div>

            </AnimatePresence>

            {/* Photography metadata */}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-between bg-gradient-to-t from-black/60 to-transparent p-5 pt-16 lg:p-8 lg:pt-20">

              <span className="font-mono text-[9px] uppercase tracking-widest text-white/70">
                Deepmuscle / Performance Series
              </span>

              <span className="font-mono text-[10px] text-white/70">
                0{active + 1}
              </span>

            </div>

          </div>

          {/* Product information panel */}

          <div className="relative flex min-h-[420px] flex-col justify-between p-7 sm:p-10 lg:p-[clamp(32px,4vw,75px)]">

            <div className="flex items-center justify-between border-b border-white/15 pb-5">

              <span className="font-mono text-[10px] uppercase tracking-widest text-white/45">
                Formula / 0{active + 1}
              </span>

              <span className="font-mono text-[9px] uppercase tracking-widest text-white/45">
                {current.category}
              </span>

            </div>

            <AnimatePresence mode="wait" initial={false}>

              <motion.div
                key={current.id}
                initial={{
                  opacity: 0,
                  y: reducedMotion ? 0 : 18,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: reducedMotion ? 0 : -10,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.3,
                }}
                className="py-12 lg:py-16"
              >

                <h3 className="font-heading text-[clamp(58px,6vw,110px)] font-bold uppercase leading-[0.85] tracking-[-0.02em]">
                  {current.title}
                </h3>

                <p className="mt-4 text-[11px] uppercase tracking-[0.18em] text-white/65">
                  {current.subtitle}
                </p>

                <p className="mt-8 max-w-[300px] text-sm leading-[1.9] text-white/55">
                  {product?.description}
                </p>

                {/* Product specifications */}

                {!!product?.specifications.length && (
                  <div className="mt-9 grid grid-cols-2 gap-x-5 gap-y-6 border-t border-white/15 pt-7">

                    {product.specifications.map((spec) => (
                      <div key={spec.label}>

                        <p className="text-xl font-medium tracking-tight">
                          {spec.value}
                        </p>

                        <p className="mt-2 font-mono text-[9px] uppercase tracking-wider text-white/40">
                          {spec.label}
                        </p>

                      </div>
                    ))}

                  </div>
                )}

                <button
                  type="button"
                  disabled={!product}
                  onClick={() => setModalOpen(true)}
                  className="group mt-10 inline-flex items-center gap-8 border-b border-white/40 pb-3 text-[11px] font-semibold uppercase tracking-wider transition-colors hover:border-white disabled:opacity-40"
                >
                  Explore Product

                  <ArrowUpRight
                    size={19}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />

                </button>

              </motion.div>

            </AnimatePresence>

            {/* Navigation controls */}

            <div className="flex items-center justify-between border-t border-white/15 pt-6">

              <span
                aria-live="polite"
                className="font-mono text-xs text-white/50"
              >
                0{active + 1} / 03
              </span>

              <div className="flex gap-2">

                <button
                  type="button"
                  aria-label="Previous product"
                  onClick={() => navigate(-1)}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 transition-colors duration-300 hover:bg-white hover:text-black"
                >
                  <ArrowLeft size={20} strokeWidth={1.5} />
                </button>

                <button
                  type="button"
                  aria-label="Next product"
                  onClick={() => navigate(1)}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 transition-colors duration-300 hover:bg-white hover:text-black"
                >
                  <ArrowRight size={20} strokeWidth={1.5} />
                </button>

              </div>

            </div>

          </div>

        </motion.div>

        {/* Gallery footer */}

        <div className="flex items-center justify-between border-b border-white/15 py-6">

          <span className="font-mono text-[9px] uppercase tracking-widest text-white/40">
            The Performance Collection
          </span>

          <span className="hidden font-mono text-[9px] uppercase tracking-widest text-white/40 sm:block">
            Strength Refined by Silence.
          </span>

        </div>

      </div>

      {modalOpen && product && (
        <ProductModal
          product={{
            ...product,
            image: current.image,
          }}
          onClose={() => setModalOpen(false)}
        />
      )}

    </section>
  );
}
