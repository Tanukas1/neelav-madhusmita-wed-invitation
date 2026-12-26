"use client";

import React from "react";
import { motion } from "framer-motion";
import { weddingConfig, type InvitationLang } from "@/data/weddingConfig";

export default function HeroSection({
  lang = "EN",
}: {
  lang?: InvitationLang;
}) {
  const t = weddingConfig.translations[lang];

  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-[#8A9177] leading-none"
    >
      <img
        src={weddingConfig.artwork.heroArch}
        alt="Art Nouveau floral lily arch wedding invitation cover"
        className="w-full h-auto block select-none pointer-events-none"
      />

      {/* Exact editorial text overlaid inside the cream arch */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 flex flex-col items-center justify-center px-[19%] pt-[12%] pb-[13%] text-center text-[#4A5240]"
      >
        <p className="font-cormorant font-normal text-[max(11px,3.1cqw)] leading-[1.35] text-[#6E7862] mb-[5cqw]">
          {t.togetherWith}
          <br />
          {t.theirFamilies}
        </p>

        <h1 className="font-cormorant font-light text-[clamp(22px,6.8cqw,38px)] leading-[1.08] text-[#4A5240]">
          Neelav Ranjan
          <span className="block">Sarmah</span>
        </h1>

        <p className="font-cormorant italic text-[max(13px,3.5cqw)] text-[#6E7862] my-[2.5cqw]">
          &amp;
        </p>

        <p className="font-cormorant font-light text-[clamp(22px,6.8cqw,38px)] leading-[1.08] text-[#4A5240]">
          Madhusmita
          <span className="block">Neog</span>
        </p>

        <p className="font-cormorant italic text-[max(12px,3.2cqw)] leading-[1.4] text-[#6E7862] mt-[5cqw]">
          {t.inviteYou}
          <br />
          {t.theirWedding}.
        </p>

        <p className="font-marcellus text-[max(9.5px,2.55cqw)] uppercase tracking-[0.22em] text-[#8A7346] mt-[4.5cqw]">
          {weddingConfig.wedding.weekendRange}
        </p>
        <p className="font-marcellus text-[max(8.5px,2.15cqw)] uppercase tracking-[0.2em] text-[#6E7862] mt-[1.4cqw] leading-[1.45]">
          {weddingConfig.venue.name}
          <br />
          {weddingConfig.venue.city}
        </p>
      </motion.div>
    </section>
  );
}
