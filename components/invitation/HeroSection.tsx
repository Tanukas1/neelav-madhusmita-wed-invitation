"use client";

import React from "react";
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
      className="relative w-full overflow-hidden bg-[#777F64] leading-none"
    >
      <img
        src={weddingConfig.artwork.heroArch}
        alt="Art Nouveau floral lily arch wedding invitation cover"
        width={1260}
        height={2240}
        loading="eager"
        decoding="async"
        className="w-full h-auto block select-none pointer-events-none nv-art-tone"
      />

      {/* Exact editorial text overlaid inside the cream arch — rendered immediately so door reveal has ZERO blink */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-[19%] pt-[12%] pb-[13%] text-center text-[#373E2E]">
        <p className="font-cormorant font-normal text-[max(10.5px,2.9cqw)] leading-[1.35] text-[#57614C] mb-[4.5cqw]">
          {t.togetherWith}
          <br />
          {t.theirFamilies}
        </p>

        <h1 className="font-cormorant font-light text-[clamp(24px,7.2cqw,40px)] leading-[1.06] text-[#373E2E]">
          {weddingConfig.couple.groom.firstName}
          <span className="block text-[clamp(18px,5.2cqw,28px)] text-[#57614C] mt-0.5">
            Ranjan Sarmah
          </span>
        </h1>

        <p className="font-cormorant italic text-[max(13px,3.4cqw)] text-[#57614C] my-[2.4cqw]">
          and
        </p>

        <p className="font-cormorant font-light text-[clamp(24px,7.2cqw,40px)] leading-[1.06] text-[#373E2E]">
          {weddingConfig.couple.bride.firstName}
          <span className="block text-[clamp(18px,5.2cqw,28px)] text-[#57614C] mt-0.5">
            Neog
          </span>
        </p>

        <p className="font-cormorant italic text-[max(11.5px,3.1cqw)] leading-[1.4] text-[#57614C] mt-[4.5cqw]">
          {t.inviteYou}
          <br />
          {t.theirWedding}.
        </p>

        <p className="font-marcellus text-[max(9px,2.4cqw)] uppercase tracking-[0.2em] text-[#6D562C] mt-[4cqw]">
          {weddingConfig.wedding.weekendRange}
        </p>
        <p className="font-marcellus text-[max(8px,2.05cqw)] uppercase tracking-[0.18em] text-[#57614C] mt-[1.4cqw] leading-[1.45]">
          Guwahati, Assam
        </p>
      </div>
    </section>
  );
}
