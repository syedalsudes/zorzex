"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { portfolioItems } from "@/data/portfolioData";

const filters = ["All", "Web", "App", "Figma", "AI"] as const;

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filteredItems = portfolioItems.filter((item) =>
    activeFilter === "All" ? true : item.category === activeFilter
  );

  return (
    <main className="relative w-full bg-transparent text-[#0F0F12] pb-32 selection:bg-[#ff4d00] selection:text-white font-sans">
      {/* ================= 1. HERO SECTION (EXACT #FF8200 RADIAL MASK) ================= */}
      <section
        style={{
          maskImage:
            "radial-gradient(135% 100% at 50% 0%, black 82%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(135% 100% at 50% 0%, black 82%, transparent 100%)",
        }}
        className="relative w-full overflow-hidden bg-[#FF8200] pt-32 sm:pt-40 lg:pt-48 pb-32 sm:pb-44 text-[#0F0F12] shadow-[0_30px_70px_rgba(255,130,0,0.35)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(#0F0F12 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] sm:w-[850px] lg:w-[1100px] h-[350px] sm:h-[450px] bg-gradient-to-b from-[#ffb366]/60 via-[#ff9426]/30 to-transparent blur-[110px] rounded-full z-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] lg:w-[700px] h-[200px] sm:h-[300px] bg-[#e07200]/45 blur-[90px] rounded-full z-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[80vw] h-28 bg-[#ffd9b3]/40 blur-[80px] rounded-full z-0"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-5">
          <h1 className="font-heading text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] font-black tracking-tight text-white leading-[0.88] drop-shadow-[0_6px_0_#0F0F12] select-none">
            Our Work<span className="text-[#0F0F12] drop-shadow-none">.</span>
          </h1>

          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center justify-center gap-2 pt-3 font-body text-xs sm:text-sm font-bold"
          >
            <Link
              href="/"
              className="text-[#0F0F12]/80 hover:text-[#0F0F12] transition-colors"
            >
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#0F0F12] stroke-[2.5]" />
            <span className="text-white font-semibold tracking-wide bg-[#0F0F12] px-3.5 py-1 rounded-full shadow-md">
              Our Work
            </span>
          </nav>
        </div>
      </section>

    </main>
  );
}