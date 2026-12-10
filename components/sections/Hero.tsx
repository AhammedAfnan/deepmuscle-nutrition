
"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Zap,
  Dumbbell,
  RefreshCw,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Hero() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const tl = gsap.timeline({
            defaults: {
              ease: "power3.out",
            },
          });

          tl.from(".cinematic-image", {
            scale: 1.08,
            opacity: 0,
            duration: 1.8,
          })
            .from(
              ".hero-label",
              {
                opacity: 0,
                x: -20,
                duration: 0.7,
              },
              "-=1.2"
            )
            .from(
              ".cinematic-title",
              {
                yPercent: 110,
                duration: 1.2,
                ease: "power4.out",
              },
              "-=0.6"
            )
            .from(
              ".hero-reveal",
              {
                opacity: 0,
                y: 20,
                stagger: 0.15,
                duration: 0.8,
              },
              "-=0.7"
            );
        }
      );

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.to(".cinematic-image", {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: container.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: container }
  );

  const benefits = [
    { icon: Zap, label: "Strength" },
    { icon: Dumbbell, label: "Power" },
    { icon: RefreshCw, label: "Recovery" },
  ];

  return (
    <section
      ref={container}
      id="home"
      className="relative isolate min-h-[100svh] overflow-hidden bg-[#050505] text-white"
    >
      {/* Cinematic campaign image */}
      <div className="absolute inset-0 -z-30 overflow-hidden">
        <div className="cinematic-image relative h-full w-full">
          <Image
            src="/hero-cinematic.png"
            alt="Deepmuscle Creatine Monohydrate on a rugged rock surface"
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover object-[65%_center] lg:object-center"
          />
        </div>
      </div>

      {/* Desktop readability overlay */}
      <div className="pointer-events-none absolute inset-0 -z-20 hidden bg-[linear-gradient(90deg,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.65)_25%,rgba(0,0,0,0.12)_48%,transparent_70%)] lg:block" />

      {/* Mobile overlay */}
      <div className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-t from-black via-black/20 to-black/30 lg:hidden" />

      {/* Navbar readability */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-36 bg-gradient-to-b from-black/60 to-transparent" />

      {/* Main content */}
      <div className="section-container relative flex min-h-[100svh] flex-col justify-end pb-12 pt-[380px] lg:justify-center lg:py-32">

        <div className="w-full lg:max-w-[48%]">

          {/* Brand label */}
          <div className="hero-label mb-6 flex items-center gap-5 lg:mb-8">
            <span className="h-px w-12 bg-white/60" />

            <span className="text-[11px] font-semibold uppercase tracking-[0.35em] md:text-sm">
              Deepmuscle
            </span>
          </div>

          {/* Main heading */}
          <div className="overflow-hidden pb-2 pr-3">
            <h1 className="cinematic-title hero-metal-text font-heading text-[clamp(64px,17vw,110px)] font-black italic uppercase leading-[0.85] tracking-[-0.025em] lg:text-[clamp(95px,10.5vw,200px)]">
              Creatine
            </h1>
          </div>

          {/* Tagline */}
          <p className="hero-reveal mt-4 text-[11px] font-medium uppercase tracking-[0.28em] text-white/90 md:text-base lg:mt-6 lg:text-[clamp(12px,1.3vw,22px)]">
            Built for Performance
          </p>

          {/* Product CTA */}
          <div className="hero-reveal mt-9 lg:mt-12">
            <a
              href="#supplements"
              className="group inline-flex min-h-14 items-center justify-between gap-10 border border-white/65 px-7 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 hover:bg-white hover:text-black md:px-9"
            >
              Explore Product

              <ArrowRight
                size={20}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Performance indicators */}
          <div className="hero-reveal mt-12 flex items-center lg:mt-20">

            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.label}
                  className={`flex min-w-[90px] flex-col items-center gap-3 px-4 first:pl-0 md:min-w-[110px] ${
                    index !== 0
                      ? "border-l border-white/25"
                      : ""
                  }`}
                >
                  <Icon
                    size={25}
                    strokeWidth={1.3}
                  />

                  <span className="text-[9px] font-semibold uppercase tracking-wider md:text-[10px]">
                    {benefit.label}
                  </span>
                </div>
              );
            })}

          </div>
        </div>
      </div>

      {/* Minimal scroll indicator */}
      <a
        href="#supplements"
        className="hero-reveal absolute bottom-12 right-[var(--page-gutter)] hidden flex-col items-center gap-4 lg:flex"
      >
        <span className="h-16 w-px bg-white/60" />

        <span className="text-[9px] uppercase tracking-[0.25em] text-white/70">
          Scroll
        </span>
      </a>
    </section>
  );
}
