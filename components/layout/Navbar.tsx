
"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

const links = [
  { name: "Products", href: "#supplements" },
  { name: "Science", href: "#science" },
  { name: "Our Story", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKey);

    return () =>
      window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b text-white transition-all duration-500 ${
        scrolled || open
          ? "border-white/10 bg-[#080808]/90 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="section-container relative flex h-20 items-center justify-between lg:h-24"
      >

        {/* Logo */}
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="text-xl font-black uppercase tracking-[-0.06em] md:text-2xl"
        >
          Deepmuscle
          <span className="ml-1 text-xs">™</span>
        </a>

        {/* Desktop navigation */}
        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 lg:flex">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="group relative whitespace-nowrap text-[13px] font-medium tracking-wide text-white/85 transition-colors duration-300 hover:text-white"
            >
              {link.name}

              <span className="absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
            </a>
          ))}

        </div>

        {/* Right actions */}
        <div className="flex items-center gap-5 lg:gap-7">

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="group hidden items-center gap-2 text-[13px] font-medium tracking-wide text-white/85 transition-colors hover:text-white sm:flex"
          >
            Enquire

            <ArrowUpRight
              size={16}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="expanded-navigation"
            onClick={() => setOpen((previous) => !previous)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition-colors duration-300 hover:border-white/50 hover:bg-white/10"
          >
            {open ? (
              <X size={23} strokeWidth={1.5} />
            ) : (
              <Menu size={23} strokeWidth={1.5} />
            )}
          </button>

        </div>
      </nav>

      {/* Expanded navigation */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="expanded-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="overflow-hidden border-t border-white/10 bg-[#080808]"
          >
            <div className="section-container max-h-[calc(100dvh-96px)] overflow-y-auto py-10">

              {links.map((link, index) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between gap-4 border-b border-white/15 py-5 transition-colors duration-300 hover:text-white/70"
                >
                  <span className="font-mono text-[11px] text-white/55">
                    0{index + 1}
                  </span>

                  <span className="text-3xl font-semibold tracking-tight md:text-5xl">
                    {link.name}
                  </span>

                  <ArrowUpRight
                    size={24}
                    strokeWidth={1.5}
                    className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>
              ))}

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
