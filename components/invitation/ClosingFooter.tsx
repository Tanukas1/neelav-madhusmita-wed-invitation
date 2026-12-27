"use client";

import React from "react";
import { weddingConfig } from "@/data/weddingConfig";

export default function ClosingFooter({
  onReplayDoors,
}: {
  onReplayDoors: () => void;
}) {
  return (
    <footer className="relative w-full bg-[#8A9177] leading-none overflow-hidden">
      <div className="relative w-full">
        <img
          src={weddingConfig.artwork.footer}
          alt=""
          aria-hidden="true"
          className="w-full h-auto block select-none pointer-events-none"
        />

        {/* Text positioned DIRECTLY inside nv-footer's existing baked-in circular cream medallion (ZERO double circle!) */}
        <div className="absolute top-[16%] inset-x-[12%] text-center pointer-events-none">
          <p className="font-cormorant text-[max(14px,4.1cqw)] leading-[1.35] text-[#F4EFE6]">
            We can&apos;t wait to celebrate
            <br />
            these moments with you.
          </p>
        </div>

        <div className="absolute top-[33%] bottom-[29%] inset-x-[27%] flex flex-col items-center justify-center text-center text-[#4A5240] pointer-events-none">
          <span className="font-cormorant italic text-[max(10px,2.7cqw)] text-[#6E7862] mb-[1cqw]">
            With love,
          </span>
          <span className="font-cormorant font-light text-[clamp(22px,6.8cqw,38px)] leading-[1.02]">
            {weddingConfig.couple.groom.firstName}
          </span>
          <span className="font-cormorant italic text-[max(12px,3.2cqw)] text-[#9A8253] my-[0.5cqw]">
            &amp;
          </span>
          <span className="font-cormorant font-light text-[clamp(22px,6.8cqw,38px)] leading-[1.02]">
            {weddingConfig.couple.bride.firstName}
          </span>
          <span className="font-marcellus text-[max(7.5px,2cqw)] uppercase tracking-[0.22em] text-[#6E7862] mt-[2cqw]">
            {weddingConfig.wedding.displayDate.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Subtle Replay Control & Design Credit below the curved lily wreath */}
      <div className="bg-[#8A9177] py-[4cqw] text-center space-y-[2.2cqw]">
        <button
          type="button"
          onClick={onReplayDoors}
          className="font-cormorant text-[max(11px,2.8cqw)] text-[#F4EFE6]/90 border-b border-[#F4EFE6]/45 pb-0.5 hover:text-white cursor-pointer"
        >
          Open invitation doors again
        </button>
        <p className="font-cormorant text-[max(10.5px,2.6cqw)] tracking-[0.04em] text-[#F4EFE6]/80">
          Design by{" "}
          <a
            href="https://www.instagram.com/ishqandinvites?dmpr=MXhxcWFkZGNiZ2N5OQ=="
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-[#F4EFE6]/40 hover:text-white transition-colors"
          >
            @ishqandinvites
          </a>
        </p>
      </div>
    </footer>
  );
}
