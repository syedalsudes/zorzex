"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { portfolioItems } from "@/data/portfolioData";
import { motion, AnimatePresence, Variants } from "framer-motion";
import GraphicsSection from "@/components/GraphicsSection";

const filters = ["All", "Web", "App", "Graphics"];

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const ModernPortfolioPage = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredItems = portfolioItems.filter((item) =>
    activeFilter === "All" ? true : item.category === activeFilter
  );

  return (
    <main className="bg-white min-h-screen text-[#0F0F12] pb-32 selection:bg-[#ff4d00] selection:text-white font-sans">
      {/* Hero Section */}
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

      {/* Filter Bar */}
      <div className="max-w-7xl mx-auto px-6 mb-12 sm:mb-14">
        <motion.div
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2 p-1.5 sm:p-2 rounded-2xl border border-orange-500/25 shadow-[0_14px_32px_-12px_rgba(15,15,18,0.4)] overflow-x-auto no-scrollbar max-w-full"
        >
          {filters.map((f) => {
            const isActive = activeFilter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setActiveFilter(f);
                  window.scrollTo({
                    top: window.innerHeight * 0.65,
                    behavior: "smooth",
                  });
                }}
                className="relative px-6 sm:px-7 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-colors duration-300 cursor-pointer whitespace-nowrap"
              >
                {isActive && (
                  <motion.span
                    layoutId="activeFilter"
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-xl bg-[#FF8200] shadow-[0_4px_16px_rgba(255,130,0,0.35)] z-0"
                  />
                )}
                <span
                  className={`relative z-10 transition-colors duration-300 ${
                    isActive
                      ? "text-[#0F0F12] font-extrabold"
                      : "text-neutral-400 group-hover:text-white"
                  }`}
                >
                  {f}
                </span>
              </button>
            );
          })}
        </motion.div>
      </div>

      {/* Portfolio Items Grid */}
      <section className="max-w-7xl mx-auto px-6">
        {activeFilter === "Graphics" ? (
          <GraphicsSection />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            <AnimatePresence mode="wait">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={itemVariants}
                  className="group relative bg-white rounded-2xl overflow-hidden border border-orange-200/80 shadow-[0_6px_22px_-10px_rgba(255,77,0,0.12)] hover:shadow-[0_18px_38px_-12px_rgba(255,77,0,0.22)] hover:border-[#ff4d00] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 flex flex-col"
                >
                  {/* Top Orange Accent Bar */}
                  <span className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-[#ff4d00] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] z-20" />

                  {/* Compact Standard Image Container */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-orange-50/50 border-b border-orange-200/60">
                    <Image
                      src={item.heroImage}
                      alt={item.title}
                      fill
                      className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0F12]/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-[#ff4d00] border border-orange-200/80 shadow-2xs">
                      {item.category}
                    </span>

                    {item.listImage && (
                      <div className="absolute bottom-3 left-3 z-20">
                        <div className="relative h-8 w-8 rounded-lg bg-white shadow-md overflow-hidden ring-1 ring-black/10 transition-transform duration-300 group-hover:scale-105">
                          <Image
                            src={item.listImage}
                            alt={`${item.client} logo`}
                            fill
                            className="object-cover"
                            sizes="32px"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Compact Content Container */}
                  <div className="flex-1 flex flex-col p-5 gap-3 z-10 relative">
                    {/* Year & Client Row */}
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="text-neutral-500 font-semibold truncate pr-2">
                        {item.client}
                      </span>
                      <span className="bg-[#0F0F12] text-[#FF8200] px-2.5 py-0.5 rounded-full uppercase tracking-widest font-bold shrink-0">
                        {item.year}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="text-lg font-extrabold tracking-tight text-[#0F0F12] group-hover:text-[#ff4d00] transition-colors duration-300 line-clamp-1">
                      {item.title}
                    </h2>

                    {/* Overview Text */}
                    <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed line-clamp-2 font-normal">
                      {item.overview}
                    </p>

                    {/* Tech Stack Tags */}
                    {item.techStack?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {item.techStack.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="text-[9px] font-bold tracking-wider uppercase bg-orange-100/80 text-[#c2410c] border border-orange-200/80 px-2 py-0.5 rounded-md"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Dynamic Action Buttons */}
                    <div className="mt-auto pt-4 flex items-center gap-3">
                      <Link href={`/portfolio/${item.slug}`} className="flex-1">
                        <button
                          type="button"
                          className="w-full py-3 rounded-full text-[10px] font-black uppercase tracking-[0.15em] text-white bg-[#ff4d00] hover:bg-[#c2410c] shadow-md shadow-[#ff4d00]/25 transition-all duration-300 transform active:scale-95 cursor-pointer"
                        >
                          View Case Study
                        </button>
                      </Link>

                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1"
                        >
                          <button
                            type="button"
                            className="w-full py-3 rounded-full text-[10px] font-black uppercase tracking-[0.15em] border border-orange-300 text-[#0F0F12] bg-orange-50/70 hover:bg-[#0F0F12] hover:text-white hover:border-[#0F0F12] transition-all duration-300 transform active:scale-95 shadow-sm cursor-pointer"
                          >
                            Live Preview
                          </button>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>
    </main>
  );
};

export default ModernPortfolioPage;