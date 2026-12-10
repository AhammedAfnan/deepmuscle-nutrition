"use client";

import {useState, type FormEvent} from "react";
import {ArrowUpRight, LoaderCircle, CheckCircle2} from "lucide-react";

import ScrollReveal from "@/components/ui/ScrollReveal";
import {enquirySchema, enquiryTypes} from "@/lib/enquiry";
import {brand} from "@/lib/brand";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  type: "",
  message: "",
  website: "",
};

const inputClass =
  "w-full rounded-none border-0 border-b border-white/25 bg-transparent py-4 text-[15px] text-white outline-none transition-colors placeholder:text-white/35 focus:border-white";

const labelClass =
  "block font-mono text-[10px] uppercase tracking-[0.15em] text-white/60";

export default function Contact() {
  const [form, setForm] = useState(initialForm);

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const [feedback, setFeedback] = useState("");

  function updateField(field: keyof typeof initialForm, value: string) {
    setForm(previous => ({
      ...previous,
      [field]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (status === "loading") return;

    const validation = enquirySchema.safeParse(form);

    if (!validation.success) {
      setStatus("error");
      setFeedback(
        "Please complete all fields correctly. Your message must contain at least 10 characters.",
      );
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(validation.data),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to send enquiry.");
      }

      setStatus("success");

      setFeedback("Your enquiry has been sent. Our team will get back to you.");

      setForm(initialForm);
    } catch (error) {
      setStatus("error");

      setFeedback(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <section id="contact" className="relative bg-[#080808] text-white">
      <div className="section-container section-padding">
        {/* Section metadata */}

        <div className="flex items-center justify-between border-t border-white/15 pt-6">
          <span className="section-index">05 / Contact</span>

          <span className="section-index hidden sm:block">
            Start a Conversation
          </span>
        </div>

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-[8vw]">
          {/* Left content */}

          <ScrollReveal>
            <p className="mb-7 font-mono text-[11px] uppercase tracking-[0.15em] text-white/55">
              We're here to help.
            </p>

            <h2 className="font-heading text-[clamp(80px,12vw,190px)] font-black uppercase leading-[0.8] tracking-[-0.025em]">
              Let's
              <span className="hero-metal-text mt-3 block">Talk.</span>
            </h2>

            <p className="mt-9 max-w-[350px] text-xl font-medium leading-relaxed tracking-tight">
              Good things start with a conversation.
            </p>

            <p className="body-copy mt-5 max-w-[360px]">
              Product questions, business opportunities, wholesale partnerships
              and everything Deepmuscle.
            </p>

            {/* Direct contact */}

            <div className="mt-12 space-y-7">
              {brand.contact.email && (
                <div>
                  <p className="section-index">Email us</p>

                  <a
                    href={`mailto:${brand.contact.email}`}
                    className="mt-3 inline-flex max-w-full items-center gap-3 break-all text-sm text-white/80 hover:text-white"
                  >
                    {brand.contact.email}

                    <ArrowUpRight size={16} className="shrink-0" />
                  </a>
                </div>
              )}

              {brand.contact.phone && (
                <div>
                  <p className="section-index">Call us</p>

                  <a
                    href={`tel:${brand.contact.phone}`}
                    className="mt-3 inline-block text-sm text-white/80 hover:text-white"
                  >
                    {brand.contact.phone}
                  </a>
                </div>
              )}
            </div>
          </ScrollReveal>

          {/* Right form */}

          <ScrollReveal>
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2"
            >
              {/* Full name */}

              <div>
                <label htmlFor="enquiry-name" className={labelClass}>
                  01 / Full Name
                </label>

                <input
                  id="enquiry-name"
                  name="name"
                  autoComplete="name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  placeholder="Your name"
                  value={form.name}
                  onChange={event => updateField("name", event.target.value)}
                  className={inputClass}
                />
              </div>

              {/* Email */}

              <div>
                <label htmlFor="enquiry-email" className={labelClass}>
                  02 / Email Address
                </label>

                <input
                  id="enquiry-email"
                  name="email"
                  autoComplete="email"
                  type="email"
                  required
                  maxLength={254}
                  placeholder="Your email address"
                  value={form.email}
                  onChange={event => updateField("email", event.target.value)}
                  className={inputClass}
                />
              </div>

              {/* Phone */}

              <div>
                <label htmlFor="enquiry-phone" className={labelClass}>
                  03 / Phone Number
                </label>

                <input
                  id="enquiry-phone"
                  name="phone"
                  autoComplete="tel"
                  type="tel"
                  required
                  maxLength={20}
                  placeholder="+91"
                  value={form.phone}
                  onChange={event => updateField("phone", event.target.value)}
                  className={inputClass}
                />
              </div>

              {/* Enquiry type */}

              <div>
                <label htmlFor="enquiry-type" className={labelClass}>
                  04 / Enquiry Type
                </label>

                <select
                  id="enquiry-type"
                  name="type"
                  required
                  value={form.type}
                  onChange={event => updateField("type", event.target.value)}
                  className={`${inputClass} cursor-pointer [color-scheme:dark]`}
                >
                  <option value="" disabled>
                    Select enquiry type
                  </option>

                  {enquiryTypes.map(type => (
                    <option key={type} value={type} className="bg-[#151515]">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}

              <div className="sm:col-span-2">
                <label htmlFor="enquiry-message" className={labelClass}>
                  05 / Your Message
                </label>

                <textarea
                  id="enquiry-message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={2000}
                  rows={5}
                  placeholder="Tell us what you have in mind..."
                  value={form.message}
                  onChange={event => updateField("message", event.target.value)}
                  className={`${inputClass} resize-y`}
                />

                <p className="mt-2 text-right font-mono text-[10px] text-white/45">
                  {form.message.length}/2000
                </p>
              </div>

              {/* Honeypot spam protection */}

              <div
                aria-hidden="true"
                className="absolute -left-[9999px] h-px w-px overflow-hidden"
              >
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={event => updateField("website", event.target.value)}
                />
              </div>

              {/* Submit button */}

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group flex w-full items-center justify-between border border-white bg-white px-6 py-5 text-black transition-colors duration-300 hover:bg-transparent hover:text-white disabled:opacity-50"
                >
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.15em]">
                    {status === "loading"
                      ? "Sending enquiry..."
                      : "Send enquiry"}
                  </span>

                  {status === "loading" ? (
                    <LoaderCircle size={22} className="animate-spin" />
                  ) : (
                    <ArrowUpRight
                      size={22}
                      strokeWidth={1.5}
                      className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  )}
                </button>

                <p className="mt-4 text-xs leading-relaxed text-white/45">
                  Your details will be used to respond to your enquiry.
                </p>
              </div>

              {/* Submission feedback */}

              {feedback && (
                <div
                  role={status === "error" ? "alert" : "status"}
                  className={`flex items-start gap-3 border p-4 text-sm sm:col-span-2 ${
                    status === "success"
                      ? "border-green-500/30 text-green-400"
                      : "border-red-500/30 text-red-400"
                  }`}
                >
                  {status === "success" && (
                    <CheckCircle2 size={20} className="shrink-0" />
                  )}

                  {feedback}
                </div>
              )}
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
