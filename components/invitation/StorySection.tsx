"use client";

import React from "react";
import { motion } from "framer-motion";
import { weddingConfig } from "@/data/weddingConfig";

export default function StorySection() {
  return (
    <section id="story" className="relative w-full bg-[#8A9177] leading-none">
      {/* TOP PLATE: Sage lily arch opening */}
      <div className="relative w-full">
        <img
          src={weddingConfig.artwork.storyTop}
          alt=""
          aria-hidden="true"
          className="w-full h-auto block select-none pointer-events-none"
        />
        <div className="absolute bottom-[4%] inset-x-[16%] text-center">
          <h2 className="nv-title text-[#F4EFE6]">{weddingConfig.story.title}</h2>
        </div>
      </div>

      {/* SEAMLESS MIDDLE TILE: Continuous double-cream bordered sage wall */}
      <div
        className="relative w-full bg-repeat-y bg-[length:100%_auto] px-[15cqw] py-[5cqw] text-center"
        style={{
          backgroundImage: `url(${weddingConfig.artwork.storyTile})`,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
          className="space-y-[4.5cqw] nv-body text-[#F4EFE6]"
        >
          {weddingConfig.story.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}

          {/* Bride's Family */}
          <div className="pt-[2cqw] border-t border-[#F4EFE6]/25">
            <p className="nv-eyebrow text-[#F4EFE6]/80 mb-[1.5cqw]">
              Bride&apos;s Family
            </p>
            <p className="font-cormorant text-[max(15px,3.9cqw)] text-[#F4EFE6]">
              {weddingConfig.couple.bride.fullName}
            </p>
            <p className="font-cormorant italic text-[max(13px,3.3cqw)] text-[#F4EFE6]/90 mt-1">
              D/o {weddingConfig.couple.bride.father} &amp;{" "}
              {weddingConfig.couple.bride.mother}
            </p>
            <p className="font-cormorant text-[max(12px,3.1cqw)] text-[#F4EFE6]/85 mt-1">
              {weddingConfig.couple.bride.address}
            </p>
            <p className="font-cormorant italic text-[max(12.5px,3.15cqw)] text-[#F4EFE6]/85 mt-1">
              Sister: {weddingConfig.couple.bride.sister}
            </p>
          </div>

          {/* Groom's Family */}
          <div className="pt-[2cqw] border-t border-[#F4EFE6]/25">
            <p className="nv-eyebrow text-[#F4EFE6]/80 mb-[1.5cqw]">
              Groom&apos;s Family
            </p>
            <p className="font-cormorant text-[max(15px,3.9cqw)] text-[#F4EFE6]">
              {weddingConfig.couple.groom.fullName}
            </p>
            <p className="font-cormorant italic text-[max(13px,3.3cqw)] text-[#F4EFE6]/90 mt-1">
              S/o {weddingConfig.couple.groom.father} &amp;{" "}
              {weddingConfig.couple.groom.mother}
            </p>
            <p className="font-cormorant text-[max(12px,3.1cqw)] text-[#F4EFE6]/85 mt-1">
              {weddingConfig.couple.groom.address}
            </p>
            <p className="font-cormorant italic text-[max(12.5px,3.15cqw)] text-[#F4EFE6]/85 mt-1">
              Sister: {weddingConfig.couple.groom.sister}
            </p>
            {weddingConfig.couple.groom.phone && (
              <p className="font-marcellus text-[max(9px,2.2cqw)] tracking-[0.16em] text-[#F4EFE6]/90 mt-1.5">
                Ph: {weddingConfig.couple.groom.phone}
              </p>
            )}
          </div>
        </motion.div>
      </div>

      {/* BOTTOM PLATE: Ornate symmetrical white lilies */}
      <img
        src={weddingConfig.artwork.storyBottom}
        alt=""
        aria-hidden="true"
        className="w-full h-auto block select-none pointer-events-none"
      />
    </section>
  );
}
