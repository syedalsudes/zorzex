"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

interface FaqSectionProps {
  items?: FaqItem[];
}

const defaultFaqs: FaqItem[] = [
  {
    id: "01",
    question: "What kind of digital products does Zorzex build?",
    answer:
      "We engineer high-performance web applications (Next.js, React, TypeScript), cross-platform mobile apps (Flutter), design systems, and custom AI automation pipelines built to scale business revenue.",
  },
  {
    id: "02",
    question: "How fast can you deliver an MVP or full platform?",
    answer:
      "We operate on continuous 2-week agile sprints. Standard web platforms and landing experiences launch in 10 to 14 business days, while complex custom platforms ship within 3 to 5 weeks.",
  },
  {
    id: "03",
    question: "Do we get direct access to core engineers?",
    answer:
      "100% direct access. We eliminate non-technical middlemen and account manager bottlenecks. You collaborate directly via dedicated Slack or WhatsApp channels with the engineers building your product.",
  },
  {
    id: "04",
    question: "How do you guarantee 98+ performance and zero lag?",
    answer:
      "We never touch bloated templates or legacy CMS stacks. Through clean code architecture, dynamic imports, asset compression, and zero main-thread blocking, every build is benchmarked to 98+ Google Lighthouse scores.",
  },
  {
    id: "05",
    question: "Who retains the intellectual property and code repository?",
    answer:
      "You own 100% of the IP from day one. Upon milestone sign-off, we hand over full GitHub repository access, Figma design tokens, environment variables, and production deployment credentials.",
  },
  {
    id: "06",
    question: "What does the post-launch sprint support include?",
    answer:
      "Every release includes 30 days of dedicated sprint support covering real-time infrastructure monitoring, priority edge-case bug fixes, and continuous performance fine-tuning.",
  },
];

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FaqRowProps {
  faq: FaqItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}

function FaqRow({ faq, index, isOpen, onToggle }: FaqRowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -32 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay: index * 0.06,
        ease: LUXURY_EASE,
      }}
      className="group transition-colors duration-300 hover:bg-white/[0.02]"
    >
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between py-8 md:py-10 text-left focus:outline-none cursor-pointer"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-6 sm:gap-10 pr-6">
          {/* Index Number */}
          <span className="text-xs sm:text-sm md:text-base font-mono font-medium tracking-widest text-[#ff4d00]">
            {faq.id}
          </span>

          {/* Question Title */}
          <span
            className={`text-lg sm:text-2xl md:text-3xl font-medium tracking-tight transition-colors duration-300 ${
              isOpen ? "text-white" : "text-neutral-300 group-hover:text-white"
            }`}
          >
            {faq.question}
          </span>
        </div>

        {/* Circular Orange / Dark Icon */}
        <div
          className={`flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color,box-shadow] duration-300 ${
            isOpen
              ? "bg-[#ff4d00] border-[#ff4d00] text-white rotate-45 shadow-[0_0_24px_rgba(255,77,0,0.45)]"
              : "bg-white/5 border-white/10 text-neutral-400 group-hover:text-white rotate-0"
          }`}
        >
          <Plus className="h-5 w-5 stroke-[2.2]" />
        </div>
      </button>

      {/* Silky Smooth Expandable Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
            className="overflow-hidden"
          >
            <div className="pl-12 sm:pl-20 pb-8 md:pb-10">
              <div className="border-l-2 border-[#ff4d00] pl-6 max-w-3xl">
                <p className="text-sm md:text-base text-neutral-400 font-light leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FaqSection({ items }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqList = items && items.length > 0 ? items : defaultFaqs;

  const toggleAccordion = (index: number): void => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="relative w-full bg-[#070707] text-white py-28 md:py-36 px-6 md:px-12 lg:px-20 overflow-hidden border-t border-white/5 font-sans">
      {/* Lightweight Radial Orange Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[650px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,77,0,0.18) 0%, rgba(255,77,0,0.06) 45%, transparent 70%)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-10 w-[450px] h-[450px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,77,0,0.1) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto space-y-20">
        {/* Smooth High-Impact Header */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-12"
        >
          <div className="space-y-6 max-w-3xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.1]">
              <span className="text-neutral-500 font-light block">
                Clear Answers.
              </span>
              <span className="text-white">
                Zero Bullshit<span className="text-[#ff4d00]">.</span>
              </span>
            </h2>
          </div>

          <p className="text-sm md:text-base text-neutral-400 font-light leading-relaxed max-w-sm">
            Complete transparency across our sprint cycles, code architecture,
            and direct development workflow.
          </p>
        </motion.div>

        {/* Smooth Dark Accordion List */}
        <div className="divide-y divide-white/10 border-b border-white/10">
          {faqList.map((faq: FaqItem, index: number) => (
            <FaqRow
              key={faq.id}
              faq={faq}
              index={index}
              isOpen={openIndex === index}
              onToggle={() => toggleAccordion(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}