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
        <p className="font-cormorant font-normal text-[max(10.5px,2.9cqw)] leading-[1.35] text-[#6E7862] mb-[4.5cqw]">
          {t.togetherWith}
          <br />
          {t.theirFamilies}
        </p>

        <h1 className="font-cormorant font-light text-[clamp(24px,7.2cqw,40px)] leading-[1.06] text-[#4A5240]">
          {weddingConfig.couple.bride.firstName}
          <span className="block text-[clamp(18px,5.2cqw,28px)] text-[#6E7862] mt-0.5">
            Neog
          </span>
        </h1>

        <p className="font-cormorant italic text-[max(13px,3.4cqw)] text-[#6E7862] my-[2.4cqw]">
          and
        </p>

        <p className="font-cormorant font-light text-[clamp(24px,7.2cqw,40px)] leading-[1.06] text-[#4A5240]">
          {weddingConfig.couple.groom.firstName}
          <span className="block text-[clamp(18px,5.2cqw,28px)] text-[#6E7862] mt-0.5">
            Ranjan Sarmah
          </span>
        </p>

        <p className="font-cormorant italic text-[max(11.5px,3.1cqw)] leading-[1.4] text-[#6E7862] mt-[4.5cqw]">
          {t.inviteYou}
          <br />
          {t.theirWedding}.
        </p>

        <p className="font-marcellus text-[max(9px,2.4cqw)] uppercase tracking-[0.2em] text-[#8A7346] mt-[4cqw]">
          {weddingConfig.wedding.weekendRange}
        </p>
        <p className="font-marcellus text-[max(8px,2.05cqw)] uppercase tracking-[0.18em] text-[#6E7862] mt-[1.4cqw] leading-[1.45]">
          Regal Garden &amp; Regal Gardenia
          <br />
          Guwahati, Assam
        </p>
      </motion.div>
    </section>
  );
}
