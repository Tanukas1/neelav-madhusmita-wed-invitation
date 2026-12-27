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
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.globalCompositeOperation = "source-over";
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#7E886F");
    grad.addColorStop(0.5, "#8E967D");
    grad.addColorStop(1, "#6C755C");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "rgba(244, 239, 230, 0.16)";
    for (let i = 0; i < 160; i++) {
      const rx = (i * 53) % canvas.width;
      const ry = (i * 97) % canvas.height;
      ctx.beginPath();
      ctx.arc(rx, ry, (i % 2) + 0.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "rgba(244, 239, 230, 0.88)";
    ctx.font = "italic 18px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("Scratch here", canvas.width / 2, canvas.height / 2 + 6);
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
    <section className="relative w-full bg-[#8A9177] leading-none text-center">
      {/* Full-bleed authentic scratch plate — NO duplicate baked-in countdown circle! */}
      <div className="relative w-full">
        <img
          src={weddingConfig.artwork.scratchFrame}
          alt="A Little Surprise — Scratch to Reveal"
          className="w-full h-auto block select-none pointer-events-none"
        />

        {/* Eyebrow + Title nestled squarely inside top ivory arch */}
        <div className="absolute top-[13%] inset-x-[22%] text-center pointer-events-none">
          <p className="font-marcellus text-[max(7.5px,2cqw)] uppercase tracking-[0.22em] text-[#8A7346]">
            A Little Surprise
          </p>
          <h2 className="font-cormorant font-light text-[clamp(20px,6.2cqw,32px)] leading-[1.08] text-[#4A5240] mt-[1cqw]">
            Scratch to Reveal
          </h2>
        </div>

        {/* Hidden couple photo + real HTML5 scratch canvas fitted cleanly inside the floral arch window */}
        <div className="absolute top-[33.8%] bottom-[17%] left-[22.6%] right-[22.6%] rounded-t-[999px] overflow-hidden bg-[#7E886F]">
          <img
            src={weddingConfig.artwork.scratchPhoto}
            alt={`${weddingConfig.couple.bride.firstName} and ${weddingConfig.couple.groom.firstName}`}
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
              className="absolute inset-0 w-full h-full cursor-pointer touch-none"
            />
          )}
        </div>
      </div>

      <div className="bg-[#8A9177] pb-[7cqw] pt-[1cqw] px-4">
        <p className="font-cormorant italic text-[max(13px,3.4cqw)] text-[#F4EFE6]">
          {revealed
            ? `${weddingConfig.couple.bride.firstName} & ${weddingConfig.couple.groom.firstName} · ${weddingConfig.wedding.displayDate}`
            : "Gently rub the window to find us"}
        </p>
        <button
          type="button"
          onClick={() => setRevealed((v) => !v)}
          className="mt-2 font-marcellus text-[max(8.5px,2.1cqw)] uppercase tracking-[0.2em] text-[#F4EFE6]/85 border-b border-[#F4EFE6]/45 pb-0.5 hover:text-white cursor-pointer"
        >
          {revealed ? "Scratch again" : "Tap to reveal"}
        </button>
      </div>
    </section>
  );
}
