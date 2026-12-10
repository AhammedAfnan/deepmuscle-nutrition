
"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import ScrollReveal from "@/components/ui/ScrollReveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const specifications = [
  { value: "3", unit: "g", label: "Per serving" },
  { value: "100", unit: "", label: "Servings" },
  { value: "300", unit: "g", label: "Net weight" },
];

export default function Formula() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            ".formula-image",
            {
              scale: 1.15,
              yPercent: -3,
            },
            {
              scale: 1,
              yPercent: 3,
              ease: "none",
              scrollTrigger: {
                trigger: ".formula-story",
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            }
          );

          gsap.fromTo(
            ".formula-progress",
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: ".formula-story",
                start: "top 25%",
                end: "bottom 75%",
                scrub: true,
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: container }
  );

  return (
    <section
      ref={container}
      id="formula"
      className="relative bg-[#080808] text-white"
    >
      <div className="section-container section-padding">

        {/* Section metadata */}

        <div className="flex items-center justify-between border-t border-white/15 pt-6">

          <span className="section-index">
            01 / The Formula
          </span>

          <span className="section-index hidden sm:block">
            Nothing Unnecessary.
          </span>

        </div>

        {/* Scroll-driven editorial layout */}

        <div className="formula-story relative mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-[8vw]">

          {/* Sticky photography */}

          <div className="relative lg:sticky lg:top-28 lg:self-start">

            <div className="relative aspect-[4/3] overflow-hidden bg-[#151515] sm:aspect-square lg:aspect-auto lg:h-[calc(100svh-150px)]">

              <div className="formula-image absolute -inset-y-[5%] inset-x-0">

                <Image
                  src="/images/formula-macro.webp"
                  alt="Macro photograph of creatine powder"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />

              </div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-6">

                <span className="font-mono text-[10px] uppercase tracking-widest text-white/80">
                  Ingredient Study / 001
                </span>

                <span className="font-mono text-[10px] text-white/70">
                  DM — CR
                </span>

              </div>

            </div>

            {/* Scroll progress indicator */}

            <div className="absolute -right-5 top-0 hidden h-full w-px bg-white/15 lg:block">

              <div className="formula-progress h-full w-full origin-top bg-white" />

            </div>

          </div>

          {/* Editorial storytelling */}

          <div className="flex flex-col">

            {/* Chapter one */}

            <div className="flex flex-col justify-center py-8 lg:min-h-[65svh] lg:py-16">

              <ScrollReveal>

                <span className="section-index">
                  01 / The Ingredient
                </span>

                <h2 className="mt-8 text-[clamp(44px,10vw,64px)] lg:text-[clamp(56px,7vw,125px)] font-semibold leading-[0.9] tracking-[-0.075em]">

                  Nothing
                  <br />

                  <span className="text-white/40">
                    extra.
                  </span>

                </h2>

                <p className="body-copy mt-8 max-w-[380px]">
                  A straightforward approach to
                  performance nutrition. Built around
                  creatine monohydrate.
                </p>

              </ScrollReveal>

            </div>

            {/* Chapter two */}

            <div className="flex flex-col justify-center border-t border-white/15 py-12 lg:min-h-[65svh] lg:py-16">

              <ScrollReveal>

                <span className="section-index">
                  02 / The Purpose
                </span>

                <h3 className="mt-8 text-[clamp(44px,10vw,64px)] lg:text-[clamp(56px,7vw,125px)] font-semibold leading-[0.9] tracking-[-0.075em]">

                  Just
                  <br />

                  <span className="hero-metal-text">
                    creatine.
                  </span>

                </h3>

                <p className="body-copy mt-8 max-w-[380px]">
                  Creatine monohydrate supports physical
                  performance during repeated bouts of
                  high-intensity exercise.
                </p>

                <p className="mt-6 text-sm leading-relaxed text-[#888888]">
                  Unflavoured. Designed to complement
                  your daily training routine.
                </p>

              </ScrollReveal>

            </div>

            {/* Chapter three */}

            <div className="flex flex-col justify-center border-t border-white/15 py-12 lg:min-h-[55svh] lg:py-16">

              <ScrollReveal>

                <span className="section-index">
                  03 / The Details
                </span>

                <h3 className="mt-8 text-[clamp(38px,4vw,65px)] font-semibold leading-tight tracking-[-0.06em]">
                  Every gram counts.
                </h3>

                <div className="mt-10 grid grid-cols-3 gap-3 border-y border-white/15 py-8">

                  {specifications.map((item) => (
                    <div key={item.label}>

                      <p className="font-heading text-[clamp(42px,5vw,85px)] font-semibold leading-none">

                        {item.value}

                        <span className="text-[0.45em] text-white/50">
                          {item.unit}
                        </span>

                      </p>

                      <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-[#999999]">
                        {item.label}
                      </p>

                    </div>
                  ))}

                </div>

                <a
                  href="#supplements"
                  className="group mt-10 inline-flex w-fit items-center gap-8 border-b border-white/40 pb-3 text-xs font-medium uppercase tracking-wider transition-colors hover:border-white"
                >
                  Discover the collection

                  <ArrowUpRight
                    size={20}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />

                </a>

              </ScrollReveal>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
