"use client";

import React, { useState, useRef } from "react";
import { ArrowUpRight, Copy, Check, Clock, Zap, ShieldCheck } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "framer-motion";

interface MicroCardItem {
  id: string;
  title: string;
  badge: string;
  desc: string;
  icon: "clock" | "zap" | "shield";
  variant: "orange" | "black";
}

const microCards: MicroCardItem[] = [
  {
    id: "rapid",
    title: "Rapid Turnaround",
    badge: "14 Days",
    desc: "MVP delivery within 14 business days.",
    icon: "clock",
    variant: "orange",
  },
  {
    id: "code",
    title: "Zero Compromise Code",
    badge: "98+ Score",
    desc: "Built on Next.js with Lighthouse 98+ scores.",
    icon: "zap",
    variant: "black",
  },
  {
    id: "slack",
    title: "Direct Engineer Access",
    badge: "Live Slack",
    desc: "Daily syncs and instant feedback on Slack.",
    icon: "shield",
    variant: "orange",
  },
];

interface MicroCardProps {
  card: MicroCardItem;
  index: number;
  smoothProgress: MotionValue<number>;
}

function MicroCard({ card, index, smoothProgress }: MicroCardProps) {
  // Section ke end se pehle hi teeno cards smoothly right se aake lock ho jayenge
  const start = Math.min(0.35, index * 0.1);
  const end = Math.min(0.65, start + 0.25);

  const x = useTransform(smoothProgress, [start, end], [48, 0]);
  const opacity = useTransform(smoothProgress, [start, end], [0.2, 1]);
  const scale = useTransform(smoothProgress, [start, end], [0.96, 1]);

  const isBlack = card.variant === "black";

  const renderIcon = () => {
    if (card.icon === "clock") {
      return <Clock className="w-5 h-5" />;
    }
    if (card.icon === "zap") {
      return <Zap className="w-5 h-5 fill-current" />;
    }
    return <ShieldCheck className="w-5 h-5" />;
  };

  return (
    <motion.div
      style={{ x, opacity, scale }}
      className="will-change-transform"
    >
      <div className="group/card relative bg-white/95 md:bg-white/90 md:backdrop-blur-md border-2 border-orange-200/80 hover:border-[#ea580c] rounded-2xl p-4 sm:p-5 transition-[transform,border-color,box-shadow] duration-300 ease-out shadow-xs hover:shadow-[0_18px_40px_-10px_rgba(234,88,12,0.25)] hover:translate-x-1.5 flex items-center justify-between gap-3 sm:gap-4 cursor-pointer overflow-hidden">
        {/* Lightweight Warm Gradient on Hover */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#f97316]/15 via-[#ea580c]/8 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none"
        />

        {/* Lightweight Corner Glow (blur-2xl ke baghair) */}
        <div
          aria-hidden="true"
          className="absolute -top-16 -right-16 w-48 h-48 rounded-full opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(234,88,12,0.22) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 flex items-center gap-3.5 sm:gap-4 min-w-0 flex-1">
          {/* Icon Box — rotation hata diya gaya hai lag free rakhne ke liye */}
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-[transform,background-color,color,box-shadow] duration-300 group-hover/card:scale-105 ${
              isBlack
                ? "bg-neutral-950 border border-neutral-800 text-white shadow-[0_4px_14px_rgba(0,0,0,0.22)] group-hover/card:text-[#ea580c]"
                : "bg-orange-600 border border-orange-500 text-white shadow-[0_4px_14px_rgba(234,88,12,0.2)] group-hover/card:bg-[#ea580c]"
            }`}
          >
            {renderIcon()}
          </div>

          <div className="min-w-0 flex-1">
            {/* Title + Badge Clean Alignment */}
            <div className="flex items-center justify-between sm:justify-start gap-2">
              <h4 className="text-sm font-bold text-neutral-900 group-hover/card:text-[#ea580c] tracking-tight transition-colors duration-300 truncate">
                {card.title}
              </h4>
              <span
                className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0 ${
                  isBlack
                    ? "bg-neutral-900 text-white border border-neutral-800"
                    : "bg-orange-100 text-[#ea580c] border border-orange-200"
                }`}
              >
                {card.badge}
              </span>
            </div>

            <p className="text-xs text-neutral-600 font-normal mt-1 leading-snug">
              {card.desc}
            </p>
          </div>
        </div>

        {/* Arrow Pill */}
        <div
          className={`relative z-10 w-8 h-8 rounded-full bg-white border border-orange-200 flex items-center justify-center transition-[transform,background-color,color,border-color] duration-300 shrink-0 shadow-2xs ${
            isBlack
              ? "text-neutral-800 group-hover/card:bg-neutral-950 group-hover/card:text-[#ea580c] group-hover/card:border-neutral-900"
              : "text-[#ea580c] group-hover/card:bg-[#ea580c] group-hover/card:text-white group-hover/card:border-transparent"
          }`}
        >
          <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform duration-300 group-hover/card:rotate-45" />
        </div>
      </div>
    </motion.div>
  );
}

