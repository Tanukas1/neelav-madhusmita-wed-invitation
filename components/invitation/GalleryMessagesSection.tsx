"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { weddingConfig } from "@/data/weddingConfig";

export default function GalleryMessagesSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section id="faq" className="relative w-full bg-[#E9E2D4] leading-none">
      {/* Top white lily horizontal divider matching the reference FAQ screenshot */}
      <img
        src={weddingConfig.artwork.divider}
        alt=""
        aria-hidden="true"
        width={1080}
        height={169}
        loading="lazy"
        decoding="async"
        className="relative z-20 w-full h-auto block select-none pointer-events-none nv-art-tone"
      />

      {/* TOP + BOTTOM plates stacked flush edge-to-edge — ZERO middle box seam, 100% authentic paper grain & borders! */}
      <div className="relative w-full">
        <img
          src={weddingConfig.artwork.faqTop}
          alt=""
          aria-hidden="true"
          width={1080}
          height={1025}
          loading="lazy"
          decoding="async"
          className="w-full h-auto block select-none pointer-events-none nv-art-tone"
        />
        <img
          src={weddingConfig.artwork.faqBottom}
          alt=""
          aria-hidden="true"
          width={1080}
          height={895}
          loading="lazy"
          decoding="async"
          className="w-full h-auto block select-none pointer-events-none nv-art-tone"
        />

        {/* FAQ title tucked inside dusty-pink arch + 5 expandable questions sitting directly on real textured paper */}
        <div className="absolute top-[16.8%] bottom-[12%] inset-x-[12.5%] z-10 flex flex-col justify-start">
          <h2 className="font-cormorant font-light text-[clamp(30px,9.4cqw,48px)] leading-none tracking-[0.02em] text-[#373E2E] text-center mb-[8.5cqw]">
            FAQ
          </h2>

          <div className="divide-y divide-[#806839]/38 text-left">
            {weddingConfig.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 py-[3.5cqw] text-left cursor-pointer group"
                  >
                    <span className="font-cormorant font-normal text-[max(15px,3.85cqw)] leading-[1.35] text-[#373E2E] group-hover:text-[#57614C] transition-colors">
                      {faq.q}
                    </span>
                    <ChevronDown
                      strokeWidth={1.35}
                      className={`h-4 w-4 text-[#6D562C] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="faq-answer"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-[3.5cqw] font-cormorant text-[max(13.5px,3.4cqw)] leading-[1.48] text-[#57614C]">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
