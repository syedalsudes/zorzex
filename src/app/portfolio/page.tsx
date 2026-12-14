"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioItems } from "@/data/portfolioData";

const filters = ["Web", "App", "Graphic Design"] as const;

export default function WorkPage() {
  // Default filter "Web" par set hai
  const [activeFilter, setActiveFilter] = useState<string>("Web");

  // Case-insensitive filtering taake agar data mein "web" ya "Web" ho to dono match ho jayein
  const filteredItems = portfolioItems.filter(
    (item) => item.category.toLowerCase() === activeFilter.toLowerCase()
  );

  return (
    <main className="relative w-full bg-white text-[#0F0F12] pb-32 selection:bg-[#ff4d00] selection:text-white font-sans">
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

      {/* <section className="relative pt-14 sm:pt-20 px-6 max-w-6xl mx-auto">
        <div className="flex justify-start mb-12 sm:mb-14">
          <div className="inline-flex flex-wrap items-center gap-2 sm:gap-2.5 p-2 rounded-2xl bg-slate-100 border border-slate-200/90 shadow-sm">
            {filters.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`relative px-7 sm:px-9 py-3.5 sm:py-4 rounded-xl text-sm sm:text-base font-bold tracking-wide transition-colors duration-300 cursor-pointer ${isActive
                    ? "text-white"
                    : "text-[#0F0F12]/75 hover:text-[#0F0F12] hover:bg-white/60"
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeWorkFilter"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl bg-[#0F0F12] shadow-[0_6px_18px_rgba(15,15,18,0.22)] z-0"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {filteredItems.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_4px_20px_rgba(15,15,18,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF8200]/50 hover:shadow-[0_18px_40px_rgba(255,130,0,0.16)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                      <Image
                        src={project.heroImage}
                        alt={project.title}
                        fill
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F12]/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                      <span className="absolute top-4 left-4 rounded-full bg-white/95 backdrop-blur px-3.5 py-1 text-[11px] font-bold tracking-wide text-[#0F0F12] shadow-sm">
                        {project.category}
                      </span>

                      {project.listImage && (
                        <div className="absolute bottom-4 left-4 z-20">
                          <div className="relative h-10 w-10 rounded-xl bg-white shadow-md overflow-hidden ring-1 ring-black/10">
                            <Image
                              src={project.listImage}
                              alt={`${project.client} logo`}
                              fill
                              className="object-cover"
                              sizes="40px"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-xl font-bold text-[#0F0F12] group-hover:text-[#FF8200] transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500 font-medium">
                        {project.client} · {project.role}
                      </p>

                      {project.techStack && project.techStack.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.techStack.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full bg-[#FF8200]/10 px-3 py-1 text-[11px] font-semibold text-[#d96e00]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mt-auto pt-6 flex items-center gap-1.5 text-sm font-bold text-[#0F0F12] group-hover:text-[#FF8200] transition-colors">
                        View project
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        >
                          <path
                            d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-20 rounded-3xl border border-dashed border-slate-200 bg-slate-50/50">
            <p className="text-lg font-bold text-[#0F0F12]">
              No projects found in {activeFilter} yet.
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Check back soon for new updates!
            </p>
          </div>
        )}
      </section> */}

    </main>
  );
}