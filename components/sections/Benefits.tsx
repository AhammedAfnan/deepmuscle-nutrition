
"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  Dumbbell,
  Zap,
  RefreshCw,
  Target,
  ArrowUpRight,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const athleteImage: string | null = null;

const benefits = [
  {
    number: "01",
    icon: Dumbbell,
    title: "Strength & Power",
    description:
      "Creatine nutrition to support strength and repeated high-intensity exercise.",
  },
  {
    number: "02",
    icon: Zap,
    title: "Performance",
    description:
      "Purpose-driven supplementation to complement your training routine.",
  },
  {
    number: "03",
    icon: RefreshCw,
    title: "Muscle Recovery",
    description:
      "Protein nutrition to support muscle growth and post-workout recovery.",
  },
  {
    number: "04",
    icon: Target,
    title: "Daily Nutrition",
    description:
      "Support your daily nutritional needs with consistent habits.",
  },
];

export default function Benefits() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".benefits-heading-line", {
            yPercent: 110,
            duration: 1,
            stagger: 0.12,
            ease: "power4.out",
            scrollTrigger: {
              trigger: ".benefits-heading",
              start: "top 85%",
              once: true,
            },
          });

          gsap.from(".benefits-visual", {
            clipPath: "inset(0% 100% 0% 0%)",
            duration: 1.2,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: ".benefits-visual",
              start: "top 85%",
              once: true,
            },
          });

          gsap.utils
            .toArray<HTMLElement>(".benefit-card")
            .forEach((card) => {
              gsap.from(card, {
                opacity: 0,
                y: 25,
                duration: 0.7,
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
      id="performance"
      className="section-padding relative overflow-hidden bg-deep-black text-white"
    >
      {/* Background lighting */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_10%_50%,#202020_0%,transparent_55%)]" />

      <div className="section-container relative">

        {/* Section header */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end">

          <div className="benefits-heading">

            <div className="mb-6 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />

              <p className="eyebrow text-white/50">
                Built for Performance / 03
              </p>
            </div>

            <h2 className="font-heading text-[clamp(60px,9vw,130px)] font-black italic uppercase leading-[0.85] tracking-[-0.025em]">

              <span className="block overflow-hidden">
                <span className="benefits-heading-line block pb-2">
                  Built for
                </span>
              </span>

              <span className="block overflow-hidden">
                <span className="benefits-heading-line block pb-2 text-[#777777]">
                  The Work.
                </span>
              </span>

            </h2>
          </div>

          <p className="max-w-[320px] text-sm leading-[1.9] text-white/55 md:text-base">
            Progress is earned through discipline,
            consistency and purpose. Our nutrition
            is designed to support the work you
            put in every day.
          </p>
        </div>

        {/* Main layout */}
        <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">

          {/* Athlete visual */}
          <div className="benefits-visual relative isolate min-h-[450px] overflow-hidden bg-[#171717] md:min-h-[550px]">

            {athleteImage ? (
              <Image
                src={athleteImage}
                alt="Athlete training with focus and determination"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover grayscale"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_50%_35%,#444444_0%,#181818_45%,#080808_100%)]">

                <span
                  aria-hidden="true"
                  className="select-none font-heading text-[clamp(100px,18vw,250px)] font-black italic text-white/[0.04]"
                >
                  WORK.
                </span>

                <Dumbbell
                  size={150}
                  strokeWidth={0.5}
                  className="absolute -rotate-45 text-white/15"
                />
              </div>
            )}

            {/* Image overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

            {/* Image top label */}
            <div className="absolute left-6 top-6 flex items-center gap-3">

              <span className="h-1.5 w-1.5 rounded-full bg-white" />

              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">
                The Discipline Series
              </span>
            </div>

            <span className="absolute right-6 top-6 text-[10px] tracking-widest text-white/50">
              DM / 003
            </span>

            {/* Image bottom typography */}
            <div className="absolute bottom-8 left-7 right-7 md:bottom-10 md:left-10">

              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/50">
                The Deepmuscle Mindset
              </p>

              <h3 className="font-heading text-[clamp(45px,6vw,85px)] font-black italic uppercase leading-[0.85]">
                Earned.
                <br />
                Never Given.
              </h3>

              <div className="mt-6 h-px w-16 bg-white/40" />
            </div>
          </div>

          {/* Benefits grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.number}
                  className="benefit-card group relative flex min-h-[240px] flex-col justify-between overflow-hidden border border-white/10 bg-[#111111] p-7 transition-colors duration-500 hover:border-white/30 hover:bg-[#191919] md:p-8"
                >

                  {/* Card top */}
                  <div className="flex items-start justify-between">

                    <div className="flex h-14 w-14 items-center justify-center border border-white/15 text-white/70 transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">

                      <Icon
                        size={27}
                        strokeWidth={1.4}
                      />

                    </div>

                    <span className="font-heading text-lg font-semibold text-white/25">
                      / {benefit.number}
                    </span>
                  </div>

                  {/* Card content */}
                  <div className="relative z-10 mt-10">

                    <h3 className="font-heading text-3xl font-bold uppercase leading-none md:text-4xl">
                      {benefit.title}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-white/50">
                      {benefit.description}
                    </p>
                  </div>

                  {/* Decorative number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-10 -right-2 select-none font-heading text-[150px] font-black italic leading-none text-white/[0.025] transition-colors duration-500 group-hover:text-white/[0.05]"
                  >
                    {benefit.number}
                  </span>
                </article>
              );
            })}
          </div>
        </div>

        {/* Section footer */}
        <div className="mt-10 flex flex-col justify-between gap-6 border-t border-white/10 pt-7 sm:flex-row sm:items-center">

          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/40">
            No Noise. Just Purpose.
          </p>

          <a
            href="#science"
            className="group inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-white/80 transition-colors hover:text-white"
          >
            Explore Our Science

            <ArrowUpRight
              size={17}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
