"use client";

import { motion } from "framer-motion";
import { MapPinned, Mail, Phone, Send } from "lucide-react";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-white py-20 sm:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_18%,rgba(0,200,83,0.08),transparent_30%),radial-gradient(circle_at_88%_76%,rgba(10,37,64,0.08),transparent_28%)]"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.96fr_1.04fr] lg:gap-14 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="space-y-6"
        >
          <p className="inline-flex items-center rounded-full border border-[#BFD2E4] bg-[#F5FAFF] px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0A2540]">
            Contact
          </p>
          <h2 id="contact-heading" className="text-3xl font-bold tracking-tight text-[#0A2540] sm:text-4xl">
            Connect with the Rawicz-based team behind our electrolyzer technology.
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-[#3D5B76] sm:text-lg">
            For technical discussions, partnership inquiries, and pilot collaboration, please reach
            out using the details below.
          </p>

          <div className="space-y-4 rounded-2xl border border-[#D4E1EE] bg-[#F8FBFF] p-5">
            <div className="flex items-start gap-3">
              <MapPinned className="mt-1 h-5 w-5 text-[#00C853]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4C6B86]">
                  Address
                </p>
                <p className="mt-1 text-base font-semibold text-[#0A2540]">Rawicz, Poland</p>
                <p className="mt-1 text-sm leading-relaxed text-[#46647F]">
                  Our operations are located in Rawicz, Poland.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="mt-1 h-5 w-5 text-[#00C853]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4C6B86]">
                  Email
                </p>
                <p className="mt-1 text-base font-semibold text-[#0A2540]">contact@innoprotium.com</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-1 h-5 w-5 text-[#00C853]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4C6B86]">
                  Phone
                </p>
                <p className="mt-1 text-base font-semibold text-[#0A2540]">+48 000 000 000</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.08 }}
          className="grid gap-5"
        >
          <div className="overflow-hidden rounded-2xl border border-[#D4E1EE] bg-[#F8FBFF] shadow-[0_16px_40px_-28px_rgba(10,37,64,0.45)]">
            <iframe
              title="Map of Rawicz, Poland"
              src="https://www.google.com/maps?q=Rawicz,%20Poland&z=12&output=embed"
              className="h-[320px] w-full border-0 sm:h-[360px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <form className="rounded-2xl border border-[#D4E1EE] bg-white p-5 shadow-[0_12px_32px_-22px_rgba(10,37,64,0.45)]">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0A2540]">
              <Send className="h-4 w-4 text-[#00C853]" aria-hidden="true" />
              Contact form
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#46647F]">
              Our operations are located in Rawicz, Poland.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-[#0A2540]">
                Name
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  className="rounded-md border border-[#C8D9E8] bg-white px-3 py-2 text-sm text-[#0A2540] placeholder:text-[#88A0B5]"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-[#0A2540]">
                Company
                <input
                  type="text"
                  name="company"
                  placeholder="Company name"
                  className="rounded-md border border-[#C8D9E8] bg-white px-3 py-2 text-sm text-[#0A2540] placeholder:text-[#88A0B5]"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-[#0A2540] sm:col-span-2">
                Email
                <input
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                  className="rounded-md border border-[#C8D9E8] bg-white px-3 py-2 text-sm text-[#0A2540] placeholder:text-[#88A0B5]"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-[#0A2540] sm:col-span-2">
                Message
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Describe your pilot, integration, or R&D inquiry"
                  className="rounded-md border border-[#C8D9E8] bg-white px-3 py-2 text-sm text-[#0A2540] placeholder:text-[#88A0B5]"
                />
              </label>
            </div>
            <button
              type="button"
              className="mt-4 inline-flex items-center justify-center rounded-md bg-[#0A2540] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0f3457]"
            >
              Request technical contact
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
