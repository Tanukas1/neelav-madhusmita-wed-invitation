"use client";

import React from "react";
import { motion } from "framer-motion";
import { weddingConfig } from "@/data/weddingConfig";

export default function DetailsScheduleSection() {
  return (
    <section id="schedule" className="relative w-full bg-[#D1B1A2] leading-none">
      {/* TOP PLATE: Sage lily arch opening over dusty blush wallpaper */}
      <div className="relative w-full">
        <img
          src={weddingConfig.artwork.weekendTop}
          alt=""
          aria-hidden="true"
          width={1080}
          height={998}
          loading="lazy"
          decoding="async"
          className="w-full h-auto block select-none pointer-events-none nv-art-tone"
        />
        <div className="absolute bottom-[13%] inset-x-[20%] text-center">
          <h2 className="font-cormorant font-light text-[clamp(26px,8.8cqw,44px)] leading-[1.03] text-[#373E2E]">
            Wedding
            <br />
            Functions
          </h2>
          <p className="nv-eyebrow text-[#6D562C] mt-[2.2cqw]">
            {weddingConfig.wedding.weekendRange.toUpperCase()}
            <span className="block mt-0.5">GUWAHATI, ASSAM</span>
          </p>
        </div>
      </div>

      {/* SEAMLESS MIDDLE TILE: Blush wall framed by sage-green Art Nouveau arch */}
      <div className="relative w-full px-[20cqw] py-[6cqw] text-center text-[#373E2E]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-repeat-y bg-[length:100%_auto] nv-art-tone"
          style={{
            backgroundImage: `url(${weddingConfig.artwork.weekendTile})`,
          }}
        />
        <div className="relative z-10">
        {weddingConfig.schedule.map((item, idx) => (
          <React.Fragment key={item.day}>
            {idx > 0 && (
              <div className="my-[7cqw] flex justify-center">
                <span className="inline-block w-1.5 h-1.5 rotate-45 bg-[#806839]" />
              </div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
            >
              <p className="nv-eyebrow text-[#6D562C] mb-[1.5cqw]">
                {item.day.split(" · ")[0]}
              </p>
              <h3 className="font-cormorant font-light text-[clamp(22px,6.4cqw,34px)] leading-tight text-[#373E2E]">
                {item.event}
              </h3>
              <p className="font-marcellus text-[max(8px,2cqw)] uppercase tracking-[0.16em] text-[#57614C] mt-[1.5cqw]">
                {item.day.split(" · ")[1]}
              </p>
              <p className="font-cormorant italic text-[max(12.5px,3.15cqw)] text-[#57614C] mt-[0.8cqw] mb-[3cqw] leading-snug">
                {item.place}
              </p>
              <p className="nv-body text-[#373E2E] mb-[4.5cqw]">
                {item.description}
              </p>

              {/* Vertical Gold Timeline */}
              {item.timeline && (
                <div className="relative mx-auto max-w-[96%] text-left py-1">
                  <div
                    aria-hidden="true"
                    className="absolute top-2 bottom-2 left-[34%] w-px bg-[#806839]/70"
                  />
                  <div className="space-y-[4cqw]">
                    {item.timeline.map((slot) => {
                      const [timeNum, meridiem] = slot.time.split(" ");
                      return (
                        <div
                          key={slot.time + slot.title}
                          className="relative grid grid-cols-[34%_1fr] items-start"
                        >
                          <div className="pr-[3.5cqw] text-right">
                            <span className="block font-cormorant font-normal text-[clamp(16px,4.8cqw,24px)] leading-none text-[#373E2E]">
                              {timeNum}
                            </span>
                            <span className="block font-marcellus text-[max(7px,1.7cqw)] uppercase tracking-[0.14em] text-[#6D562C] mt-[0.5cqw]">
                              {meridiem}
                            </span>
                          </div>
                          <span
                            aria-hidden="true"
                            className="absolute left-[34%] top-[6px] -translate-x-1/2 h-[5px] w-[5px] rounded-full bg-[#806839]"
                          />
                          <div className="pl-[3.5cqw]">
                            <p className="font-cormorant font-normal text-[clamp(15px,4.1cqw,21px)] leading-[1.15] text-[#373E2E]">
                              {slot.title}
                            </p>
                            <p className="font-cormorant italic text-[max(12px,2.95cqw)] text-[#57614C] mt-[0.5cqw]">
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
          </React.Fragment>
        ))}
        </div>
      </div>

      {/* BOTTOM PLATE */}
      <img
        src={weddingConfig.artwork.weekendBottom}
        alt=""
        aria-hidden="true"
        width={1080}
        height={922}
        loading="lazy"
        decoding="async"
        className="w-full h-auto block select-none pointer-events-none nv-art-tone"
      />
    </section>
  );
}
