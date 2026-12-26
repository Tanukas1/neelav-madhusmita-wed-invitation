"use client";

import React from "react";
import { motion } from "framer-motion";
import { weddingConfig } from "@/data/weddingConfig";

export default function DetailsScheduleSection() {
  const [friday, saturday, sunday] = weddingConfig.schedule;

  return (
    <section id="schedule" className="relative w-full bg-[#DEC5BA] leading-none">
      {/* TOP PLATE: Sage lily arch opening over dusty blush wallpaper */}
      <div className="relative w-full">
        <img
          src={weddingConfig.artwork.weekendTop}
          alt=""
          aria-hidden="true"
          className="w-full h-auto block select-none pointer-events-none"
        />
        <div className="absolute bottom-[13%] inset-x-[20%] text-center">
          <h2 className="font-cormorant font-light text-[clamp(26px,9cqw,46px)] leading-[1.03] text-[#4A5240]">
            The Wedding
            <br />
            Weekend
          </h2>
          <p className="nv-eyebrow text-[#8A7346] mt-[2.2cqw]">
            {weddingConfig.wedding.weekendRange.toUpperCase()} ·{" "}
            {weddingConfig.venue.city.toUpperCase()}
          </p>
        </div>
      </div>

      {/* SEAMLESS MIDDLE TILE: Blush wall framed by sage-green Art Nouveau arch */}
      <div
        className="relative w-full bg-repeat-y bg-[length:100%_auto] px-[20cqw] py-[6cqw] text-center text-[#4A5240]"
        style={{
          backgroundImage: `url(${weddingConfig.artwork.weekendTile})`,
        }}
      >
        {/* FRIDAY */}
        {friday && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
          >
            <p className="nv-eyebrow text-[#8A7346] mb-[1.5cqw]">
              {friday.day.split(" · ")[0]}
            </p>
            <h3 className="font-cormorant font-light text-[clamp(22px,6.4cqw,34px)] leading-tight text-[#4A5240]">
              {friday.event}
            </h3>
            <p className="font-marcellus text-[max(8.5px,2.1cqw)] uppercase tracking-[0.18em] text-[#6E7862] mt-[1.5cqw]">
              {friday.day.split(" · ")[1]} · {friday.time}
            </p>
            <p className="font-cormorant italic text-[max(13px,3.3cqw)] text-[#6E7862] mt-[0.8cqw] mb-[3cqw]">
              {friday.place}
            </p>
            <p className="nv-body text-[#4A5240]">{friday.description}</p>
          </motion.div>
        )}

        <div className="my-[7cqw] flex justify-center">
          <span className="inline-block w-1.5 h-1.5 rotate-45 bg-[#9A8253]" />
        </div>

        {/* SATURDAY + EXACT VERTICAL GOLD TIMELINE (matches steps/1142/media_0.png) */}
        {saturday && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
          >
            <p className="nv-eyebrow text-[#8A7346] mb-[1.5cqw]">
              {saturday.day.split(" · ")[0]}
            </p>
            <h3 className="font-cormorant font-light text-[clamp(22px,6.4cqw,34px)] leading-tight text-[#4A5240]">
              {saturday.event}
            </h3>
            <p className="font-marcellus text-[max(8.5px,2.1cqw)] uppercase tracking-[0.18em] text-[#6E7862] mt-[1.5cqw]">
              {saturday.day.split(" · ")[1]} · {saturday.time}
            </p>
            <p className="font-cormorant italic text-[max(13px,3.3cqw)] text-[#6E7862] mt-[0.8cqw] mb-[3cqw]">
              {saturday.place}
            </p>
            <p className="nv-body text-[#4A5240] mb-[6cqw]">
              {saturday.description}
            </p>

            {/* Vertical Gold Timeline */}
            {saturday.timeline && (
              <div className="relative mx-auto max-w-[92%] text-left py-1">
                <div
                  aria-hidden="true"
                  className="absolute top-2 bottom-2 left-[31%] w-px bg-[#9A8253]/55"
                />
                <div className="space-y-[5cqw]">
                  {saturday.timeline.map((slot) => {
                    const [timeNum, meridiem] = slot.time.split(" ");
                    return (
                      <div
                        key={slot.time}
                        className="relative grid grid-cols-[31%_1fr] items-start"
                      >
                        <div className="pr-[4cqw] text-right">
                          <span className="block font-cormorant font-normal text-[clamp(18px,5.2cqw,26px)] leading-none text-[#4A5240]">
                            {timeNum}
                          </span>
                          <span className="block font-marcellus text-[max(7.5px,1.8cqw)] uppercase tracking-[0.14em] text-[#8A7346] mt-[0.6cqw]">
                            {meridiem}
                          </span>
                        </div>
                        <span
                          aria-hidden="true"
                          className="absolute left-[31%] top-[6px] -translate-x-1/2 h-[5px] w-[5px] rounded-full bg-[#9A8253]"
                        />
                        <div className="pl-[4cqw]">
                          <p className="font-cormorant font-normal text-[clamp(15px,4.1cqw,21px)] leading-[1.15] text-[#4A5240] lowercase">
                            {slot.title}
                          </p>
                          <p className="font-cormorant italic text-[max(12px,3cqw)] text-[#6E7862] mt-[0.6cqw]">
                            {slot.detail}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        )}

        <div className="my-[7cqw] flex justify-center">
          <span className="inline-block w-1.5 h-1.5 rotate-45 bg-[#9A8253]" />
        </div>

        {/* SUNDAY */}
        {sunday && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
          >
            <p className="nv-eyebrow text-[#8A7346] mb-[1.5cqw]">
              {sunday.day.split(" · ")[0]}
            </p>
            <h3 className="font-cormorant font-light text-[clamp(22px,6.4cqw,34px)] leading-tight text-[#4A5240]">
              {sunday.event}
            </h3>
            <p className="font-marcellus text-[max(8.5px,2.1cqw)] uppercase tracking-[0.18em] text-[#6E7862] mt-[1.5cqw]">
              {sunday.day.split(" · ")[1]} · {sunday.time}
            </p>
            <p className="font-cormorant italic text-[max(13px,3.3cqw)] text-[#6E7862] mt-[0.8cqw] mb-[3cqw]">
              {sunday.place}
            </p>
            <p className="nv-body text-[#4A5240]">{sunday.description}</p>
          </motion.div>
        )}
      </div>

      {/* BOTTOM PLATE */}
      <img
        src={weddingConfig.artwork.weekendBottom}
        alt=""
        aria-hidden="true"
        className="w-full h-auto block select-none pointer-events-none"
      />
    </section>
  );
}
