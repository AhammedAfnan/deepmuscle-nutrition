
"use client";

import { useRef } from "react";
import {
  Scale,
  GlassWater,
  CalendarCheck,
  ArrowUpRight,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const steps = [
  {
    number: "01",
    icon: Scale,
    title: "Measure.",
    subtitle: "The Right Amount",
    description:
      "Measure the recommended serving according to the product label.",
  },
  {
    number: "02",
    icon: GlassWater,
    title: "Mix.",
    subtitle: "Keep It Simple",
    description:
      "Mix your creatine as directed on the product label.",
  },
  {
    number: "03",
    icon: CalendarCheck,
    title: "Stay Consistent.",
    subtitle: "Build Your Routine",
    description:
      "Follow the recommended usage and make nutrition part of a consistent training routine.",
  },
];

export default function HowToUse() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".routine-heading", {
            opacity: 0,
            y: 30,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".routine-heading",
              start: "top 85%",
              once: true,
            },
          });

          gsap.utils
            .toArray<HTMLElement>(".routine-card")
            .forEach((card) => {
              gsap.from(card, {
                opacity: 0,
                y: 30,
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
      id="how-to-use"
      className="section-padding relative isolate overflow-hidden bg-deep-black text-white"
    >
      {/* Background lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_100%,#222222_0%,transparent_65%)]" />

      <div className="section-container">

        {/* Section header */}
        <div className="routine-heading mb-12 flex flex-col justify-between gap-8 lg:mb-16 lg:flex-row lg:items-end">

          <div>

            <div className="mb-6 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />

              <p className="eyebrow text-white/50">
                Your Daily Routine / 05
              </p>
            </div>

            <h2 className="font-heading text-[clamp(60px,8vw,115px)] font-black italic uppercase leading-[0.85] tracking-[-0.025em]">
              Make It
              <br />
              <span className="text-[#777777]">
                A Habit.
              </span>
            </h2>

          </div>

          <div className="max-w-[320px]">

            <p className="text-sm leading-[1.9] text-white/55 md:text-base">
              Small actions. Consistent effort.
              Every single day. Keep your nutrition
              routine simple and purposeful.
            </p>

            <div className="mt-5 flex items-center gap-3">

              <span className="h-px w-8 bg-white/30" />

              <span className="text-[10px] font-semibold uppercase tracking-widest text-white/50">
                Creatine Monohydrate
              </span>

            </div>
          </div>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="routine-card group relative isolate flex min-h-[340px] flex-col overflow-hidden border border-white/10 bg-[#111111] p-7 transition-colors duration-500 hover:border-white/30 hover:bg-[#181818] lg:p-9"
              >

                {/* Decorative background number */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-14 -right-3 -z-10 select-none font-heading text-[240px] font-black italic leading-none text-white/[0.025] transition-colors duration-500 group-hover:text-white/[0.05]"
                >
                  {step.number}
                </span>

                {/* Card top */}
                <div className="flex items-center justify-between">

                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/40">
                    Step / {step.number}
                  </p>

                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.2}
                    className="text-white/25 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                  />

                </div>

                {/* Icon */}
                <div className="my-10 flex h-20 w-20 items-center justify-center border border-white/15 text-white/80 transition-colors duration-500 group-hover:border-white group-hover:bg-white group-hover:text-black">

                  <Icon
                    size={36}
                    strokeWidth={1.2}
                  />

                </div>

                {/* Content */}
                <div className="mt-auto">

                  <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/40">
                    {step.subtitle}
                  </p>

                  <h3 className="font-heading text-[clamp(32px,3vw,48px)] font-extrabold italic uppercase leading-none">
                    {step.title}
                  </h3>

                  <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
                    {step.description}
                  </p>

                </div>
              </article>
            );
          })}

        </div>

        {/* Product serving information */}
        <div className="mt-6 flex flex-col justify-between gap-6 border border-white/10 bg-white/[0.025] p-6 md:flex-row md:items-center md:p-8">

          <div className="flex items-center gap-6">

            <p className="font-heading text-6xl font-black italic leading-none md:text-7xl">
              3g
            </p>

            <div className="border-l border-white/15 pl-6">

              <p className="font-heading text-xl font-bold uppercase">
                Per Serving
              </p>

              <p className="mt-1 text-xs text-white/45">
                Creatine Monohydrate
              </p>

            </div>
          </div>

          <p className="max-w-[350px] text-xs leading-relaxed text-white/50">
            Always follow the usage instructions on
            the product packaging. Supplements are
            not a substitute for a balanced diet.
          </p>

        </div>

        {/* Section footer */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">

          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
            Deepmuscle Nutrition
          </p>

          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
            Consistency Over Shortcuts.
          </p>

        </div>
      </div>
    </section>
  );
}
