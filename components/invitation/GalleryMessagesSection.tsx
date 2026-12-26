"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { weddingConfig } from "@/data/weddingConfig";

export default function GalleryMessagesSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section id="faq" className="relative w-full bg-[#F4EFE6] leading-none">
      {/* TOP PLATE: Dusty-pink Art Nouveau lily arch */}
      <div className="relative w-full">
        <img
          src={weddingConfig.artwork.faqTop}
          alt=""
          aria-hidden="true"
          className="w-full h-auto block select-none pointer-events-none"
        />
        <div className="absolute bottom-[6%] inset-x-[18%] text-center">
          <h2 className="nv-title text-[#4A5240]">FAQ</h2>
        </div>
      </div>

      {/* SEAMLESS MIDDLE: Warm ivory paper with dusty-pink double side border */}
      <div className="nv-faq-side-lines px-[11cqw] pt-[2cqw] pb-[4cqw] text-left">
        <div className="divide-y divide-[#9A8253]/25">
          {weddingConfig.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 py-[4cqw] text-left cursor-pointer group"
                >
                  <span className="font-cormorant font-normal text-[max(15px,3.85cqw)] leading-[1.35] text-[#4A5240] group-hover:text-[#6E7862] transition-colors">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#8A7346] shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-[4cqw] font-cormorant text-[max(14px,3.55cqw)] leading-[1.5] text-[#6E7862]">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* BOTTOM PLATE: Horizontal lily garland closing FAQ */}
      <img
        src={weddingConfig.artwork.faqBottom}
        alt=""
        aria-hidden="true"
        className="w-full h-auto block select-none pointer-events-none"
      />
    </section>
  );
}
