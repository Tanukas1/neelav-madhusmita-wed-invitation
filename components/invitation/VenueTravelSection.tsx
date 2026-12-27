"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { weddingConfig } from "@/data/weddingConfig";

export function VenueSection() {
  return (
    <section id="venue" className="relative w-full bg-[#EFECE1] leading-none">
      {/* TOP + BOTTOM plates stacked flush — ZERO flat middle strip, ZERO seam, ZERO line mismatch! */}
      <div className="relative w-full">
        <img
          src={weddingConfig.artwork.locationTop}
          alt={`Drawing of ${weddingConfig.venue.name}`}
          className="w-full h-auto block select-none pointer-events-none"
        />
        <img
          src={weddingConfig.artwork.locationBottom}
          alt=""
          aria-hidden="true"
          className="w-full h-auto block select-none pointer-events-none"
        />

        {/* Location heading perched above the oval floral frame */}
        <div className="absolute top-[4%] inset-x-[12%] text-center pointer-events-none">
          <h2 className="nv-title text-[#4A5240]">Location</h2>
        </div>

        {/* Biya & Reception overlaid seamlessly on real textured paper between oval wreath & bottom lily garland */}
        <div className="absolute top-[63.5%] bottom-[12.5%] inset-x-[10%] z-10 flex flex-col items-center justify-start text-center text-[#4A5240]">
          <div>
            <p className="font-marcellus text-[max(7px,1.85cqw)] uppercase tracking-[0.18em] text-[#8A7346] mb-[0.7cqw]">
              BIYA (WEDDING) · 12&nbsp;FEB&nbsp;2027 · 11:00&nbsp;AM
            </p>
            <p className="font-cormorant font-normal text-[max(14px,3.8cqw)] leading-tight text-[#4A5240] mb-[0.4cqw]">
              Regal Garden, Guwahati
            </p>
            <a
              href="https://maps.google.com/?q=Regal+Garden+Guwahati+Assam"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-cormorant italic text-[max(10.5px,2.55cqw)] text-[#6E7862] border-b border-[#9A8253]/60 pb-0.5 hover:text-[#4A5240]"
            >
              Directions to Regal Garden
            </a>
          </div>

          <div
            aria-hidden="true"
            className="my-[1.8cqw] flex items-center justify-center gap-2 w-full"
          >
            <span className="block h-px w-[14%] bg-[#9A8253]/45" />
            <span className="block h-1 w-1 rotate-45 bg-[#9A8253]/80" />
            <span className="block h-px w-[14%] bg-[#9A8253]/45" />
          </div>

          <div>
            <p className="font-marcellus text-[max(7px,1.85cqw)] uppercase tracking-[0.18em] text-[#8A7346] mb-[0.7cqw]">
              RECEPTION · 12&nbsp;FEB&nbsp;2027 · 3:00&nbsp;PM
            </p>
            <p className="font-cormorant font-normal text-[max(14px,3.8cqw)] leading-tight text-[#4A5240] mb-[0.4cqw]">
              Regal Gardenia
            </p>
            <p className="font-cormorant text-[max(11px,2.7cqw)] leading-[1.3] text-[#4A5240] mb-[2.1cqw]">
              Lokhra Road, Opp. Hansha Bahini, Lokhra, Guwahati, Assam
            </p>
          </div>

          <a
            href={weddingConfig.venue.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nv-btn-sage"
          >
            <span className="nv-btn-sage-inner !py-[7px] !px-[18px] !pl-[calc(18px+0.2em)]">
              DIRECTIONS TO RECEPTION
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function DressStayTravelSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard
      ?.writeText(weddingConfig.accommodation.bookingCode)
      .catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <>
      {/* 08. DRESS CODE — Authentic Full-Bleed Fan Card Plate (ZERO phantom circle behind it!) */}
      <section
        id="dresscode"
        className="relative w-full bg-[#8A9177] leading-none text-center"
      >
        <div className="relative w-full">
          <img
            src={weddingConfig.artwork.dresscode}
            alt="Art Nouveau fan dress code card"
            className="w-full h-auto block select-none pointer-events-none"
          />

          {/* Text printed directly inside the fan card's blank cream panel */}
          <div className="absolute top-[46%] bottom-[13%] inset-x-[28%] flex flex-col items-center justify-center text-center text-[#4A5240]">
            <h2 className="font-cormorant font-light text-[clamp(20px,6.2cqw,34px)] leading-none text-[#4A5240]">
              Dress Code
            </h2>
            <span className="block w-8 h-px bg-[#9A8253]/50 my-[2.5cqw]" />

            {weddingConfig.dressCode.events.map((ev, i) => (
              <div key={ev.day} className={i > 0 ? "mt-[3.2cqw]" : ""}>
                <p className="font-marcellus text-[max(6.8px,1.65cqw)] uppercase tracking-[0.18em] text-[#8A7346] leading-snug mb-[0.6cqw]">
                  {ev.day}
                </p>
                <p className="font-cormorant font-normal text-[clamp(13.5px,3.8cqw,20px)] leading-[1.15] text-[#4A5240]">
                  {ev.attire}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="font-cormorant italic text-[max(13px,3.4cqw)] leading-[1.55] text-[#F4EFE6] max-w-[78%] mx-auto pb-[7cqw] pt-[1cqw]">
          We&apos;d love you to join us in elegant evening attire. Dress
          beautifully, feel comfortable, and come ready to celebrate.
        </p>
      </section>

      {/* 09. WHERE TO STAY — 3-part seamless sage + chandelier crest + arched cream card */}
      <section id="stay" className="relative w-full bg-[#8A9177] leading-none">
        <div className="relative w-full">
          <img
            src={weddingConfig.artwork.stayTop}
            alt=""
            aria-hidden="true"
            className="w-full h-auto block select-none pointer-events-none"
          />
          <div className="absolute bottom-[4%] inset-x-[18%] text-center">
            <h2 className="font-cormorant font-light text-[clamp(28px,9cqw,45px)] leading-[1.02] text-[#4A5240]">
              Wedding
              <br />
              Venues
            </h2>
          </div>
        </div>

        <div
          className="relative w-full bg-repeat-y bg-[length:100%_auto] px-[24cqw] py-[3cqw] text-center text-[#4A5240]"
          style={{
            backgroundImage: `url(${weddingConfig.artwork.stayTile})`,
          }}
        >
          <p className="font-cormorant font-normal text-[clamp(17px,4.9cqw,25px)] text-[#4A5240]">
            Celebrate With Us
          </p>
          <p className="font-marcellus text-[max(8px,2cqw)] uppercase tracking-[0.2em] text-[#8A7346] mt-[1cqw] leading-relaxed">
            GUWAHATI, ASSAM
          </p>

          <span className="inline-block w-1.5 h-1.5 rotate-45 bg-[#9A8253] my-[3.5cqw]" />

          <div className="space-y-[4.5cqw]">
            {weddingConfig.venuesList.map((v) => (
              <div key={v.name}>
                <p className="nv-eyebrow text-[#8A7346] mb-[1.2cqw]">{v.label}</p>
                <p className="font-cormorant text-[max(15px,3.9cqw)] font-normal text-[#4A5240]">
                  {v.name}
                </p>
                <p className="nv-body text-[#6E7862] mt-[0.8cqw] mb-[2cqw]">
                  {v.address}
                </p>
                <a
                  href={v.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-cormorant italic text-[max(12.5px,3.2cqw)] text-[#6E7862] border-b border-[#9A8253]/60 pb-0.5 hover:text-[#4A5240]"
                >
                  Open in Google Maps
                </a>
              </div>
            ))}
          </div>

          <span className="inline-block w-1.5 h-1.5 rotate-45 bg-[#9A8253] my-[4cqw]" />

          <p className="nv-eyebrow text-[#8A7346] mb-[1.5cqw]">ASSISTANCE</p>
          <p className="nv-body text-[#4A5240] mb-[3cqw]">
            {weddingConfig.accommodation.rateNote}
          </p>

          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex items-center gap-1.5 font-cormorant italic text-[max(13px,3.4cqw)] text-[#6E7862] border-b border-[#9A8253]/60 pb-0.5 hover:text-[#4A5240] mb-[5cqw] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" /> Number copied ({weddingConfig.accommodation.bookingCode})
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" /> Copy contact: {weddingConfig.accommodation.bookingCode}
              </>
            )}
          </button>

          <div>
            <a
              href={weddingConfig.venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nv-btn-sage"
            >
              <span className="nv-btn-sage-inner">VIEW ON MAP</span>
            </a>
          </div>
        </div>

        <img
          src={weddingConfig.artwork.stayBottom}
          alt=""
          aria-hidden="true"
          className="w-full h-auto block select-none pointer-events-none"
        />
      </section>

      {/* Ornamental Cameo Cartouche Divider */}
      <div className="w-full bg-[#8A9177] leading-none">
        <img
          src={weddingConfig.artwork.dividerCartouche}
          alt=""
          aria-hidden="true"
          className="w-full h-auto block select-none pointer-events-none"
        />
      </div>

      {/* 10. TRAVEL — 3-part seamless sage wall + vintage touring car */}
      <section
        id="travel"
        className="relative w-full bg-[#8A9177] leading-none"
      >
        <div className="relative w-full">
          <img
            src={weddingConfig.artwork.travelTop}
            alt="Drawing of a vintage touring car with ribbon"
            className="w-full h-auto block select-none pointer-events-none"
          />
          <div className="absolute top-[7%] inset-x-[12%] text-center">
            <p className="nv-eyebrow text-[#F4EFE6]/90 mb-[1.5cqw]">
              GETTING TO {weddingConfig.venue.city.toUpperCase()}
            </p>
            <h2 className="nv-title text-[#F4EFE6]">Travel</h2>
          </div>
        </div>

        <div
          className="relative w-full bg-repeat-y bg-[length:100%_auto] px-[15cqw] py-[4cqw] text-center text-[#F4EFE6] space-y-[5cqw]"
          style={{
            backgroundImage: `url(${weddingConfig.artwork.travelTile})`,
          }}
        >
          {weddingConfig.travel.items.map((item) => (
            <div key={item.mode}>
              <p className="nv-eyebrow text-[#F4EFE6]/85 mb-[1.5cqw]">
                {item.mode}
              </p>
              <p className="font-cormorant font-light text-[clamp(24px,7.2cqw,38px)] leading-none text-[#F4EFE6] mb-[1.2cqw]">
                {item.code}
              </p>
              <p className="font-cormorant text-[max(14px,3.6cqw)] text-[#F4EFE6]">
                {item.heading}
              </p>
              <p className="font-cormorant italic text-[max(13px,3.4cqw)] leading-[1.45] text-[#F4EFE6]/90 mt-[1cqw]">
                {item.detail}
              </p>
            </div>
          ))}

          <div className="pt-[2cqw]">
            <a
              href={weddingConfig.venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nv-btn-cream"
            >
              <span className="nv-btn-cream-inner">VIEW ON MAP</span>
            </a>
          </div>
        </div>

        <img
          src={weddingConfig.artwork.travelBottom}
          alt=""
          aria-hidden="true"
          className="w-full h-auto block select-none pointer-events-none"
        />
      </section>
    </>
  );
}
