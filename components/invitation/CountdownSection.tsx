"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { weddingConfig, type InvitationLang } from "@/data/weddingConfig";

function computeRemaining(isoDate: string) {
  const target = new Date(isoDate).getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownSection({
  lang = "EN",
}: {
  lang?: InvitationLang;
}) {
  const t = weddingConfig.translations[lang];
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    const update = () => setTimeLeft(computeRemaining(weddingConfig.wedding.isoDate));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { value: timeLeft ? String(timeLeft.days) : "--", label: t.countdown.days },
    {
      value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--",
      label: t.countdown.hours,
    },
    {
      value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--",
      label: t.countdown.minutes,
    },
    {
      value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--",
      label: t.countdown.seconds,
    },
  ];

  return (
    <section
      id="countdown"
      className="relative w-full bg-[#777F64] text-center overflow-hidden leading-none"
    >
      {/* Top floral lily border divider overlapping slightly over hero bottom edge like the live reference */}
      <img
        src={weddingConfig.artwork.divider}
        alt=""
        aria-hidden="true"
        width={1080}
        height={169}
        loading="eager"
        decoding="async"
        className="relative z-20 -mt-[4.5cqw] w-full h-auto block select-none pointer-events-none nv-art-tone"
      />

      {/* Embossed sage background plate with corner flourishes + rotating medallion */}
      <div className="relative w-full -mt-[2.5cqw]">
        <img
          src={weddingConfig.artwork.countdownBg}
          alt=""
          aria-hidden="true"
          width={1080}
          height={1080}
          loading="eager"
          decoding="async"
          className="w-full h-auto block select-none pointer-events-none nv-art-tone"
        />

        {/* Rotating Circular Lily Wreath Medallion — hugs tightly around the floral ring with NO thick empty donut */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-[96%] aspect-square flex items-center justify-center">
            {/* Solid warm ivory backing disc sized tightly to the rotating wreath outer rim */}
            <div
              aria-hidden="true"
              className="absolute inset-[10.8%] rounded-full bg-[#E8E1D2] border border-[#806839]/65 nv-paper-shadow"
            />

            {/* Only the floral wreath rotates smoothly 360°; backing & digits stay still */}
            <motion.img
              src={weddingConfig.artwork.countdownRing}
              alt="Rotating Art Nouveau floral lily wreath"
              width={1080}
              height={1080}
              loading="eager"
              decoding="async"
              animate={{ rotate: 360 }}
              transition={{ duration: 75, repeat: Infinity, ease: "linear" }}
              className="relative z-10 w-full h-full object-contain rounded-full select-none pointer-events-none nv-art-tone will-change-transform"
            />

            {/* Crisp stationary inner antique-gold circular ring framing the countdown digits */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[23.6%] z-15 rounded-full border border-[#6D562C]/80"
              style={{
                backgroundColor: "#E8E1D2",
                backgroundImage:
                  "radial-gradient(rgba(109, 86, 44, 0.06) 0.7px, transparent 0)",
                backgroundSize: "10px 10px",
              }}
            />

            {/* Upright Countdown Digits sized cleanly inside the inner gold ring */}
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-[25%] pointer-events-none">
              <p className="font-marcellus text-[max(7px,1.85cqw)] uppercase tracking-[0.22em] text-[#6D562C] mb-[1cqw]">
                {t.countdown.eyebrow}
              </p>
              <h2 className="font-cormorant font-light text-[clamp(24px,7.2cqw,40px)] leading-none text-[#373E2E] mb-[3cqw]">
                {t.countdown.title}
              </h2>

              <div className="grid grid-cols-4 gap-x-[1.4cqw] w-full max-w-[92%]">
                {units.map((u) => (
                  <div key={u.label} className="text-center">
                    <motion.span
                      key={u.value}
                      initial={{ opacity: 0.55, y: 2 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="block font-cormorant font-light text-[clamp(18px,5.2cqw,30px)] leading-none text-[#373E2E] tabular-nums"
                    >
                      {u.value}
                    </motion.span>
                    <span className="block font-marcellus text-[max(5.5px,1.35cqw)] uppercase tracking-[0.08em] text-[#57614C] mt-[1cqw]">
                      {u.label}
                    </span>
                  </div>
                ))}
              </div>
              <p className="font-cormorant italic text-[max(8.5px,2cqw)] text-[#57614C] mt-[2cqw] whitespace-nowrap">
                12 Feb 2027 · 11:00 AM IST
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
