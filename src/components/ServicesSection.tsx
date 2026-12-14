"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "framer-motion";

const services = [
  {
    id: "01",
    title: "AI Automation & Solutions",
    href: "/services/ai-automation",
    tags: ["Custom Workflows", "API Integrations", "AI Agents"],
    desc: "Smart operational automations and modern model integrations to scale workflows.",
  },
  {
    id: "02",
    title: "Custom Software Development",
    href: "/services/custom-software",
    tags: ["Enterprise Systems", "SaaS Platforms", "Cloud Architecture"],
    desc: "Tailored, high-performance software solutions built from the ground up to solve complex business logic.",
  },
  {
    id: "03",
    title: "Web Development",
    href: "/services/web-development",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    desc: "Lightning-fast, SEO-optimized web applications engineered for scalability.",
  },
  {
    id: "04",
    title: "App Development",
    href: "/services/mobile-app-development",
    tags: ["Flutter", "iOS & Android", "Cross-Platform"],
    desc: "Native-feel mobile applications with fluid interactions and rock-solid architecture.",
  },
  {
    id: "05",
    title: "Graphic & Brand Identity",
    href: "/services/graphic-brand-identity",
    tags: ["Visual Identity", "Logos", "Brand Guidelines"],
    desc: "Distinctive brand identities and systems designed to leave a memorable impression.",
  },
  {
    id: "06",
    title: "UI/UX Design",
    href: "/services/ui-ux-design",
    tags: ["Design Systems", "Wireframing", "User Flows"],
    desc: "High-converting design patterns built for seamless and intuitive user experiences.",
  },
];

interface ServiceRowProps {
  service: (typeof services)[number];
  index: number;
  smoothProgress: MotionValue<number>;
}

