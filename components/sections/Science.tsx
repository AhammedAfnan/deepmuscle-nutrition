
"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Plus, ArrowUpRight } from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import ScrollReveal from "@/components/ui/ScrollReveal";

const faqs = [
  {
    question: "What is creatine monohydrate?",
    answer:
      "Creatine monohydrate is a widely studied form of creatine that supports physical performance during repeated bouts of high-intensity exercise.",
  },
  {
    question: "How should I use creatine?",
    answer:
      "Deepmuscle Creatine contains 3g per serving. Always follow the serving instructions on your product label.",
  },
  {
    question: "When should I take creatine?",
    answer:
      "Consistent daily intake is generally more important than taking creatine at a specific time. Follow the directions on your product label.",
  },
  {
    question: "What is the difference between Whey 80 and ISO Ultra?",
    answer:
      "Whey 80 is a whey protein concentrate, while ISO Ultra is a whey protein isolate. Isolate generally undergoes additional processing to increase protein concentration.",
  },
  {
    question: "Can I combine creatine and whey protein?",
    answer:
      "Creatine and whey protein serve different nutritional purposes and can generally be used together as part of a balanced diet and training routine.",
  },
  {
    question: "Where can I purchase Deepmuscle products?",
    answer:
      "Contact our team for information about product availability and purchasing options.",
  },
];

function IngredientGraphic({
  variant,
}: {
  variant: "concentrate" | "isolate";
}) {
  return (
    <svg
      viewBox="0 0 240 180"
      aria-hidden="true"
      className="h-full w-full"
    >
      {variant === "concentrate"
        ? Array.from({ length: 12 }).map((_, index) => (
            <circle
              key={index}
              cx="120"
              cy="90"
              r={15 + index * 6}
              fill="none"
              stroke="currentColor"
              strokeWidth="0.7"
              strokeDasharray={`${index + 2} 3`}
              className="text-black/35"
            />
          ))
        : Array.from({ length: 12 }).map((_, index) => (
            <ellipse
              key={index}
              cx="120"
              cy="90"
              rx="82"
              ry="28"
              transform={`rotate(${index * 15} 120 90)`}
              fill="none"
              stroke="currentColor"
              strokeWidth="0.7"
              className="text-black/35"
            />
          ))}
    </svg>
  );
}

