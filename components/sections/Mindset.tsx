
"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Mindset() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: container.current,
              start: "top 75%",
              once: true,
            },
          });

          timeline
            .from(".mindset-visual", {
              clipPath: "inset(8% 8% 8% 8%)",
              duration: 1.6,
              ease: "power4.inOut",
            })
            .from(
              ".mindset-line",
              {
                yPercent: 110,
                duration: 1.2,
                stagger: 0.15,
                ease: "power4.out",
              },
              "-=0.8"
            )
            .from(
              ".mindset-copy",
              {
                opacity: 0,
                y: 25,
                duration: 0.9,
                stagger: 0.12,
                ease: "power3.out",
              },
              "-=0.6"
            );
        }
      );

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            ".mindset-image",
            {
              scale: 1.08,
              yPercent: -4,
            },
            {
              scale: 1,
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: container.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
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
      id="about"
      className="relative bg-[#080808] text-white"
    >
      {/* Section metadata */}

      <div className="section-container pb-7 pt-12 lg:pt-16">

        <div className="flex items-center justify-between border-t border-white/15 pt-6">

          <span className="section-index">
            03 / The Mindset
          </span>

          <span className="section-index hidden sm:block">
            The Unseen Hours.
          </span>

        </div>

      </div>

      {/* Cinematic campaign */}

      <div className="mindset-visual relative isolate flex min-h-[760px] flex-col justify-end overflow-hidden lg:min-h-[90svh]">

        {/* Background image */}

        <div className="absolute inset-0 -z-30 overflow-hidden">

          <div className="mindset-image absolute -inset-y-[6%] inset-x-0">

            <Image
              src="/images/mindset-athlete.webp"
              alt="Athlete resting after an intense training session"
              fill
              sizes="100vw"
              className="object-cover object-[65%_center] grayscale"
            />

          </div>

        </div>

        {/* Directional overlays */}

        <div className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-t from-black/95 via-black/15 to-transparent" />

        <div className="pointer-events-none absolute inset-0 -z-10 hidden bg-gradient-to-r from-black/65 via-black/10 to-transparent lg:block" />

        {/* Campaign content */}

        <div className="section-container relative pb-12 pt-64 lg:pb-16 lg:pt-48">

          <p className="mindset-copy mb-8 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white/75">

            <span className="h-px w-10 bg-white/70" />

            The Deepmuscle Mentality

          </p>

          {/* Manifesto headline */}

          <h2 className="font-heading text-[clamp(52px,10vw,175px)] font-black uppercase leading-[0.85] tracking-[-0.025em]">

            <span className="block overflow-hidden pb-3">

              <span className="mindset-line block">
                No shortcuts.
              </span>

            </span>

            <span className="block overflow-hidden pb-3">

              <span className="mindset-line block text-white/65">
                Just the work.
              </span>

            </span>

          </h2>

          {/* Brand statement */}

          <div className="mindset-copy mt-10 flex flex-col justify-between gap-10 border-t border-white/25 pt-8 md:flex-row md:items-end">

            <div className="max-w-[420px]">

              <p className="text-base leading-[1.8] text-white/85 md:text-lg">
                For the early mornings.
                The extra reps.
                The days nobody sees.
              </p>

              <p className="mt-5 text-sm leading-[1.8] text-white/65">
                Progress is built through discipline,
                consistency and the commitment
                to show up.
              </p>

            </div>

            <a
              href="#science"
              className="group flex w-fit shrink-0 items-center gap-5"
            >

              <span className="text-[11px] font-medium uppercase tracking-wider">
                Behind the formula
              </span>

              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 transition-all duration-300 group-hover:bg-white group-hover:text-black">

                <ArrowUpRight
                  size={24}
                  strokeWidth={1.5}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />

              </span>

            </a>

          </div>

        </div>

      </div>

      {/* Campaign signature */}

      <div className="section-container flex items-center justify-between py-7">

        <span className="section-index">
          Strength Refined by Silence.
        </span>

        <span className="section-index hidden sm:block">
          Deepmuscle / Brand Philosophy
        </span>

      </div>

    </section>
  );
}
