"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  TrendingUp,
  Zap,
  Terminal,
  Layers,
  Star,
  ArrowUpRight,
} from "lucide-react";

export default function AboutBentoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isActive, setIsActive] = useState(false);

  // Smooth number counters when section becomes active
  const [daysCount, setDaysCount] = useState(0);
  const [scoreCount, setScoreCount] = useState(0);
  const [hrsCount, setHrsCount] = useState(0);

  // Trigger entrance animations on viewport entry
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Count-up animation for metrics (<14 Days, 99+, <2hrs)
  useEffect(() => {
    if (!isActive) return;

    const duration = 1300;
    const startDelay = 300;
    let frameId: number;

    const timeout = setTimeout(() => {
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Smooth easeOutExpo curve
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

        setDaysCount(Math.round(eased * 14));
        setScoreCount(Math.round(eased * 99));
        setHrsCount(Math.round(eased * 2));

        if (progress < 1) {
          frameId = requestAnimationFrame(tick);
        }
      };

      frameId = requestAnimationFrame(tick);
    }, startDelay);

    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(frameId);
    };
  }, [isActive]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-transparent text-neutral-900 py-16 sm:py-24 lg:py-32 xl:py-40 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-28 overflow-hidden font-sans"
    >
      {/* Section-level Ambient Orange Glow */}
      <div
        className={`absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] sm:w-[600px] lg:w-[850px] xl:w-[1100px] h-[350px] sm:h-[600px] lg:h-[850px] xl:h-[1100px] bg-gradient-to-tr from-[#ff4d00]/20 via-[#ff4d00]/10 to-transparent blur-[140px] xl:blur-[220px] pointer-events-none rounded-full transition-all duration-1000 ${
          isActive ? "opacity-100 scale-100" : "opacity-0 scale-90"
        }`}
      />

      <div className="relative z-10 max-w-7xl xl:max-w-[1550px] 2xl:max-w-[1850px] mx-auto space-y-12 sm:space-y-16 lg:space-y-20 xl:space-y-24">
        {/* Top Header with Self-Drawing Bottom Border */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-end justify-between pb-8 sm:pb-12 xl:pb-16">
          {/* Animated Divider Line Fill */}
          <div
            className={`absolute bottom-0 left-0 right-0 h-[1px] bg-[#ff4d00]/25 origin-left transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isActive ? "scale-x-100" : "scale-x-0"
            }`}
          />

          <div className="lg:col-span-8 space-y-4 xl:space-y-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light uppercase tracking-wider leading-[1.15]">
              {/* Line 1 Masked Rise */}
              <span className="block overflow-hidden">
                <span
                  className={`block text-neutral-500 transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "translate-y-0 opacity-100 blur-0"
                      : "translate-y-10 opacity-0 blur-[3px]"
                  }`}
                >
                  Our focus is simple
                </span>
              </span>

              {/* Line 2 Masked Rise */}
              <span className="block overflow-hidden mt-1">
                <strong
                  className={`block font-semibold text-neutral-950 transition-all delay-150 duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "translate-y-0 opacity-100 blur-0"
                      : "translate-y-10 opacity-0 blur-[3px]"
                  }`}
                >
                  Design to{" "}
                  <span
                    className={`inline-block text-[#ff4d00] transition-transform delay-300 duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                      isActive ? "scale-100" : "scale-90"
                    }`}
                  >
                    convert.
                  </span>
                </strong>
              </span>
            </h2>
          </div>

          <p
            className={`lg:col-span-4 text-sm sm:text-base text-neutral-700 font-medium leading-relaxed border-l-2 border-[#ff4d00] pl-4 transition-all delay-300 duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isActive
                ? "translate-x-0 opacity-100"
                : "translate-x-6 opacity-0"
            }`}
          >
            We don&apos;t do slow delivery or generic templates. Our promise is
            simple: high-speed execution with uncompromising code quality.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 xl:gap-10 items-stretch">
          {/* COLUMN 1 */}
          <div className="flex flex-col gap-6 sm:gap-8 xl:gap-10 md:col-span-1">
            {/* Top Pill Card - Glassmorphic (Delay 200ms) */}
            <div
              className={`group relative bg-white/75 backdrop-blur-md border border-orange-200/60 rounded-[28px] xl:rounded-[36px] 2xl:rounded-[42px] p-6 xl:p-8 flex items-center justify-between shadow-xs transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_16px_36px_-10px_rgba(255,77,0,0.22)] hover:border-[#ff4d00]/60 overflow-hidden cursor-pointer ${
                isActive
                  ? "translate-y-0 opacity-100 scale-100"
                  : "translate-y-10 opacity-0 scale-[0.97]"
              }`}
              style={{ transitionDelay: isActive ? "200ms" : "0ms" }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#ff4d00]/[0.08] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="flex items-center -space-x-3 xl:-space-x-4 relative z-10">
                <div
                  className={`w-11 h-11 xl:w-14 xl:h-14 rounded-full bg-[#ff4d00] border-2 border-white flex items-center justify-center text-white shadow-md transition-all duration-500 group-hover:scale-110 ${
                    isActive ? "scale-100 opacity-100" : "scale-75 opacity-0"
                  }`}
                  style={{ transitionDelay: isActive ? "350ms" : "0ms" }}
                >
                  <Terminal className="w-5 h-5 xl:w-6 xl:h-6" />
                </div>
                <div
                  className={`w-11 h-11 xl:w-14 xl:h-14 rounded-full bg-neutral-900 border-2 border-white flex items-center justify-center text-white shadow-md transition-all duration-500 group-hover:scale-110 group-hover:translate-x-1 ${
                    isActive ? "scale-100 opacity-100" : "scale-75 opacity-0"
                  }`}
                  style={{ transitionDelay: isActive ? "430ms" : "0ms" }}
                >
                  <Zap className="w-5 h-5 xl:w-6 xl:h-6 text-[#ff4d00]" />
                </div>
                <div
                  className={`w-11 h-11 xl:w-14 xl:h-14 rounded-full bg-[#fff0eb] border-2 border-white flex items-center justify-center text-[#ff4d00] shadow-md transition-all duration-500 group-hover:scale-110 group-hover:translate-x-2 ${
                    isActive ? "scale-100 opacity-100" : "scale-75 opacity-0"
                  }`}
                  style={{ transitionDelay: isActive ? "510ms" : "0ms" }}
                >
                  <Layers className="w-5 h-5 xl:w-6 xl:h-6" />
                </div>
              </div>

              <div className="text-right relative z-10">
                <span className="text-xs xl:text-sm tracking-wider text-[#ff4d00] uppercase font-bold block">
                  Modern Stack
                </span>
                <span className="text-[11px] xl:text-xs text-neutral-500 font-medium">
                  Next.js &amp; Flutter
                </span>
              </div>
            </div>

            {/* Bottom Turnaround Card (<14 Days) (Delay 320ms) */}
            <div
              className={`group relative bg-white/75 backdrop-blur-md border border-orange-200/60 rounded-[32px] xl:rounded-[40px] 2xl:rounded-[48px] p-8 xl:p-12 flex-1 flex flex-col justify-between overflow-hidden shadow-xs transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-[0_22px_45px_-12px_rgba(255,77,0,0.25)] hover:border-[#ff4d00]/60 min-h-[280px] xl:min-h-[360px] cursor-pointer ${
                isActive
                  ? "translate-y-0 opacity-100 scale-100"
                  : "translate-y-12 opacity-0 scale-[0.97]"
              }`}
              style={{ transitionDelay: isActive ? "320ms" : "0ms" }}
            >
              {/* Top line expands from center on active */}
              <div
                className={`absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-[#ff4d00] to-transparent opacity-70 group-hover:opacity-100 group-hover:h-[3px] transition-all duration-1000 ${
                  isActive ? "scale-x-100" : "scale-x-0"
                }`}
                style={{ transitionDelay: isActive ? "550ms" : "0ms" }}
              />
              <div className="absolute -bottom-16 -right-16 w-44 h-44 bg-[#ff4d00]/15 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700 pointer-events-none" />

              <div className="relative z-10">
                <span className="inline-block px-3 py-1 rounded-md bg-[#ff4d00]/10 text-[#ff4d00] text-[10px] xl:text-xs font-bold tracking-wider uppercase mb-4 transition-colors group-hover:bg-[#ff4d00] group-hover:text-white">
                  Sprint Delivery
                </span>
                <p className="text-neutral-800 text-sm sm:text-base xl:text-lg 2xl:text-xl font-medium leading-relaxed">
                  Concept se production launch tak rapid milestone build.
                </p>
              </div>

              <div className="mt-8 relative z-10">
                <div className="text-5xl sm:text-6xl xl:text-7xl 2xl:text-8xl font-bold tracking-tight text-neutral-950 flex items-baseline gap-1.5 transition-transform duration-300 group-hover:translate-x-1">
                  <span className="text-[#ff4d00]">&lt;</span>
                  <span>{daysCount}</span>{" "}
                  <span className="text-2xl sm:text-3xl xl:text-4xl text-neutral-500 font-normal">
                    Days
                  </span>
                </div>
                <p className="text-[10px] xl:text-xs text-[#ff4d00] font-bold tracking-widest uppercase mt-2">
                  Average Project Turnaround
                </p>
              </div>
            </div>
          </div>

          {/* COLUMN 2 (Center Performance) (Delay 420ms) */}
          <div
            className={`group relative bg-white/75 backdrop-blur-md border border-orange-200/60 rounded-[32px] xl:rounded-[40px] 2xl:rounded-[48px] p-8 xl:p-12 flex flex-col justify-between overflow-hidden shadow-xs transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-[0_22px_45px_-12px_rgba(255,77,0,0.25)] hover:border-[#ff4d00]/60 min-h-[380px] xl:min-h-[460px] cursor-pointer ${
              isActive
                ? "translate-y-0 opacity-100 scale-100"
                : "translate-y-12 opacity-0 scale-[0.97]"
            }`}
            style={{ transitionDelay: isActive ? "420ms" : "0ms" }}
          >
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#ff4d00]/20 rounded-full blur-3xl group-hover:scale-150 transition-all duration-700 pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#ff4d00]/10 text-[#ff4d00] text-[10px] xl:text-xs font-bold tracking-wider uppercase">
                  Benchmark
                </span>
                <div className="w-10 h-10 xl:w-12 xl:h-12 rounded-full bg-[#fff0eb] text-[#ff4d00] flex items-center justify-center transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
                  <Zap className="w-5 h-5 xl:w-6 xl:h-6 fill-[#ff4d00]" />
                </div>
              </div>

              <p className="text-neutral-800 text-sm sm:text-base xl:text-lg 2xl:text-xl font-medium leading-relaxed">
                Clean code architecture aur Lighthouse optimization by default.
              </p>
            </div>

            <div className="my-8 relative z-10">
              <div className="text-6xl sm:text-7xl xl:text-8xl 2xl:text-9xl font-bold tracking-tight text-neutral-950 flex items-baseline transition-transform duration-300 group-hover:translate-x-1">
                <span>{scoreCount}</span>
                <span className="text-4xl sm:text-5xl xl:text-6xl text-[#ff4d00] font-bold">
                  +
                </span>
              </div>
              <p className="text-[10px] xl:text-xs text-neutral-500 font-semibold tracking-widest uppercase mt-2">
                Google Lighthouse &amp; SEO Score
              </p>
            </div>

            <div className="relative z-10 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#ff4d00]/[0.08] border border-[#ff4d00]/25 w-fit group-hover:border-[#ff4d00]/60 transition-colors">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff4d00] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff4d00]" />
              </span>
              <span className="text-[10px] xl:text-xs font-bold uppercase tracking-wider text-[#ff4d00]">
                Active Sprint Slots Open
              </span>
            </div>
          </div>

          {/* COLUMN 3 (Right Studio Card) (Delay 540ms) */}
          <div
            className={`group relative bg-white/75 backdrop-blur-md border border-orange-200/70 rounded-[32px] xl:rounded-[40px] 2xl:rounded-[48px] p-8 xl:p-12 flex flex-col justify-between overflow-hidden shadow-xs transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-[0_24px_50px_-10px_rgba(255,77,0,0.3)] hover:border-[#ff4d00]/80 md:col-span-2 lg:col-span-1 min-h-[380px] xl:min-h-[460px] cursor-pointer ${
              isActive
                ? "translate-y-0 opacity-100 scale-100"
                : "translate-y-12 opacity-0 scale-[0.97]"
            }`}
            style={{ transitionDelay: isActive ? "540ms" : "0ms" }}
          >
            <div
              className={`absolute right-0 top-1/2 -translate-y-1/2 text-[#ff4d00]/15 group-hover:text-[#ff4d00]/25 group-hover:scale-105 transition-all duration-1000 pointer-events-none select-none ${
                isActive
                  ? "translate-x-0 opacity-100"
                  : "translate-x-8 opacity-0"
              }`}
              style={{ transitionDelay: isActive ? "650ms" : "0ms" }}
            >
              <TrendingUp className="w-64 h-64 xl:w-80 xl:h-80 2xl:w-96 2xl:h-96 stroke-[1.2]" />
            </div>

            <div className="relative z-10 space-y-5">
              <div className="w-12 h-12 xl:w-14 xl:h-14 rounded-2xl bg-[#ff4d00] text-white flex items-center justify-center shadow-[0_6px_16px_rgba(255,77,0,0.35)] transition-all duration-500 group-hover:scale-110 group-hover:rotate-45">
                <ArrowUpRight className="w-6 h-6 xl:w-7 xl:h-7" />
              </div>

              <p className="text-neutral-800 text-sm sm:text-base xl:text-lg 2xl:text-xl font-medium leading-relaxed max-w-sm">
                Direct engineer communication. Zero account manager delays, live
                staging previews, aur dedicated priority support.
              </p>
            </div>

            <div className="relative z-10 pt-10 xl:pt-14 flex items-end justify-between border-t border-[#ff4d00]/20">
              <div>
                <div className="text-5xl sm:text-6xl xl:text-7xl 2xl:text-8xl font-bold tracking-tight text-neutral-950 flex items-baseline transition-transform duration-300 group-hover:translate-x-1">
                  &lt;<span>{hrsCount}</span>
                  <span className="text-2xl sm:text-3xl xl:text-4xl text-[#ff4d00] font-bold">
                    hrs
                  </span>
                </div>
                <p className="text-[10px] xl:text-xs text-[#ff4d00] font-bold uppercase tracking-widest mt-1.5">
                  Direct Response Time
                </p>
              </div>

              <div className="text-right">
                <div className="flex items-center justify-end gap-1 text-[#ff4d00] mb-1.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 xl:w-5 xl:h-5 fill-[#ff4d00] transition-all duration-500 group-hover:scale-110 ${
                        isActive
                          ? "scale-100 opacity-100"
                          : "scale-0 opacity-0"
                      }`}
                      style={{
                        transitionDelay: isActive ? `${700 + i * 70}ms` : "0ms",
                      }}
                    />
                  ))}
                </div>
                <span className="text-[10px] xl:text-xs font-bold tracking-widest uppercase text-neutral-500">
                  Sprint Support
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}