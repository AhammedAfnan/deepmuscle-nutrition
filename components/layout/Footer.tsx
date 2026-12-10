
"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
} from "react-icons/fa";

import { brand } from "@/lib/brand";
import ScrollReveal from "@/components/ui/ScrollReveal";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#supplements" },
  { label: "Science", href: "#science" },
  { label: "Our Story", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  {
    name: "Instagram",
    href: brand.socials.instagram,
    icon: FaInstagram,
  },
  {
    name: "Facebook",
    href: brand.socials.facebook,
    icon: FaFacebookF,
  },
  {
    name: "YouTube",
    href: brand.socials.youtube,
    icon: FaYoutube,
  },
].filter((social) => Boolean(social.href));

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#080808] text-white">

      <div className="section-container border-t border-white/15">

        {/* Main footer content */}

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_0.8fr] lg:gap-16 lg:py-20">

          {/* Brand information */}

          <div>

            <a
              href="#home"
              className="inline-block text-2xl font-black uppercase tracking-[-0.06em]"
            >
              Deepmuscle
              <span className="ml-1 align-top text-[10px]">
                ™
              </span>
            </a>

            <p className="mt-5 max-w-[280px] text-sm leading-[1.8] text-[#999999]">
              Performance nutrition for those
              committed to the work.
            </p>

            <p className="mt-5 font-mono text-[10px] uppercase tracking-widest text-white/50">
              Strength Refined by Silence.
            </p>

          </div>

          {/* Navigation */}

          <div>

            <h3 className="section-index mb-6">
              Explore
            </h3>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4">

              {navigation.map((link) => (

                <a
                  key={link.label}
                  href={link.href}
                  className="w-fit text-sm text-white/65 transition-colors duration-300 hover:text-white"
                >
                  {link.label}
                </a>

              ))}

            </div>

          </div>

          {/* Contact and socials */}

          <div>

            <h3 className="section-index mb-6">
              Connect
            </h3>

            {brand.contact.email && (

              <a
                href={`mailto:${brand.contact.email}`}
                className="block break-all text-sm text-white/70 transition-colors hover:text-white"
              >
                {brand.contact.email}
              </a>

            )}

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
            >

              Product enquiries

              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />

            </a>

            {socials.length > 0 && (

              <div className="mt-6 flex flex-wrap gap-3">

                {socials.map((social) => {
                  const Icon = social.icon;

                  return (

                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
                    >

                      <Icon size={16} />

                    </a>

                  );
                })}

              </div>

            )}

          </div>

        </div>

        {/* Subtle brand wordmark */}

        <ScrollReveal className="pointer-events-none select-none">

          <svg
            viewBox="0 0 1000 155"
            className="block w-full overflow-visible"
            aria-hidden="true"
          >

            <text
              x="0"
              y="135"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              fill="#252525"
              fontSize="165"
              fontWeight="900"
              fontFamily="var(--font-barlow), sans-serif"
            >
              DEEPMUSCLE
            </text>

          </svg>

        </ScrollReveal>

        {/* Bottom footer */}

        <div className="flex flex-col gap-5 border-t border-white/15 py-6 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-[11px] text-[#888888]">
            © {new Date().getFullYear()} Deepmuscle Nutrition.
            All rights reserved.
          </p>

          <a
            href="#home"
            className="group flex w-fit items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-white/65 transition-colors hover:text-white"
          >

            Back to top

            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-white">

              <ArrowUp
                size={15}
                className="transition-transform group-hover:-translate-y-0.5"
              />

            </span>

          </a>

        </div>

      </div>

    </footer>
  );
}
