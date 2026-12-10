
"use client";

import { useState } from "react";
import { Plus, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const faqs = [
  {
    question: "What is Creatine Monohydrate?",
    answer:
      "Creatine monohydrate is a widely studied supplement that supports physical performance during repeated bouts of high-intensity exercise.",
  },
  {
    question: "What supplements does Deepmuscle offer?",
    answer:
      "Our current collection includes Creatine Monohydrate, Whey 80 and ISO Ultra, designed to complement different training and nutritional needs.",
  },
  {
    question: "How should I use Deepmuscle supplements?",
    answer:
      "Always follow the recommended serving size and usage instructions provided on the product packaging.",
  },
  {
    question: "Are supplements a replacement for food?",
    answer:
      "No. Supplements are intended to complement a balanced diet and healthy lifestyle, not replace regular meals.",
  },
  {
    question: "Where can I purchase Deepmuscle products?",
    answer:
      "Contact our team for information about product availability and purchase enquiries.",
  },
  {
    question: "How can I become a distribution partner?",
    answer:
      "Get in touch with our team to discuss distribution, retail and business partnership opportunities.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] =
    useState<number | null>(null);

  const reducedMotion = useReducedMotion();

  return (
    <section
      id="faq"
      className="section-padding bg-ivory text-deep-black"
    >
      <div className="section-container">

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

          {/* Left content */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-black" />

              <p className="eyebrow text-black/50">
                Common Questions / 07
              </p>
            </div>

            <h2 className="font-heading text-[clamp(60px,7vw,110px)] font-black italic uppercase leading-[0.85] tracking-[-0.025em]">
              Know Your
              <br />
              <span className="text-[#817775]">
                Fuel.
              </span>
            </h2>

            <p className="mt-7 max-w-xs text-sm leading-relaxed text-black/60">
              Straightforward answers to common
              questions about our supplements
              and brand.
            </p>

            <a
              href="#contact"
              className="group mt-8 inline-flex items-center gap-4 border-b border-black pb-2 text-xs font-bold uppercase tracking-widest"
            >
              Still Have Questions?

              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* FAQ accordion */}
          <div className="border-t border-black/15">

            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <article
                  key={faq.question}
                  className="border-b border-black/15"
                >
                  <h3>
                    <button
                      type="button"
                      id={`faq-button-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      onClick={() =>
                        setActiveIndex(
                          isOpen ? null : index
                        )
                      }
                      className="group flex w-full items-center gap-4 py-7 text-left md:gap-6"
                    >
                      <span className="text-[10px] font-semibold tracking-widest text-black/40">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="flex-1 font-heading text-2xl font-bold uppercase leading-tight md:text-3xl">
                        {faq.question}
                      </span>

                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                          isOpen
                            ? "border-black bg-black text-white"
                            : "border-black/20 group-hover:border-black"
                        }`}
                      >
                        <Plus
                          size={19}
                          strokeWidth={1.5}
                          className={`transition-transform duration-300 ${
                            isOpen ? "rotate-45" : ""
                          }`}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`faq-answer-${index}`}
                    aria-labelledby={`faq-button-${index}`}
                    role="region"
                  >
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: reducedMotion ? 0 : 0.3,
                            ease: "easeInOut",
                          }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-xl pb-7 pl-8 pr-8 text-sm leading-[1.9] text-black/60 md:pl-10">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
