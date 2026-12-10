
"use client";

import { ArrowUpRight } from "lucide-react";

import ScrollReveal from "@/components/ui/ScrollReveal";
import { brand } from "@/lib/brand";

export default function Closing() {
  const whatsapp = brand.contact.whatsapp.replace(/\D/g, "");

  const contactHref = whatsapp
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(
        "Hi Deepmuscle, I would like to know more about your products."
      )}`
    : brand.contact.email
      ? `mailto:${brand.contact.email}`
      : brand.contact.phone
        ? `tel:${brand.contact.phone}`
        : null;

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-[#080808] text-white"
    >

      {/* Ambient background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 85% 45%, #202020 0%, transparent 55%)",
        }}
      />

      <div className="section-container section-padding">

        {/* Section metadata */}

        <div className="flex items-center justify-between border-t border-white/15 pt-6">

          <span className="section-index">
            05 / The Next Move
          </span>

          <span className="section-index hidden sm:block">
            Deepmuscle Nutrition
          </span>

        </div>

        {/* Closing composition */}

        <div className="grid items-end gap-14 py-16 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16 lg:py-24">

          {/* Brand statement */}

          <ScrollReveal>

            <p className="mb-8 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.15em] text-white/60">

              <span className="h-px w-8 bg-white/50" />

              The work never stops.

            </p>

            <h2 className="font-heading text-[clamp(64px,9.5vw,155px)] font-black uppercase leading-[0.82] tracking-[-0.025em]">

              <span className="block">
                Strength
              </span>

              <span className="block">
                Refined by
              </span>

              <span className="hero-metal-text block">
                Silence.
              </span>

            </h2>

          </ScrollReveal>

          {/* Contact action */}

          <ScrollReveal className="flex flex-col items-start lg:items-end">

            {contactHref ? (

              <a
                href={contactHref}
                target={whatsapp ? "_blank" : undefined}
                rel={whatsapp ? "noopener noreferrer" : undefined}
                className="group relative flex h-36 w-36 flex-col items-center justify-center gap-4 overflow-hidden rounded-full border border-white/35 transition-all duration-500 hover:border-white hover:bg-white hover:text-black lg:h-44 lg:w-44"
              >

                <ArrowUpRight
                  size={38}
                  strokeWidth={1.2}
                  className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                />

                <span className="font-mono text-[10px] uppercase tracking-widest">
                  Get in touch
                </span>

              </a>

            ) : (

              <div className="flex h-36 w-36 flex-col items-center justify-center gap-4 rounded-full border border-white/20 text-white/50 lg:h-44 lg:w-44">

                <ArrowUpRight
                  size={38}
                  strokeWidth={1.2}
                />

                <span className="font-mono text-[10px] uppercase tracking-widest">
                  Coming soon
                </span>

              </div>

            )}

            <div className="mt-8 max-w-[300px] lg:text-right">

              <h3 className="text-xl font-medium tracking-tight">
                Your next move starts here.
              </h3>

              <p className="body-copy mt-4">
                Product enquiries, availability
                and everything Deepmuscle.
              </p>

            </div>

          </ScrollReveal>

        </div>

        {/* Contact information */}

        {(brand.contact.email || brand.contact.phone) && (

          <div className="grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-2">

            {brand.contact.email && (

              <div>

                <p className="section-index">
                  Email
                </p>

                <a
                  href={`mailto:${brand.contact.email}`}
                  className="mt-3 inline-block break-all text-sm text-white/85 transition-colors hover:text-white"
                >
                  {brand.contact.email}
                </a>

              </div>

            )}

            {brand.contact.phone && (

              <div>

                <p className="section-index">
                  Phone
                </p>

                <a
                  href={`tel:${brand.contact.phone}`}
                  className="mt-3 inline-block text-sm text-white/85 transition-colors hover:text-white"
                >
                  {brand.contact.phone}
                </a>

              </div>

            )}

          </div>

        )}

      </div>

    </section>
  );
}