function ServiceRow({ service, index, smoothProgress }: ServiceRowProps) {
  // Har row staggered window mein left (-72px) se right (0px) aake lock hoti hai
  const start = Math.min(0.75, index * 0.11);
  const end = Math.min(1, start + 0.26);

  const x = useTransform(smoothProgress, [start, end], [-72, 0]);
  const opacity = useTransform(smoothProgress, [start, end], [0.15, 1]);
  const scale = useTransform(smoothProgress, [start, end], [0.96, 1]);
  const skewX = useTransform(smoothProgress, [start, end], [-2.5, 0]);

  return (
    <motion.div
      style={{ x, opacity, scale, skewX }}
      className="my-1.5 will-change-transform origin-left"
    >
      <Link
        href={service.href}
        className="group relative flex items-center justify-between py-5 sm:py-7 lg:py-9 xl:py-12 2xl:py-14 px-3 sm:px-6 xl:px-10 rounded-2xl xl:rounded-3xl transition-[border-color,box-shadow,transform] duration-300 ease-out border border-[#ea580c]/15 hover:border-[#ea580c]/60 hover:shadow-[0_20px_45px_-12px_rgba(234,88,12,0.25)] hover:-translate-y-1 cursor-pointer overflow-hidden bg-white/60 sm:bg-transparent"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#f97316]/15 via-[#ea580c]/8 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        />

        <div
          aria-hidden="true"
          className="absolute -top-16 -right-16 w-64 xl:w-80 h-64 xl:h-80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(234,88,12,0.22) 0%, transparent 70%)",
          }}
        />

        <div
          aria-hidden="true"
          className="absolute left-0 top-3 bottom-3 w-1.5 xl:w-2 bg-[#ea580c] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-[transform,opacity] duration-300 rounded-r-full"
        />

        <div className="relative z-10 flex items-center gap-3 sm:gap-6 lg:gap-8 xl:gap-12 min-w-0 pr-3">
          <span className="text-xs sm:text-sm xl:text-base 2xl:text-lg font-black tracking-widest text-[#ea580c] font-mono px-2.5 sm:px-3 py-1 xl:py-1.5 rounded-lg bg-orange-100/80 border border-orange-200/80 group-hover:bg-neutral-950 group-hover:text-[#f97316] group-hover:border-neutral-900 transition-colors duration-300 shrink-0">
            {service.id}
          </span>

          <div className="space-y-0.5 xl:space-y-1.5 min-w-0">
            <h3 className="text-lg sm:text-2xl md:text-3xl xl:text-4xl 2xl:text-5xl font-semibold tracking-tight text-neutral-900 group-hover:text-[#ea580c] transition-colors duration-300 truncate sm:whitespace-normal">
              {service.title}
            </h3>
            <p className="text-xs sm:text-sm xl:text-base 2xl:text-lg text-neutral-600 font-normal leading-relaxed max-w-xl xl:max-w-3xl hidden md:block group-hover:text-neutral-800 transition-colors duration-300">
              {service.desc}
            </p>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-end gap-2 sm:gap-4 xl:gap-6 shrink-0">
          <div className="hidden lg:flex items-center gap-2 xl:gap-3">
            {service.tags.map((tag, i) => (
              <span
                key={i}
                className="px-3 xl:px-4 py-1 xl:py-1.5 text-xs xl:text-sm font-semibold tracking-wide text-neutral-700 bg-white/85 border border-orange-200/80 rounded-full group-hover:bg-white group-hover:border-[#ea580c]/50 group-hover:text-[#ea580c] transition-colors duration-300"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="w-10 h-10 sm:w-12 sm:h-12 xl:w-14 xl:h-14 2xl:w-16 2xl:h-16 rounded-full bg-white border border-orange-200 text-[#ea580c] flex items-center justify-center transition-[transform,background-color,color,border-color,box-shadow] duration-300 group-hover:bg-[#ea580c] group-hover:text-white group-hover:border-transparent group-hover:scale-110 group-hover:shadow-[0_8px_24px_rgba(234,88,12,0.35)] shrink-0">
            <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7 stroke-[2.5] transition-transform duration-300 group-hover:rotate-45" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const { scrollYProgress: listProgress } = useScroll({
    target: listRef,
    offset: ["start 92%", "end 60%"],
  });

  // Crisp + smooth spring feel (thora snappy taake "aake lage" wali feel aaye)
  const smoothProgress = useSpring(listProgress, {
    stiffness: 190,
    damping: 24,
    mass: 0.35,
  });

  const glowX = useTransform(sectionProgress, [0, 1], [-60, 80]);
  const headerX = useTransform(sectionProgress, [0, 0.4], [-48, 0]);
  const headerOpacity = useTransform(sectionProgress, [0, 0.28], [0.2, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-transparent text-neutral-900 py-16 sm:py-24 lg:py-32 xl:py-40 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-28 overflow-hidden border-t border-orange-200/50 font-sans"
    >
      {/* Left-to-Right Parallax Glow */}
      <motion.div
        aria-hidden="true"
        style={{ x: glowX }}
        className="pointer-events-none absolute top-1/3 -left-40 w-[450px] lg:w-[700px] xl:w-[950px] h-[450px] lg:h-[700px] xl:h-[950px] rounded-full will-change-transform"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(234,88,12,0.14) 0%, rgba(249,115,22,0.06) 45%, transparent 70%)",
          }}
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -right-36 w-[400px] lg:w-[650px] xl:w-[900px] h-[400px] lg:h-[650px] xl:h-[900px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(234,88,12,0.12) 0%, rgba(254,215,170,0.18) 45%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl xl:max-w-[1550px] 2xl:max-w-[1850px] mx-auto space-y-12 sm:space-y-16 lg:space-y-20 xl:space-y-24">
        {/* Header Left-to-Right Slide & Lock */}
        <motion.div
          style={{ x: headerX, opacity: headerOpacity }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 items-end justify-between border-b border-[#ea580c]/20 pb-8 sm:pb-12 xl:pb-16 will-change-transform origin-left"
        >
          <div className="lg:col-span-8 space-y-4 xl:space-y-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-light uppercase tracking-tight leading-[1.08]">
              <span className="text-neutral-500">Crafting digital</span> <br />
              <strong className="font-bold text-[#ea580c]">Capabilities.</strong>
            </h2>
          </div>

          <p className="lg:col-span-4 text-sm sm:text-base xl:text-lg 2xl:text-xl text-neutral-700 font-medium leading-relaxed border-l-2 border-[#ea580c] pl-4 xl:pl-6">
            Every project is engineered with modern architecture, strict
            performance standards, and a focus on fast sprint delivery.
          </p>
        </motion.div>

        {/* Left-to-Right Scroll-Driven List */}
        <div ref={listRef} className="border-b border-[#ea580c]/20 flex flex-col">
          {services.map((service, index) => (
            <ServiceRow
              key={service.id}
              service={service}
              index={index}
              smoothProgress={smoothProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}