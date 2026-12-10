import {
  Mail,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

import { FaInstagram as Instagram } from "react-icons/fa";

import { brand } from "@/lib/brand";

export default function Contact() {
  const contactLinks = [
    {
      number: "01",
      icon: Mail,
      title: "General Enquiries",
      description: "Product and business enquiries",
      href: brand.contact.email
        ? `mailto:${brand.contact.email}`
        : null,
    },
    {
      number: "02",
      icon: MessageCircle,
      title: "WhatsApp",
      description: "Connect directly with our team",
      href: brand.contact.whatsapp
        ? `https://wa.me/${brand.contact.whatsapp}`
        : null,
    },
    {
      number: "03",
      icon: Instagram,
      title: "Follow Our Journey",
      description: "Connect with Deepmuscle",
      href: brand.socials.instagram || null,
    },
  ];

  return (
    <section
      id="contact"
      className="section-padding relative isolate overflow-hidden bg-deep-black text-white"
    >
      {/* Background lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_90%_50%,#242424_0%,transparent_60%)]" />

      {/* Background typography */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 right-0 -z-10 select-none font-heading text-[clamp(180px,35vw,500px)] font-black italic leading-none text-white/[0.025]"
      >
        DM.
      </span>

      <div className="section-container">

        <div className="mb-12 flex items-center justify-between border-b border-white/15 pb-6">

          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-white" />

            <p className="eyebrow text-white/50">
              Get In Touch / 08
            </p>
          </div>

          <ArrowUpRight
            size={20}
            strokeWidth={1.2}
            className="text-white/40"
          />
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-20">

          {/* Left content */}
          <div>
            <h2 className="font-heading text-[clamp(48px,6.5vw,105px)] font-black italic uppercase leading-[0.85] tracking-[-0.025em]">
              Let's Talk
              <br />
              <span className="text-[#888888]">
                Performance.
              </span>
            </h2>

            <p className="mt-8 max-w-md text-sm leading-[1.9] text-white/55 md:text-base">
              Whether you are exploring our supplements,
              interested in distribution, or looking to
              collaborate, we would love to hear from you.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">

              {[
                "Product Enquiries",
                "Distribution",
                "Partnerships",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/15 px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-white/50"
                >
                  {item}
                </span>
              ))}

            </div>
          </div>

          {/* Right contact links */}
          <div className="border-t border-white/15">

            {contactLinks.map((item) => {
              const Icon = item.icon;

              const content = (
                <>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/15 transition-colors duration-300 group-hover:bg-white group-hover:text-black">

                    <Icon size={22} />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-heading text-2xl font-bold uppercase md:text-3xl">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs leading-relaxed text-white/45">
                      {item.description}
                    </p>

                    {!item.href && (
                      <p className="mt-2 text-[10px] uppercase tracking-wider text-white/35">
                        Coming Soon
                      </p>
                    )}
                  </div>

                  <ArrowUpRight
                    size={22}
                    strokeWidth={1.4}
                    className="text-white/40 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </>
              );

              return item.href ? (
                <a
                  key={item.number}
                  href={item.href}
                  target={
                    item.href.startsWith("https")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    item.href.startsWith("https")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group flex items-center gap-5 border-b border-white/15 py-7 transition-colors hover:bg-white/[0.025]"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={item.number}
                  className="flex items-center gap-5 border-b border-white/15 py-7"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
