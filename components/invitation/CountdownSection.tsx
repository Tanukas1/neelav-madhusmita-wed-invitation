"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  downloadWeddingIcs,
  getGoogleCalendarUrl,
  weddingConfig,
  type InvitationLang,
} from "@/data/weddingConfig";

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
      className="relative w-full bg-[#8A9177] py-[11cqw] px-[6cqw] text-center overflow-hidden"
    >
      {/* Subtle embossed sage paper backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(244,239,230,0.45) 1px, transparent 0)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Slowly Rotating Circular Lily Wreath Medallion */}
      <div className="relative mx-auto w-[78cqw] max-w-[420px] aspect-square flex items-center justify-center">
        {/* Crisp solid warm ivory medallion backing behind the transparent rotating wreath */}
        <div
          aria-hidden="true"
          className="absolute inset-[1%] rounded-full bg-[#F4EFE6] nv-paper-shadow"
        />

        {/* Only the floral wreath rotates smoothly 360°; text & cream backing stay perfectly still */}
        <motion.img
          src={weddingConfig.artwork.countdownRing}
          alt="Rotating Art Nouveau floral lily wreath"
          animate={{ rotate: 360 }}
          transition={{ duration: 75, repeat: Infinity, ease: "linear" }}
          className="relative z-10 w-full h-full object-contain rounded-full select-none pointer-events-none"
        />

        {/* Upright Countdown Digits sized cleanly inside the floral wreath ring */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-[25%] pointer-events-none">
          <p className="font-marcellus text-[max(6.5px,1.65cqw)] uppercase tracking-[0.2em] text-[#8A7346] mb-[0.8cqw]">
            {t.countdown.eyebrow}
          </p>
          <h2 className="font-cormorant font-light text-[clamp(19px,5.8cqw,30px)] leading-none text-[#4A5240] mb-[2.4cqw]">
            {t.countdown.title}
          </h2>

          <div className="grid grid-cols-4 gap-x-[1cqw] w-full">
            {units.map((u) => (
              <div key={u.label} className="text-center">
                <motion.span
                  key={u.value}
                  initial={{ opacity: 0.55, y: 2 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="block font-cormorant font-light text-[clamp(14px,4.2cqw,23px)] leading-none text-[#4A5240] tabular-nums"
                >
                  {u.value}
                </motion.span>
                <span className="block font-marcellus text-[max(5px,1.25cqw)] uppercase tracking-[0.08em] text-[#6E7862] mt-[0.8cqw]">
                  {u.label}
                </span>
              </div>
            ))}
          </div>
          <p className="font-cormorant italic text-[max(8.5px,1.95cqw)] text-[#6E7862] mt-[1.6cqw] whitespace-nowrap">
            12 Feb 2027 · 11:00 AM IST
          </p>
        </div>
      </div>

      {/* Calendar Action Pills */}
      <div className="relative z-10 mt-[6cqw] flex flex-wrap items-center justify-center gap-3">
        <a
          href={getGoogleCalendarUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="nv-btn-cream"
        >
          <span className="nv-btn-cream-inner">{t.saveToCalendar}</span>
        </a>
        <button
          type="button"
          onClick={downloadWeddingIcs}
          className="nv-btn-sage"
        >
          <span className="nv-btn-sage-inner">{t.downloadIcs}</span>
        </button>
      </div>
    </section>
  );
}
