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
