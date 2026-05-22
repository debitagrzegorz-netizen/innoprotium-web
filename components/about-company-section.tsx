"use client";

import { motion } from "framer-motion";
import { Atom, Building2, MapPin, Target } from "lucide-react";

const highlights = [
  {
    icon: Building2,
    label: "Business Model",
    value: "B2B Deep-Tech",
    detail: "Electrolyzer design and engineering for industrial applications.",
  },
  {
    icon: MapPin,
    label: "Operational Base",
    value: "Rawicz",
    detail: "Polish innovation ecosystem with strong engineering access.",
  },
  {
    icon: Atom,
    label: "Core Domain",
    value: "Green Hydrogen",
    detail: "High-pressure architecture focused on system-level efficiency.",
  },
  {
    icon: Target,
    label: "Primary Goal",
    value: "Scalable H2",
    detail: "Reliable hydrogen production pathways for heavy industry.",
  },
];

export function AboutCompanySection() {
  return (
    <section
      id="about-company"
      aria-labelledby="about-company-heading"
      className="relative overflow-hidden bg-[#F8FBFF] py-20 sm:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(10,37,64,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,37,64,0.06)_1px,transparent_1px)] bg-[size:36px_36px]"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="space-y-6"
        >
          <p className="inline-flex items-center rounded-full border border-[#BFD2E4] bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0A2540]">
            About the Company
          </p>

          <h2
            id="about-company-heading"
            className="text-3xl font-bold tracking-tight text-[#0A2540] sm:text-4xl"
          >
            InnoProtium P.S.A. develops practical hydrogen innovation for demanding industry.
          </h2>

          <p className="max-w-2xl text-base leading-relaxed text-[#3D5B76] sm:text-lg">
            We design high-pressure electrolyzer solutions that reduce integration barriers and
            improve total project efficiency. Our approach combines scientific rigor, engineering
            precision, and commercialization readiness for real-world decarbonization.
          </p>

          <p className="max-w-2xl text-sm leading-relaxed text-[#4C6B86]">
            InnoProtium P.S.A. is headquartered in Rawicz, Poland, where we conduct our core R&D
            and prototype development for high-pressure electrolyzer technology.
          </p>

          <dl className="grid gap-5 pt-3 sm:grid-cols-3">
            <div className="rounded-xl border border-[#D4E1EE] bg-white p-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#476581]">
                Focus Area
              </dt>
              <dd className="mt-2 text-base font-semibold text-[#0A2540]">High-Pressure Electrolysis</dd>
            </div>
            <div className="rounded-xl border border-[#D4E1EE] bg-white p-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#476581]">
                Application
              </dt>
              <dd className="mt-2 text-base font-semibold text-[#0A2540]">Industrial Green Hydrogen</dd>
            </div>
            <div className="rounded-xl border border-[#D4E1EE] bg-white p-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#476581]">
                Strategy
              </dt>
              <dd className="mt-2 text-base font-semibold text-[#0A2540]">R&D to Deployment</dd>
            </div>
          </dl>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.08 }}
          className="grid gap-4 sm:grid-cols-2"
          aria-label="Company highlights"
        >
          {highlights.map(({ icon: Icon, label, value, detail }) => (
            <li
              key={label}
              className="rounded-2xl border border-[#CFE0EE] bg-white p-5 shadow-[0_12px_32px_-22px_rgba(10,37,64,0.45)]"
            >
              <Icon className="h-5 w-5 text-[#00C853]" aria-hidden="true" />
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#4C6B86]">
                {label}
              </p>
              <p className="mt-2 text-xl font-semibold text-[#0A2540]">{value}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#46647F]">{detail}</p>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