export default function Science() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const reducedMotion = useReducedMotion();

  const faqRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="science"
      className="relative bg-[#e8e8e3] text-[#151515]"
    >
      <div className="section-container section-padding">

        {/* Section metadata */}

        <div className="flex items-center justify-between border-t border-black/20 pt-6">

          <span className="section-index">
            04 / Behind the Formula
          </span>

          <span className="section-index hidden sm:block">
            Ingredient Notes
          </span>

        </div>

        {/* Editorial introduction */}

        <ScrollReveal className="mb-16 mt-16 grid gap-10 lg:mb-24 lg:mt-20 lg:grid-cols-[1.5fr_0.5fr] lg:items-end">

          <h2 className="font-heading text-[clamp(75px,13vw,220px)] font-black uppercase leading-[0.78] tracking-[-0.025em]">

            Nothing

            <span className="mt-3 block text-[#777772]">
              to hide.
            </span>

          </h2>

          <div className="max-w-[320px] lg:pb-3">

            <p className="text-lg font-medium leading-relaxed tracking-tight">
              Understand what goes into your training.
            </p>

            <p className="body-copy mt-5">
              Different ingredients serve different
              purposes. Get to know the essentials
              behind your nutrition.
            </p>

          </div>

        </ScrollReveal>

        {/* Ingredient information grid */}

        <div className="grid gap-3 lg:grid-cols-[1.35fr_1fr_1fr]">

          {/* Creatine feature */}

          <ScrollReveal className="h-full">

            <article className="group flex h-full min-h-[460px] flex-col justify-between overflow-hidden bg-[#151515] p-7 text-white lg:min-h-[560px] lg:p-9">

              <div className="flex items-center justify-between">

                <span className="font-mono text-[10px] uppercase tracking-widest text-white/60">
                  01 / Performance
                </span>

                <ArrowUpRight
                  size={22}
                  strokeWidth={1.5}
                  className="text-white/50"
                />

              </div>

              {/* Ingredient photography */}

              <div className="relative my-8 aspect-[4/3] overflow-hidden">

                <Image
                  src="/images/formula-macro.webp"
                  alt="Close-up of creatine powder"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                />

              </div>

              <div>

                <h3 className="font-heading text-[clamp(48px,5vw,90px)] font-bold uppercase leading-none">
                  Creatine.
                </h3>

                <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-white/50">
                  Creatine Monohydrate
                </p>

                <p className="mt-6 text-[15px] leading-relaxed text-white/70">
                  Supports physical performance during
                  repeated bouts of high-intensity
                  exercise.
                </p>

              </div>

            </article>

          </ScrollReveal>

          {/* Whey concentrate */}

          <ScrollReveal className="h-full">

            <article className="group flex h-full min-h-[400px] flex-col justify-between border border-black/20 p-7 transition-colors duration-500 hover:bg-[#deded8] lg:min-h-[560px] lg:p-9">

              <div className="flex items-center justify-between">

                <span className="section-index">
                  02 / Nutrition
                </span>

                <ArrowUpRight
                  size={22}
                  strokeWidth={1.5}
                  className="text-black/40"
                />

              </div>

              <div className="mx-auto my-8 w-full max-w-[240px] transition-transform duration-700 group-hover:rotate-12">

                <IngredientGraphic variant="concentrate" />

              </div>

              <div>

                <h3 className="font-heading text-[clamp(48px,5vw,90px)] font-bold uppercase leading-none">
                  Whey 80.
                </h3>

                <p className="section-index mt-3">
                  Protein Concentrate
                </p>

                <p className="mt-6 text-[15px] leading-relaxed text-black/65">
                  Dietary protein to support muscle
                  growth and maintenance.
                </p>

              </div>

            </article>

          </ScrollReveal>

          {/* Whey isolate */}

          <ScrollReveal className="h-full">

            <article className="group flex h-full min-h-[400px] flex-col justify-between border border-black/20 p-7 transition-colors duration-500 hover:bg-[#deded8] lg:min-h-[560px] lg:p-9">

              <div className="flex items-center justify-between">

                <span className="section-index">
                  03 / Nutrition
                </span>

                <ArrowUpRight
                  size={22}
                  strokeWidth={1.5}
                  className="text-black/40"
                />

              </div>

              <div className="mx-auto my-8 w-full max-w-[240px] transition-transform duration-700 group-hover:-rotate-12">

                <IngredientGraphic variant="isolate" />

              </div>

              <div>

                <h3 className="font-heading text-[clamp(48px,5vw,90px)] font-bold uppercase leading-none">
                  ISO Ultra.
                </h3>

                <p className="section-index mt-3">
                  Protein Isolate
                </p>

                <p className="mt-6 text-[15px] leading-relaxed text-black/65">
                  A more concentrated form of whey
                  protein to complement your daily
                  nutrition.
                </p>

              </div>

            </article>

          </ScrollReveal>

        </div>

        {/* Collection link */}

        <div className="mt-7 flex justify-end">

          <a
            href="#supplements"
            className="group inline-flex items-center gap-5 border-b border-black/30 pb-3 text-xs font-semibold uppercase tracking-wider hover:border-black"
          >
            Explore the collection

            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />

          </a>

        </div>

        {/* FAQ */}

        <div
          ref={faqRef}
          id="faq"
          className="mt-24 grid gap-12 border-t border-black/20 pt-12 lg:mt-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:pt-20"
        >

          {/* Sticky heading */}

          <div className="lg:sticky lg:top-36 lg:self-start">

            <ScrollReveal>

              <span className="section-index">
                Questions / Answers
              </span>

              <h2 className="mt-8 text-[clamp(50px,6vw,100px)] font-semibold leading-[0.9] tracking-[-0.075em]">

                The

                <span className="block text-[#777772]">
                  essentials.
                </span>

              </h2>

              <p className="body-copy mt-7 max-w-[300px]">
                A few things worth knowing before
                your next training session.
              </p>

              <a
                href="#contact"
                className="group mt-10 inline-flex items-center gap-5 text-xs font-semibold uppercase tracking-wider"
              >

                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-black/25 transition-colors group-hover:bg-black group-hover:text-white">

                  <ArrowUpRight
                    size={20}
                    strokeWidth={1.5}
                  />

                </span>

                Ask us anything

              </a>

            </ScrollReveal>

          </div>

          {/* Accordion */}

          <div className="border-t border-black/20">

            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={faq.question}
                  className="border-b border-black/20"
                >

                  <h3>

                    <button
                      type="button"
                      id={`science-faq-button-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`science-faq-panel-${index}`}
                      onClick={() =>
                        setOpenFaq(isOpen ? null : index)
                      }
                      className="group flex w-full items-center gap-5 py-7 text-left lg:py-9"
                    >

                      <span className="font-mono text-[11px] text-black/45">
                        0{index + 1}
                      </span>

                      <span className="flex-1 text-base font-medium tracking-tight md:text-xl">
                        {faq.question}
                      </span>

                      <motion.span
                        animate={{
                          rotate: isOpen ? 45 : 0,
                        }}
                        transition={{
                          duration: reducedMotion ? 0 : 0.3,
                        }}
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isOpen
                            ? "border-black bg-black text-white"
                            : "border-black/20 group-hover:border-black"
                        }`}
                      >

                        <Plus size={19} strokeWidth={1.5} />

                      </motion.span>

                    </button>

                  </h3>

                  <div
                    id={`science-faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`science-faq-button-${index}`}
                  >

                    <AnimatePresence initial={false}>

                      {isOpen && (
                        <motion.div
                          initial={{
                            height: 0,
                            opacity: 0,
                          }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                          }}
                          transition={{
                            duration: reducedMotion ? 0 : 0.35,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >

                          <p className="pb-8 pl-9 pr-8 text-[15px] leading-[1.9] text-black/65">
                            {faq.answer}
                          </p>

                        </motion.div>
                      )}

                    </AnimatePresence>

                  </div>

                </div>
              );
            })}

          </div>

        </div>

        {/* Nutrition disclaimer */}

        <div className="mt-16 border-t border-black/15 pt-6 lg:mt-24">

          <p className="max-w-[700px] text-xs leading-relaxed text-black/60">
            Supplements are intended to complement
            a balanced diet and healthy lifestyle.
            Always follow product label instructions.
            Consult a qualified healthcare professional
            if you have questions about suitability.
          </p>

        </div>

      </div>
    </section>
  );
}
