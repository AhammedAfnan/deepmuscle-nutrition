
"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const lifestyleImage: string | null = null;

export default function Lifestyle() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          // Cinematic background parallax
          gsap.fromTo(
            ".lifestyle-background",
            {
              yPercent: -6,
            },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: container.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );

          // Heading reveal
          gsap.from(".lifestyle-heading-line", {
            yPercent: 110,
            duration: 1.2,
            stagger: 0.15,
            ease: "power4.out",
            scrollTrigger: {
              trigger: ".lifestyle-heading",
              start: "top 85%",
              once: true,
            },
          });

          // Supporting content
          gsap.from(".lifestyle-content-item", {
            opacity: 0,
            y: 25,
            duration: 0.9,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".lifestyle-heading",
              start: "top 80%",
              once: true,
            },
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
      id="about"
      className="relative isolate flex min-h-[800px] flex-col justify-between overflow-hidden bg-deep-black text-white lg:min-h-[95svh]"
    >
      {/* Cinematic background */}
      <div className="lifestyle-background absolute -inset-y-[12%] inset-x-0 -z-30">

        {lifestyleImage ? (
          <Image
            src={lifestyleImage}
            alt="Athlete training alone in a gym"
            fill
            sizes="100vw"
            className="object-cover object-center grayscale"
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,#454545_0%,#181818_35%,#080808_75%)]">

            <span
              aria-hidden="true"
              className="absolute right-0 top-1/2 -translate-y-1/2 select-none font-heading text-[clamp(180px,35vw,550px)] font-black italic leading-none text-white/[0.035]"
            >
              WORK.
            </span>

          </div>
        )}

      </div>

      {/* Cinematic overlays */}
      <div className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-r from-black/95 via-black/55 to-black/10" />

      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-black via-transparent to-black/50" />

      {/* Top editorial label */}
      <div className="section-container pt-12 lg:pt-16">

        <div className="flex items-center justify-between border-b border-white/15 pb-6">

          <div className="flex items-center gap-3">

            <span className="h-1.5 w-1.5 rounded-full bg-white" />

            <p className="eyebrow text-white/60">
              The Deepmuscle Mindset / 06
            </p>

          </div>

          <span className="text-[10px] font-semibold tracking-widest text-white/40">
            DM — 006
          </span>

        </div>
      </div>

      {/* Main brand statement */}
      <div className="section-container py-24 lg:py-32">

        <div className="max-w-[1000px]">

          <p className="lifestyle-content-item mb-8 text-[10px] font-semibold uppercase tracking-[0.35em] text-white/50">
            Beyond Supplementation
          </p>

          <h2 className="lifestyle-heading font-heading text-[clamp(52px,10vw,160px)] font-black italic uppercase leading-[0.83] tracking-[-0.025em]">

            <span className="block overflow-hidden">
              <span className="lifestyle-heading-line block pb-3">
                No Shortcuts.
              </span>
            </span>

            <span className="block overflow-hidden">
              <span className="lifestyle-heading-line block pb-3">
                Just The
              </span>
            </span>

            <span className="block overflow-hidden">
              <span className="lifestyle-heading-line block pb-3 text-[#888888]">
                Work.
              </span>
            </span>

          </h2>

          {/* Brand story */}
          <div className="mt-10 max-w-[490px]">

            <p className="lifestyle-content-item text-lg font-semibold leading-relaxed text-white/90 md:text-xl">
              For those who show up, even when
              nobody is watching.
            </p>

            <p className="lifestyle-content-item mt-5 text-sm leading-[1.9] text-white/60 md:text-base">
              Deepmuscle is built around a simple
              belief: real progress comes from
              discipline, patience and consistency.
              We exist to support the work behind
              every personal milestone.
            </p>

          </div>

          {/* CTA */}
          <div className="lifestyle-content-item mt-10">

            <a
              href="#supplements"
              className="group inline-flex items-center gap-8 border border-white/30 px-7 py-4 text-xs font-bold uppercase tracking-widest text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
            >
              Explore Our Supplements

              <ArrowUpRight
                size={19}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />

            </a>

          </div>
        </div>
      </div>

      {/* Bottom brand signature */}
      <div className="section-container pb-10">

        <div className="flex flex-col justify-between gap-5 border-t border-white/15 pt-7 sm:flex-row sm:items-end">

          <div>

            <p className="font-heading text-3xl font-black italic uppercase leading-none md:text-4xl">
              Deepmuscle
            </p>

            <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.4em] text-white/50">
              Nutrition
            </p>

          </div>

          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/50">
            Strength Refined by Silence.
          </p>

        </div>
      </div>
    </section>
  );
}
