"use client";

import React from "react";
import { motion } from "framer-motion";
import { weddingConfig } from "@/data/weddingConfig";

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  light = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <div className="text-center max-w-[640px] mx-auto mb-10 md:mb-14">
      <p
        className={`font-marcellus text-[10.5px] md:text-[11px] uppercase tracking-[0.26em] mb-3 ${
          light ? "text-[#EFE5D7]/80" : "text-[#4B512F]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-cormorant italic font-normal text-[38px] sm:text-[46px] md:text-[54px] leading-[1.06] tracking-[-0.01em] ${
          light ? "text-[#F8F2E8]" : "text-[#4D191D]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 font-caslon text-[14.5px] md:text-[15.5px] leading-[1.7] ${
            light ? "text-[#EFE5D7]/85" : "text-[#4B512F]"
          }`}
        >
          {subtitle}
        </p>
      )}
      <div className="mt-5 flex items-center justify-center gap-3">
        <span
          className={`h-px w-12 md:w-16 ${
            light ? "bg-[#EFE5D7]/35" : "bg-[#A4845C]/50"
          }`}
        />
        <span
          className={`inline-block h-1.5 w-1.5 rotate-45 ${
            light ? "bg-[#C8AE89]" : "bg-[#A4845C]"
          }`}
        />
        <span
          className={`h-px w-12 md:w-16 ${
            light ? "bg-[#EFE5D7]/35" : "bg-[#A4845C]/50"
          }`}
        />
      </div>
    </div>
  );
}

export function BotanicalDivider({
  variant = "classic",
  className = "",
}: {
  variant?: "classic" | "cartouche";
  className?: string;
}) {
  return (
    <div className={`w-full flex justify-center py-4 md:py-6 ${className}`}>
      <img
        src={
          variant === "cartouche"
            ? weddingConfig.artwork.dividerCartouche
            : weddingConfig.artwork.divider
        }
        alt=""
        aria-hidden="true"
        className="w-[220px] sm:w-[290px] md:w-[340px] h-auto art-plate-blend opacity-90 select-none pointer-events-none"
      />
    </div>
  );
}

export function CornerFlourish({
  position,
  className = "",
}: {
  position: "tl" | "tr" | "bl" | "br";
  className?: string;
}) {
  const transforms: Record<string, string> = {
    tl: "",
    tr: "scaleX(-1)",
    bl: "scaleY(-1)",
    br: "scale(-1, -1)",
  };
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className={`w-14 h-14 md:w-20 md:h-20 text-[#A4845C]/55 pointer-events-none select-none ${className}`}
      style={{ transform: transforms[position] }}
      aria-hidden="true"
    >
      <path
        d="M6 74V26C6 15 15 6 26 6H74"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M14 74V30C14 21 21 14 30 14H74"
        stroke="currentColor"
        strokeWidth="0.65"
        opacity="0.7"
      />
      <path
        d="M6 34C18 34 28 24 28 12"
        stroke="#4B512F"
        strokeWidth="0.9"
        opacity="0.55"
      />
      <path
        d="M20 20C28 20 34 15 36 8C29 9 22 14 20 20Z"
        fill="#4B512F"
        fillOpacity="0.16"
        stroke="#4B512F"
        strokeWidth="0.7"
        strokeOpacity="0.55"
      />
      <path
        d="M20 20C20 28 15 34 8 36C9 29 14 22 20 20Z"
        fill="#D8BAB8"
        fillOpacity="0.28"
        stroke="#A4845C"
        strokeWidth="0.7"
        strokeOpacity="0.65"
      />
      <circle cx="20" cy="20" r="2.2" fill="#A4845C" fillOpacity="0.7" />
    </svg>
  );
}

export function WaxSealButton({
  monogram,
  onClick,
  size = "lg",
  isOpening = false,
}: {
  monogram: string;
  onClick: () => void;
  size?: "md" | "lg";
  isOpening?: boolean;
}) {
  const dim = size === "lg" ? "w-[116px] h-[116px] sm:w-[130px] sm:h-[130px]" : "w-[90px] h-[90px]";

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="Break wax seal and open wedding invitation"
      whileHover={isOpening ? undefined : { scale: 1.07, rotate: -2 }}
      whileTap={isOpening ? undefined : { scale: 0.94 }}
      animate={
        isOpening
          ? { scale: [1, 1.14, 0.72], opacity: [1, 1, 0], rotate: [0, -6, 12] }
          : { scale: 1, opacity: 1 }
      }
      transition={{ duration: isOpening ? 0.65 : 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative ${dim} flex items-center justify-center rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A4845C] focus-visible:ring-offset-4 focus-visible:ring-offset-[#EFE5D7]`}
    >
      {/* Gentle breathing aura ring */}
      {!isOpening && (
        <motion.span
          animate={{ scale: [1, 1.18, 1], opacity: [0.42, 0.08, 0.42] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 rounded-full border border-[#4B512F]/45 pointer-events-none"
        />
      )}

      {/* Organic molten wax outer silhouette */}
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 w-full h-full drop-shadow-[0_14px_24px_rgba(38,46,28,0.48)]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="waxGrad" cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#A6B796" />
            <stop offset="40%" stopColor="#7C8E6D" />
            <stop offset="78%" stopColor="#5D6E4F" />
            <stop offset="100%" stopColor="#435038" />
          </radialGradient>
        </defs>
        <path
          d="M60 5 C73 4, 83 11, 92 16 C102 22, 111 31, 114 43 C117 55, 117 67, 112 79 C108 91, 99 101, 88 107 C76 114, 65 116, 53 114 C41 112, 28 108, 20 99 C11 90, 6 78, 5 64 C4 50, 8 36, 17 25 C26 14, 46 6, 60 5 Z"
          fill="url(#waxGrad)"
        />
      </svg>

      {/* Recessed inner wax stamp ring */}
      <span className="wax-seal-ring relative z-10 flex items-center justify-center w-[72%] h-[72%] rounded-full border border-[#3B4730]/55 bg-[#6E8060]/40">
        <span className="flex items-center justify-center w-[88%] h-[88%] rounded-full border border-[#E7EFE0]/25">
          <span
            className={`font-cormorant italic font-medium tracking-[0.04em] text-[#2F3A26] drop-shadow-[0_1px_0_rgba(235,245,225,0.48)] ${
              size === "lg" ? "text-[31px] sm:text-[35px]" : "text-[24px]"
            }`}
          >
            {monogram}
          </span>
        </span>
      </span>

      {/* Subtle specular sheen on hover */}
      <span className="pointer-events-none absolute top-[18%] left-[24%] h-4 w-7 -rotate-24 rounded-full bg-white/18 blur-[2px] transition-opacity duration-300 group-hover:opacity-90" />
    </motion.button>
  );
}
