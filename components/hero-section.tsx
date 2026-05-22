"use client";

import { motion } from "framer-motion";
import { ArrowRight, Gauge, ShieldCheck, Zap } from "lucide-react";
import Image from "next/image";

const benefits = [
  {
    icon: Gauge,
    title: "High Pressure",
    description: "Reduced downstream compression demand.",
  },
  {
    icon: Zap,
    title: "High Efficiency",
    description: "Advanced stack architecture for stable performance.",
  },
  {
    icon: ShieldCheck,
    title: "Industrial Readiness",
    description: "Built for reliable deployment in demanding B2B environments.",
  },
];

function ElectrolyzerFlowDiagram() {
  return (
    <svg
      viewBox="0 0 460 280"
      role="img"
      aria-label="High-pressure electrolyzer process flow diagram"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id="pipe" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#00C853" />
          <stop offset="100%" stopColor="#8BEFAF" />
        </linearGradient>
      </defs>

      <rect x="1" y="1" width="458" height="278" rx="14" fill="#0A2540" opacity="0.96" />
      <rect x="32" y="48" width="150" height="180" rx="12" fill="#123B63" />
      <text x="52" y="80" fill="#EAF3FC" fontSize="14" fontWeight="600">
        Electrolyzer Stack
      </text>
      <rect x="52" y="96" width="110" height="102" rx="8" fill="#0E2E4E" />

      <rect x="254" y="72" width="166" height="56" rx="10" fill="#123B63" />
      <text x="268" y="106" fill="#EAF3FC" fontSize="13" fontWeight="600">
        H2 Separation
      </text>

      <rect x="254" y="156" width="166" height="56" rx="10" fill="#123B63" />
      <text x="268" y="190" fill="#EAF3FC" fontSize="13" fontWeight="600">
        Output at High Pressure
      </text>

      <line x1="182" y1="122" x2="254" y2="100" stroke="url(#pipe)" strokeWidth="6" />
      <line x1="182" y1="172" x2="254" y2="184" stroke="url(#pipe)" strokeWidth="6" />

      <circle cx="218" cy="111" r="6" fill="#00C853" />
      <circle cx="218" cy="178" r="6" fill="#00C853" />
      <text x="194" y="40" fill="#B8D7F3" fontSize="12">
        Pressure-optimized flow
      </text>
    </svg>
  );
}

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden bg-white"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 grid-technical"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_22%_20%,rgba(0,200,83,0.13),transparent_40%),radial-gradient(circle_at_80%_85%,rgba(10,37,64,0.14),transparent_45%)]"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-7"
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2"
          >
            Skip to content
          </a>

          <Image
            src="/logo_innoprotium.jpg"
            alt="InnoProtium P.S.A. logo"
            width={238}
            height={74}
            priority
            className="h-auto w-[170px] sm:w-[220px]"
          />

          <p className="inline-flex items-center rounded-full border border-[#B4C9DC] bg-[#F5FAFF] px-4 py-1 text-xs font-semibold tracking-[0.18em] text-[#0A2540] uppercase">
            Green Hydrogen Innovation
          </p>

          <h1
            id="hero-heading"
            className="max-w-3xl text-3xl leading-tight font-bold tracking-tight text-[#0A2540] sm:text-4xl lg:text-5xl"
          >
            Innovative High-Pressure Electrolyzer Design for the Green Hydrogen Future
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[#36526B] sm:text-lg">
            InnoProtium P.S.A. engineers next-generation high-pressure electrolyzer systems enabling
            cleaner, safer, and more efficient hydrogen production for industrial-scale deployment.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#technology"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0A2540] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0f3457]"
              aria-label="Discover our electrolyzer technology"
            >
              Discover Our Technology
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <p className="text-xs text-[#4D6C88]">Designed in Poland for global hydrogen markets.</p>
          </div>

          <ul className="grid gap-3 pt-4 sm:grid-cols-3" aria-label="Key technology benefits">
            {benefits.map(({ icon: Icon, title, description }) => (
              <li key={title} className="rounded-xl border border-[#D5E3EF] bg-white/80 p-4">
                <Icon className="mb-2 h-5 w-5 text-[#00C853]" aria-hidden="true" />
                <h2 className="text-sm font-semibold text-[#0A2540]">{title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-[#4D6C88]">{description}</p>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="rounded-2xl border border-[#D1E3F2] bg-[#F8FCFF] p-4 shadow-[0_20px_45px_-24px_rgba(10,37,64,0.58)]"
        >
          <div className="aspect-[23/14] w-full overflow-hidden rounded-xl bg-[#0A2540] p-3">
            <ElectrolyzerFlowDiagram />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#41607B]">
            Conceptual process diagram illustrating pressure-optimized hydrogen flow in the InnoProtium
            high-pressure electrolyzer architecture.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
