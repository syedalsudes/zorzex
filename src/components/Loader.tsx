"use client";

import React, { useEffect, useState } from "react";

interface ZorZexPreloaderProps {
  /** Optional external loading state */
  isLoading?: boolean;
  /** Minimum display duration in ms before shutter lifts */
  minDuration?: number;
  /** Callback when shutter finishes lifting */
  onComplete?: () => void;
}

export default function ZorZexPreloader({
  isLoading = false,
  minDuration = 1650,
  onComplete,
}: ZorZexPreloaderProps) {
  const [phase, setPhase] = useState<"active" | "lifting" | "done">("active");
  const [minTimeElapsed, setMinTimeElapsed] = useState(false);

  // Lock page scroll while preloader is on screen
  useEffect(() => {
    if (phase === "done") return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [phase]);

  // Wait for minimum animation duration
  useEffect(() => {
    const timer = setTimeout(() => {
      setMinTimeElapsed(true);
    }, minDuration);

    return () => clearTimeout(timer);
  }, [minDuration]);

  // Lift background up like a shutter once ready
  useEffect(() => {
    if (!minTimeElapsed || isLoading) return;

    const liftTimer = setTimeout(() => {
      setPhase("lifting");
    }, 150);

    const completeTimer = setTimeout(() => {
      setPhase("done");
      onComplete?.();
    }, 1050);

    return () => {
      clearTimeout(liftTimer);
      clearTimeout(completeTimer);
    };
  }, [minTimeElapsed, isLoading, onComplete]);

  if (phase === "done") return null;

  const letters = ["Z", "O", "R", "Z", "E", "X"];

  return (
    <div
      aria-label="ZorZex."
      role="status"
      className={`zorzex-bg fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden select-none transition-transform duration-[950ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === "lifting" ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <style>{`
        .zorzex-bg {
          background:
            radial-gradient(circle at 18% 22%, rgba(255, 200, 87, 0.55) 0%, transparent 45%),
            radial-gradient(circle at 82% 78%, rgba(214, 48, 0, 0.72) 0%, transparent 48%),
            linear-gradient(135deg, #ff9900 0%, #ff6a00 45%, #d93800 100%);
          background-size: 160% 160%;
          animation: zorzexGradientShift 6s ease-in-out infinite alternate;
        }

        @keyframes zorzexGradientShift {
          0% {
            background-position: 0% 20%;
          }
          100% {
            background-position: 100% 80%;
          }
        }

        @keyframes zorzexOrbFloat {
          0%, 100% {
            transform: translate(0px, 0px) scale(1);
          }
          50% {
            transform: translate(35px, -25px) scale(1.12);
          }
        }

        @keyframes zorzexOrbFloatReverse {
          0%, 100% {
            transform: translate(0px, 0px) scale(1);
          }
          50% {
            transform: translate(-30px, 28px) scale(1.08);
          }
        }

        @keyframes zorzexCharReveal {
          0% {
            transform: translateY(115%) skewY(6deg);
            opacity: 0;
            filter: blur(6px);
          }
          65% {
            opacity: 1;
            filter: blur(0px);
          }
          100% {
            transform: translateY(0%) skewY(0deg);
            opacity: 1;
            filter: blur(0px);
          }
        }

        @keyframes zorzexXHeroMotion {
          0% {
            transform: scale(1) rotate(0deg);
          }
          45% {
            transform: scale(1.26) rotate(14deg);
          }
          75% {
            transform: scale(0.95) rotate(-5deg);
          }
          100% {
            transform: scale(1.08) rotate(0deg);
          }
        }

        @keyframes zorzexDotPop {
          0% {
            transform: scale(0) translateY(12px);
            opacity: 0;
          }
          70% {
            transform: scale(1.25) translateY(-2px);
            opacity: 1;
          }
          100% {
            transform: scale(1) translateY(0);
            opacity: 1;
          }
        }

        @keyframes zorzexProgress {
          0% {
            transform: scaleX(0);
          }
          100% {
            transform: scaleX(1);
          }
        }

        .zorzex-orb-1 {
          animation: zorzexOrbFloat 7s ease-in-out infinite;
        }

        .zorzex-orb-2 {
          animation: zorzexOrbFloatReverse 8s ease-in-out infinite;
        }

        .zorzex-char {
          display: inline-block;
          animation: zorzexCharReveal 0.72s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .zorzex-x-accent {
          display: inline-block;
          transform-origin: center;
          animation: zorzexXHeroMotion 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.62s forwards;
        }

        .zorzex-dot {
          display: inline-block;
          color: #0F0F12;
          text-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
          animation: zorzexDotPop 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) 0.52s both;
        }

        .zorzex-progress-fill {
          transform-origin: left center;
          animation: zorzexProgress ${minDuration}ms cubic-bezier(0.65, 0, 0.35, 1) forwards;
        }
      `}</style>

      {/* Subtle micro-grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.45) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 50%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 50%, #000 35%, transparent 100%)",
        }}
      />

      {/* Soft floating glow orbs */}
      <div
        aria-hidden="true"
        className="zorzex-orb-1 pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-yellow-300/30 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="zorzex-orb-2 pointer-events-none absolute -right-24 -bottom-24 h-[28rem] w-[28rem] rounded-full bg-red-900/45 blur-[120px]"
      />

      {/* Subtle bottom vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(15,15,18,0.28)_100%)]"
      />

      {/* White "ZorZex" with Black "." and Animated "X" */}
      <div
        aria-label="ZorZex."
        className={`relative z-10 flex items-baseline overflow-visible px-4 py-3 text-5xl sm:text-7xl md:text-8xl font-black tracking-[-0.04em] text-white drop-shadow-[0_12px_35px_rgba(120,25,0,0.35)] transition-all duration-500 ease-out ${
          phase === "lifting"
            ? "-translate-y-6 opacity-80"
            : "translate-y-0 opacity-100"
        }`}
      >
        {letters.map((char, idx) => {
          const isX = idx === letters.length - 1;
          return (
            <span
              key={`${char}-${idx}`}
              style={{ animationDelay: `${idx * 70}ms` }}
              className="zorzex-char"
            >
              <span className={isX ? "zorzex-x-accent" : "inline-block"}>
                {char}
              </span>
            </span>
          );
        })}
        <span className="zorzex-dot ml-0.5">.</span>
      </div>
    </div>
  );
}