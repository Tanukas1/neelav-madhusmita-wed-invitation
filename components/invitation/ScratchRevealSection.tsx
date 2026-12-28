"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { weddingConfig } from "@/data/weddingConfig";

export default function ScratchRevealSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scratchingRef = useRef(false);
  const [revealed, setRevealed] = useState(false);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    ctx.globalCompositeOperation = "source-over";
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, "#656F57");
    grad.addColorStop(0.5, "#6E785F");
    grad.addColorStop(1, "#606A52");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  useEffect(() => {
    if (!revealed) paintFoil();
  }, [revealed, paintFoil]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    const step = 48;
    for (let i = 3; i < data.length; i += step) {
      if (data[i] === 0) cleared++;
    }
    if (cleared / (data.length / step) > 0.4) {
      setRevealed(true);
    }
  };

  return (
    <section className="relative w-full bg-[#777F64] leading-none text-center">
      {/* Full-bleed authentic scratch plate — NO duplicate baked-in countdown circle! */}
      <div className="relative w-full">
        <img
          src={weddingConfig.artwork.scratchFrame}
          alt="A Little Surprise — Scratch to Reveal"
          width={1080}
          height={1440}
          loading="lazy"
          decoding="async"
          className="w-full h-auto block select-none pointer-events-none nv-art-tone"
        />

        {/* Eyebrow + Title nestled squarely inside top ivory arch */}
        <div className="absolute top-[13%] inset-x-[22%] text-center pointer-events-none">
          <p className="font-marcellus text-[max(7.5px,2cqw)] uppercase tracking-[0.22em] text-[#6D562C]">
            A Little Surprise
          </p>
          <h2 className="font-cormorant font-light text-[clamp(20px,6.2cqw,32px)] leading-[1.08] text-[#373E2E] mt-[1cqw]">
            Scratch to Reveal
          </h2>
        </div>

        {/* Hidden couple photo + real HTML5 scratch canvas fitted cleanly inside the continuous dusty-rose lily arch */}
        <div className="absolute top-[37.0%] bottom-[24.2%] left-[29.2%] right-[29.2%] rounded-t-[999px] overflow-hidden bg-[#69735B] shadow-[inset_0_7px_16px_rgba(32,38,24,0.48)]">
          <img
            src={weddingConfig.artwork.scratchPhoto}
            alt={`${weddingConfig.couple.bride.firstName} and ${weddingConfig.couple.groom.firstName}`}
            width={660}
            height={880}
            loading="lazy"
            decoding="async"
            className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
              revealed ? "scale-[1.03]" : "scale-100"
            }`}
          />
          {!revealed && (
            <canvas
              ref={canvasRef}
              width={240}
              height={320}
              onMouseDown={(e) => {
                scratchingRef.current = true;
                scratchAt(e.clientX, e.clientY);
              }}
              onMouseMove={(e) => {
                if (scratchingRef.current) scratchAt(e.clientX, e.clientY);
              }}
              onMouseUp={() => {
                scratchingRef.current = false;
              }}
              onMouseLeave={() => {
                scratchingRef.current = false;
              }}
              onTouchStart={(e) => {
                scratchingRef.current = true;
                const t = e.touches[0];
                if (t) scratchAt(t.clientX, t.clientY);
              }}
              onTouchMove={(e) => {
                if (!scratchingRef.current) return;
                const t = e.touches[0];
                if (t) scratchAt(t.clientX, t.clientY);
              }}
              onTouchEnd={() => {
                scratchingRef.current = false;
              }}
              className="absolute inset-0 w-full h-full cursor-pointer touch-pan-y"
            />
          )}
          {/* Inner matte recessed paper shadow on top of foil & photo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-t-[999px] shadow-[inset_0_6px_14px_rgba(36,42,28,0.36)]"
          />
        </div>
        {/* Subtle caption & toggle placed directly on the textured sage border below the embossed card — ZERO flat seam band */}
        <div className="absolute bottom-[1.2%] inset-x-0 px-4 text-center z-20">
          <p className="font-cormorant italic text-[max(12px,3.1cqw)] leading-tight text-[#F4EFE6]">
            {revealed
              ? `${weddingConfig.couple.bride.firstName} & ${weddingConfig.couple.groom.firstName} · ${weddingConfig.wedding.displayDate}`
              : "Gently rub the window to find us"}
          </p>
          <button
            type="button"
            onClick={() => setRevealed((v) => !v)}
            className="mt-1 font-marcellus text-[max(8px,1.95cqw)] uppercase tracking-[0.2em] text-[#F4EFE6]/90 border-b border-[#F4EFE6]/45 pb-0.5 hover:text-white cursor-pointer"
          >
            {revealed ? "Scratch again" : "Tap to reveal"}
          </button>
        </div>
      </div>
    </section>
  );
}
