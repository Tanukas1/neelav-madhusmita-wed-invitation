"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { weddingConfig } from "@/data/weddingConfig";
import { CornerFlourish } from "./Ornaments";

interface OpeningDoorsProps {
  isOpen: boolean;
  onStartOpen: () => void;
  onFullyOpened: () => void;
  tapLabel?: string;
  skipLabel?: string;
}

export default function OpeningDoors({
  isOpen,
  onStartOpen,
  onFullyOpened,
  tapLabel = "Tap to open",
  skipLabel = "Skip opening",
}: OpeningDoorsProps) {
  const [phase, setPhase] = useState<"closed" | "pressing" | "swinging">(
    "closed"
  );

  const handleOpen = () => {
    if (phase !== "closed") return;
    setPhase("pressing");
    onStartOpen();
    // Brief tactile wax-seal press, then smooth 3D outward swing with seal attached to left door
    setTimeout(() => {
      setPhase("swinging");
    }, 180);
    setTimeout(() => {
      onFullyOpened();
    }, 1680);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="doors-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden nv-desktop-surround"
        >
          {/* Subtle Desktop Framing Flourishes & Vertical Couple/Date Labels */}
          <div className="hidden lg:flex absolute inset-y-8 left-10 flex-col justify-between items-center pointer-events-none z-10 text-[#F4EFE6]/60">
            <CornerFlourish position="tl" className="!text-[#C8AE89]/55" />
            <span
              className="font-marcellus text-[10px] uppercase tracking-[0.34em]"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              {weddingConfig.couple.bride.fullName} &amp;{" "}
              {weddingConfig.couple.groom.fullName}
            </span>
            <CornerFlourish position="bl" className="!text-[#C8AE89]/55" />
          </div>

          <div className="hidden lg:flex absolute inset-y-8 right-10 flex-col justify-between items-center pointer-events-none z-10 text-[#F4EFE6]/60">
            <CornerFlourish position="tr" className="!text-[#C8AE89]/55" />
            <span
              className="font-marcellus text-[10px] uppercase tracking-[0.34em]"
              style={{ writingMode: "vertical-rl" }}
            >
              {weddingConfig.wedding.displayDate} · {weddingConfig.venue.city}
            </span>
            <CornerFlourish position="br" className="!text-[#C8AE89]/55" />
          </div>

          {/* Center Invitation Folio Frame */}
          <div
            className="door-perspective relative w-full h-[100dvh] pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] md:pt-0 md:pb-0 md:w-[min(520px,44vw)] md:h-[min(90svh,850px)] overflow-hidden md:shadow-[0_40px_110px_-16px_rgba(20,24,14,0.82)]"
            style={{ backgroundColor: "#F1EDE5" }}
          >
            {/* Glowing Interior Lily Arch Revealed Behind the Swinging Double Doors */}
            <div className="absolute inset-0 bg-[#8A9177]">
              <img
                src={weddingConfig.artwork.heroArch}
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={
                  phase === "swinging"
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0.4, scale: 0.96 }
                }
                transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 flex flex-col items-center justify-center px-[18%] pt-[12%] pb-[13%] text-center text-[#4A5240]"
              >
                <p className="font-cormorant text-[12px] sm:text-[13px] leading-[1.35] text-[#6E7862] mb-4">
                  Together with
                  <br />
                  their families
                </p>
                <p className="font-cormorant font-light text-[30px] sm:text-[36px] leading-[1.08]">
                  {weddingConfig.couple.bride.fullName
                    .split(" ")
                    .slice(0, 2)
                    .join(" ")}
                  <span className="block">
                    {weddingConfig.couple.bride.fullName
                      .split(" ")
                      .slice(2)
                      .join(" ")}
                  </span>
                </p>
                <p className="font-cormorant italic text-[14px] text-[#6E7862] my-2">
                  and
                </p>
                <p className="font-cormorant font-light text-[30px] sm:text-[36px] leading-[1.08]">
                  {weddingConfig.couple.groom.fullName
                    .split(" ")
                    .slice(0, 2)
                    .join(" ")}
                  <span className="block">
                    {weddingConfig.couple.groom.fullName
                      .split(" ")
                      .slice(2)
                      .join(" ")}
                  </span>
                </p>
              </motion.div>
              {/* Soft warm shadow cast inside doors before fully open */}
              <motion.div
                aria-hidden="true"
                animate={
                  phase === "swinging" ? { opacity: 0 } : { opacity: 0.45 }
                }
                transition={{ duration: 1.2 }}
                className="absolute inset-0 bg-[#3B4230] pointer-events-none"
              />
            </div>

            {/* LEFT DOOR PANEL — carries the embossed sage-green wax seal right on its inner edge! */}
            <motion.div
              className="door-panel-left absolute inset-y-0 left-0 w-1/2 z-30 overflow-visible"
              initial={{ rotateY: 0 }}
              animate={
                phase === "swinging"
                  ? { rotateY: -108 }
                  : phase === "pressing"
                  ? { rotateY: -2 }
                  : { rotateY: 0 }
              }
              transition={{
                duration: phase === "swinging" ? 1.45 : 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* Clipped artwork half */}
              <div className="absolute inset-0 overflow-hidden bg-[#EFECE4]">
                <img
                  src={weddingConfig.artwork.doorsCover}
                  alt=""
                  aria-hidden="true"
                  className="absolute top-0 left-0 w-[200%] max-w-none h-full object-cover pointer-events-none select-none"
                />
                {/* Seamless feathered parchment mask covering original baked monogram */}
                <div
                  aria-hidden="true"
                  className="absolute top-[28%] right-0 w-[56%] h-[11%] pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse 96% 80% at 100% 50%, #EFECE4 62%, rgba(239,236,228,0.6) 80%, transparent 100%)",
                  }}
                />
                {/* Seamless mask covering original wax seal edge */}
                <div
                  aria-hidden="true"
                  className="absolute top-[39.5%] right-0 w-[44%] h-[20%] pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse 95% 78% at 100% 50%, #EFECE4 62%, rgba(239,236,228,0.6) 80%, transparent 100%)",
                  }}
                />
                {/* Full-span E & M centered across closed door seam (clipped by left door) */}
                <div
                  aria-hidden="true"
                  className="absolute top-[29.2%] left-0 w-[200%] flex justify-center pointer-events-none"
                >
                  <span className="font-cormorant italic font-light text-[38px] sm:text-[46px] leading-none tracking-[0.14em] text-[#9A8253]">
                    {weddingConfig.couple.displayMonogram}
                  </span>
                </div>
                {/* Delicate antique gold center door seam */}
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 right-0 w-[1.5px] bg-gradient-to-b from-[#9A8253]/25 via-[#9A8253]/65 to-[#9A8253]/25"
                />
                {/* Subtle shading as the door swings outward */}
                <motion.div
                  aria-hidden="true"
                  animate={
                    phase === "swinging" ? { opacity: 0.32 } : { opacity: 0 }
                  }
                  transition={{ duration: 1.2 }}
                  className="absolute inset-0 bg-gradient-to-r from-[#2D3324]/50 to-transparent pointer-events-none"
                />
              </div>

              {/* Realistic Sage-Green Wax Seal PHYSICALLY ATTACHED to the left door inner seam! */}
              <motion.div
                className="absolute top-[49.5%] right-0 -translate-y-1/2 translate-x-1/2 z-40 pointer-events-none"
                animate={
                  phase === "pressing"
                    ? { scale: 0.92 }
                    : phase === "closed"
                    ? { scale: [1, 1.018, 1] }
                    : { scale: 1 }
                }
                transition={
                  phase === "closed"
                    ? { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
                    : { duration: 0.16 }
                }
              >
                <div className="relative w-[108px] h-[108px] sm:w-[122px] sm:h-[122px] flex items-center justify-center">
                  <svg
                    viewBox="0 0 120 120"
                    className="absolute inset-0 w-full h-full drop-shadow-[0_14px_22px_rgba(38,46,28,0.48)]"
                    aria-hidden="true"
                  >
                    <defs>
                      <radialGradient id="attachedWaxGrad" cx="35%" cy="28%" r="72%">
                        <stop offset="0%" stopColor="#A6B796" />
                        <stop offset="40%" stopColor="#7C8E6D" />
                        <stop offset="78%" stopColor="#5D6E4F" />
                        <stop offset="100%" stopColor="#435038" />
                      </radialGradient>
                    </defs>
                    <path
                      d="M60 5 C73 4, 83 11, 92 16 C102 22, 111 31, 114 43 C117 55, 117 67, 112 79 C108 91, 99 101, 88 107 C76 114, 65 116, 53 114 C41 112, 28 108, 20 99 C11 90, 6 78, 5 64 C4 50, 8 36, 17 25 C26 14, 46 6, 60 5 Z"
                      fill="url(#attachedWaxGrad)"
                    />
                  </svg>
                  <span className="wax-seal-ring relative z-10 flex items-center justify-center w-[72%] h-[72%] rounded-full border border-[#3B4730]/55 bg-[#6E8060]/40">
                    <span className="flex items-center justify-center w-[88%] h-[88%] rounded-full border border-[#E7EFE0]/25">
                      <span className="font-cormorant italic font-medium text-[28px] sm:text-[32px] tracking-[0.04em] text-[#2F3A26] drop-shadow-[0_1px_0_rgba(235,245,225,0.48)]">
                        {weddingConfig.couple.sealMonogram}
                      </span>
                    </span>
                  </span>
                  <span className="pointer-events-none absolute top-[18%] left-[24%] h-3.5 w-6 -rotate-24 rounded-full bg-white/20 blur-[2px]" />
                </div>
              </motion.div>
            </motion.div>

            {/* RIGHT DOOR PANEL */}
            <motion.div
              className="door-panel-right absolute inset-y-0 right-0 w-1/2 z-20 overflow-hidden bg-[#EFECE4]"
              initial={{ rotateY: 0 }}
              animate={
                phase === "swinging"
                  ? { rotateY: 108 }
                  : phase === "pressing"
                  ? { rotateY: 2 }
                  : { rotateY: 0 }
              }
              transition={{
                duration: phase === "swinging" ? 1.45 : 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <img
                src={weddingConfig.artwork.doorsCover}
                alt=""
                aria-hidden="true"
                className="absolute top-0 right-0 w-[200%] max-w-none h-full object-cover pointer-events-none select-none"
              />
              <div
                aria-hidden="true"
                className="absolute top-[28%] left-0 w-[56%] h-[11%] pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse 96% 80% at 0% 50%, #EFECE4 62%, rgba(239,236,228,0.6) 80%, transparent 100%)",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute top-[39.5%] left-0 w-[44%] h-[20%] pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse 95% 78% at 0% 50%, #EFECE4 62%, rgba(239,236,228,0.6) 80%, transparent 100%)",
                }}
              />
              {/* Full-span E & M centered across closed door seam (clipped by right door) */}
              <div
                aria-hidden="true"
                className="absolute top-[29.2%] right-0 w-[200%] flex justify-center pointer-events-none"
              >
                <span className="font-cormorant italic font-light text-[38px] sm:text-[46px] leading-none tracking-[0.14em] text-[#9A8253]">
                  {weddingConfig.couple.displayMonogram}
                </span>
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-[1px] bg-gradient-to-b from-[#4A5240]/12 via-[#4A5240]/20 to-[#4A5240]/12"
              />
              <motion.div
                aria-hidden="true"
                animate={
                  phase === "swinging" ? { opacity: 0.32 } : { opacity: 0 }
                }
                transition={{ duration: 1.2 }}
                className="absolute inset-0 bg-gradient-to-l from-[#2D3324]/50 to-transparent pointer-events-none"
              />
            </motion.div>

            {/* Full-area transparent click trigger matching the reference invitation button */}
            {phase === "closed" && (
              <button
                type="button"
                onClick={handleOpen}
                aria-label="Tap wax seal to open wedding invitation"
                className="absolute inset-0 z-40 w-full h-full cursor-pointer border-0 bg-transparent focus-visible:outline-1 focus-visible:-outline-offset-8 focus-visible:outline-[#9A8253]"
              >
                {/* Clean embossed instruction below seal */}
                <motion.span
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-[25%] inset-x-0 flex justify-center pointer-events-none"
                >
                  <span className="font-marcellus text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#6E7862]">
                    {tapLabel}
                  </span>
                </motion.span>
              </button>
            )}
          </div>

          {/* Optional Skip Opening Button */}
          <button
            type="button"
            onClick={onFullyOpened}
            className="absolute bottom-[max(18px,env(safe-area-inset-bottom))] right-4 md:bottom-8 md:right-24 z-50 rounded-full border border-[#F4EFE6]/35 bg-[#333920]/72 backdrop-blur-xs px-4 py-1.5 font-marcellus text-[9.5px] uppercase tracking-[0.2em] text-[#F4EFE6]/92 hover:bg-[#F4EFE6] hover:text-[#4A5240] transition-colors cursor-pointer"
          >
            {skipLabel} →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
