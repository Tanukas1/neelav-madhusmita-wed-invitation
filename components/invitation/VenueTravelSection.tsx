"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { weddingConfig } from "@/data/weddingConfig";

export function VenueSection() {
  return (
    <section id="venue" className="relative w-full bg-[#F4EFE6] leading-none">
      {/* TOP PLATE: Location arch + dusty-pink floral oval wreath + hand-drawn building */}
      <div className="relative w-full">
        <img
          src={weddingConfig.artwork.locationTop}
          alt={`Drawing of ${weddingConfig.venue.name}`}
          className="w-full h-auto block select-none pointer-events-none"
        />
        <div className="absolute top-[5%] inset-x-[12%] text-center">
          <h2 className="nv-title text-[#4A5240]">Location</h2>
        </div>
      </div>

      {/* SEAMLESS CREAM MIDDLE: Double vertical gold + sage borders */}
      <div className="nv-cream-side-lines px-[13cqw] pt-[2cqw] pb-[6cqw] text-center text-[#4A5240]">
        <p className="nv-eyebrow text-[#8A7346] mb-[3.5cqw]">
          {weddingConfig.venue.name.toUpperCase()} ·{" "}
          {weddingConfig.venue.city.toUpperCase()}
        </p>

        <p className="nv-body text-[#4A5240] mb-[3.5cqw]">
          {weddingConfig.venue.description}
        </p>
        <p className="nv-body text-[#6E7862] italic mb-[6cqw]">
          {weddingConfig.venue.arrivalTip}
        </p>

        <a
          href={weddingConfig.venue.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="nv-btn-sage"
        >
          <span className="nv-btn-sage-inner">GET DIRECTIONS</span>
        </a>
      </div>

      {/* BOTTOM PLATE: Horizontal lily garland */}
      <img
        src={weddingConfig.artwork.locationBottom}
        alt=""
        aria-hidden="true"
        className="w-full h-auto block select-none pointer-events-none"
      />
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
              <div key={ev.day} className={i > 0 ? "mt-[2.8cqw]" : ""}>
                <p className="font-marcellus text-[max(7px,1.85cqw)] uppercase tracking-[0.2em] text-[#8A7346]">
                  {ev.day}
                </p>
                <p className="font-cormorant font-normal text-[clamp(14px,4.2cqw,22px)] leading-tight text-[#4A5240] mt-[0.5cqw]">
                  {ev.attire}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="font-cormorant italic text-[max(13px,3.4cqw)] leading-[1.55] text-[#F4EFE6] max-w-[78%] mx-auto pb-[7cqw] pt-[1cqw]">
          Join us in vibrant festive attire for Mehendi &amp; Sangeet, and
          traditional Assamese or elegant formal wear for Juron, Biya &amp;
          Reception.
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
            <h2 className="font-cormorant font-light text-[clamp(28px,9.2cqw,46px)] leading-[1.02] text-[#4A5240]">
              Where
              <br />
              to Stay
            </h2>
          </div>
        </div>

        <div
          className="relative w-full bg-repeat-y bg-[length:100%_auto] px-[24cqw] py-[3cqw] text-center text-[#4A5240]"
          style={{
            backgroundImage: `url(${weddingConfig.artwork.stayTile})`,
          }}
        >
          <p className="font-cormorant font-normal text-[clamp(18px,5.2cqw,26px)] text-[#4A5240]">
            {weddingConfig.accommodation.hotelName}
          </p>
          <p className="font-marcellus text-[max(8px,2.1cqw)] uppercase tracking-[0.2em] text-[#8A7346] mt-[1cqw] leading-relaxed">
            {weddingConfig.accommodation.area.toUpperCase()}
          </p>

          <span className="inline-block w-1.5 h-1.5 rotate-45 bg-[#9A8253] my-[4cqw]" />

          <p className="nv-eyebrow text-[#8A7346] mb-[2cqw]">EVENT VENUES</p>
          <p className="nv-body text-[#4A5240] mb-[4.5cqw]">
            <strong>Feb 10 (Mehendi &amp; Sangeet):</strong> The Hotel Kalyaniz,
            Hengrabari Rd, Nayanpur, Guwahati 781006.
            <br />
            <br />
            <strong>Feb 11 (Juron):</strong> The Residency Tourist Resort, GS Rd,
            Behind SBI, Dispur, Sarumontoria, Guwahati 781036.
            <br />
            <br />
            <strong>Feb 12 (Biya &amp; Reception):</strong> Regal Garden &amp;
            Regal Gardenia, Lokhra Rd, Opposite Hansha Bahini, Guwahati.
          </p>

          <span className="inline-block w-1.5 h-1.5 rotate-45 bg-[#9A8253] mb-[3.5cqw]" />

          <p className="nv-eyebrow text-[#8A7346] mb-[2cqw]">ASSISTANCE</p>
          <p className="nv-body text-[#4A5240] mb-[3.5cqw]">
            {weddingConfig.accommodation.rateNote}
          </p>

          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex items-center gap-1.5 font-cormorant italic text-[max(13px,3.4cqw)] text-[#6E7862] border-b border-[#9A8253]/60 pb-0.5 hover:text-[#4A5240] mb-[5cqw] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" /> Number copied (
                {weddingConfig.accommodation.bookingCode})
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" /> Copy contact number
              </>
            )}
          </button>

          <p className="nv-eyebrow text-[#8A7346] mb-[2cqw]">WITH WARMTH</p>
          <p className="nv-body text-[#4A5240] italic mb-[5cqw]">
            We eagerly await your blessings and presence across all three
            joyous days in Guwahati.
          </p>

          <a
            href={weddingConfig.venue.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nv-btn-sage"
          >
            <span className="nv-btn-sage-inner">VIEW ON MAP</span>
          </a>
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