export default function CtaSection() {
  const [copied, setCopied] = useState(false);
  const agencyEmail = "hello@zorzex.com";

  const sectionRef = useRef<HTMLElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const { scrollYProgress: boxProgress } = useScroll({
    target: boxRef,
    offset: ["start 92%", "end 88%"],
  });

  const smoothProgress = useSpring(boxProgress, {
    stiffness: 190,
    damping: 24,
    mass: 0.35,
  });

  const cardY = useTransform(boxProgress, [0, 0.45], [32, 0]);
  const cardOpacity = useTransform(boxProgress, [0, 0.35], [0.2, 1]);
  const glowY = useTransform(sectionProgress, [0, 1], [-50, 50]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(agencyEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-transparent text-neutral-900 py-20 sm:py-28 lg:py-36 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-28 overflow-hidden font-sans"
    >
      {/* Lightweight Radial Ambient Glows (Heavy blur-[170px] ki jagah) */}
      <motion.div
        aria-hidden="true"
        style={{ y: glowY }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] lg:w-[1000px] h-[550px] lg:h-[750px] rounded-full will-change-transform"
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
        className="pointer-events-none absolute -top-10 -left-10 w-96 h-96 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl xl:max-w-[1550px] 2xl:max-w-[1850px] mx-auto space-y-12 sm:space-y-16">
        {/* Scroll-Driven Main CTA Bento Box */}
        <motion.div
          ref={boxRef}
          style={{ y: cardY, opacity: cardOpacity }}
          className="group relative bg-white/95 md:bg-white/85 md:backdrop-blur-md border border-orange-200/80 rounded-[36px] sm:rounded-[44px] lg:rounded-[52px] p-8 sm:p-14 lg:p-20 shadow-[0_20px_50px_rgba(234,88,12,0.08)] overflow-hidden transition-[border-color,box-shadow] duration-300 hover:border-[#ea580c]/60 hover:shadow-[0_30px_70px_-15px_rgba(234,88,12,0.2)] will-change-transform"
        >
          {/* Active Radiant Top Warm Edge */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-12 right-12 h-[2.5px] bg-gradient-to-r from-transparent via-[#ea580c] to-transparent pointer-events-none opacity-40 group-hover:opacity-100 transition-opacity duration-300"
          />

          {/* Lightweight Corner Glow Inside Card */}
          <div
            aria-hidden="true"
            className="absolute -bottom-28 -right-28 w-80 h-80 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(234,88,12,0.16) 0%, rgba(254,215,170,0.25) 45%, transparent 70%)",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center justify-between">
            {/* Left Side: Typography & Conversion Action */}
            <div className="lg:col-span-7 space-y-7">
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-light uppercase tracking-tight leading-[1.08]">
                <span className="text-neutral-400">Ready to build</span> <br />
                <span className="font-semibold text-neutral-950">
                  Something{" "}
                </span>
                <span className="font-semibold text-[#ea580c] underline decoration-[#ea580c]/30 underline-offset-8 decoration-4 hover:decoration-[#ea580c] transition-colors">
                  iconic?
                </span>
              </h2>

              <p className="text-sm md:text-base text-neutral-600 font-normal leading-relaxed max-w-lg">
                Bypass generic templates and slow agency bureaucracy. Collaborate
                directly with core engineers and ship production-ready software
                at record velocity.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <a
                  href="#contact"
                  className="group inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#ea580c] text-white rounded-full font-semibold text-xs tracking-wider uppercase transition-[background-color,box-shadow,transform] duration-300 hover:bg-[#c2410c] hover:shadow-[0_10px_30px_rgba(234,88,12,0.35)] active:scale-[0.98] cursor-pointer"
                >
                  <span>Start a Project</span>
                  <span className="w-7 h-7 rounded-full bg-white text-[#ea580c] flex items-center justify-center transition-transform duration-300 group-hover:rotate-45 group-hover:scale-105 shadow-2xs">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </span>
                </a>

                {/* Interactive Email Copy Button */}
                <button
                  type="button"
                  onClick={copyEmail}
                  className={`inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full border text-xs font-mono tracking-wider transition-[background-color,border-color,color,transform] duration-300 cursor-pointer shadow-2xs active:scale-[0.98] ${
                    copied
                      ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                      : "bg-white hover:bg-orange-50/80 border-orange-200 hover:border-[#ea580c]/60 text-neutral-700 hover:text-neutral-950"
                  }`}
                >
                  {copied ? (
                    <>
                      <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span className="text-emerald-700 font-bold">
                        Email Copied!
                      </span>
                    </>
                  ) : (
                    <>
                      <div className="w-5 h-5 rounded-full bg-orange-100/80 text-[#ea580c] flex items-center justify-center">
                        <Copy className="w-3 h-3 stroke-[2.5]" />
                      </div>
                      <span className="font-medium">{agencyEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Side: Aligned Micro Bento Cards */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {microCards.map((card, index) => (
                <MicroCard
                  key={card.id}
                  card={card}
                  index={index}
                  smoothProgress={smoothProgress}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}