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
      className="relative w-full bg-[#8A9177] leading-none text-center overflow-hidden"
    >
      {/* Authentic full-bleed Art Nouveau sage plate with double-gold circular medallion & corner flourishes */}
      <div className="relative w-full">
        <img
          src={weddingConfig.artwork.countdownBg}
          alt="Art Nouveau floral lily countdown medallion"
          className="w-full h-auto block select-none pointer-events-none"
        />

        {/* Upright live countdown typography centered cleanly inside the inner medallion circle */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-[27%] pb-[3.5cqw] pointer-events-none">
          <p className="font-marcellus text-[max(7.5px,1.95cqw)] uppercase tracking-[0.2em] text-[#8A7346] mb-[1.6cqw]">
            {t.countdown.eyebrow}
          </p>
          <h2 className="font-cormorant font-light text-[clamp(26px,8.2cqw,44px)] leading-none text-[#4A5240] mb-[4.4cqw]">
            {t.countdown.title}
          </h2>

          <div className="flex items-start justify-center gap-[3.6cqw] w-full">
            {units.map((u) => (
              <div key={u.label} className="text-center shrink-0">
                <motion.span
                  key={u.value}
                  initial={{ opacity: 0.65, y: 2 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="block font-cormorant font-light text-[clamp(18px,6cqw,32px)] leading-none text-[#4A5240] tabular-nums"
                >
                  {u.value}
                </motion.span>
                <span className="block font-marcellus text-[max(5.5px,1.45cqw)] uppercase tracking-[0.07em] text-[#6E7862] mt-[1.4cqw]">
                  {u.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
