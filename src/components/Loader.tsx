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

  // Lift orange background up like a shutter once ready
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
      className={`fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden select-none bg-[#FF8200] transition-transform duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === "lifting" ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <style>{`
        @keyframes zorzexCharReveal {
          0% {
            transform: translateY(110%) skewY(5deg);
            opacity: 0;
          }
          65% {
            opacity: 1;
          }
          100% {
            transform: translateY(0%) skewY(0deg);
            opacity: 1;
          }
        }

        @keyframes zorzexXHeroMotion {
          0% {
            transform: scale(1) rotate(0deg);
          }
          45% {
            transform: scale(1.24) rotate(14deg);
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
            transform: scale(0) translateY(10px);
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
          animation: zorzexDotPop 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) 0.52s both;
        }
      `}</style>

      {/* White "ZorZex" with Black "." and Animated "X" */}
      <div
        aria-label="ZorZex."
        className={`flex items-baseline overflow-visible px-4 py-3 text-5xl sm:text-7xl md:text-8xl font-black tracking-[-0.04em] text-white transition-transform duration-500 ease-out ${
          phase === "lifting" ? "-translate-y-5" : "translate-y-0"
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