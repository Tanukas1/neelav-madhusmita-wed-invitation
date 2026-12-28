"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { weddingConfig } from "@/data/weddingConfig";

export function VenueSection() {
  return (
    <section id="venue" className="relative w-full bg-[#E8E1D2] leading-none">
      {/* TOP + BOTTOM plates stacked flush — ZERO flat middle strip, ZERO seam, ZERO line mismatch! */}
      <div className="relative w-full">
        <img
          src={weddingConfig.artwork.locationTop}
          alt={`Drawing of ${weddingConfig.venue.name}`}
          width={1080}
          height={1421}
          loading="lazy"
          decoding="async"
          className="w-full h-auto block select-none pointer-events-none nv-art-tone"
        />
        <img
          src={weddingConfig.artwork.locationBottom}
          alt=""
          aria-hidden="true"
          width={1080}
          height={499}
          loading="lazy"
          decoding="async"
          className="w-full h-auto block select-none pointer-events-none nv-art-tone"
        />

        {/* Location heading perched above the oval floral frame */}
        <div className="absolute top-[4%] inset-x-[12%] text-center pointer-events-none">
          <h2 className="nv-title text-[#373E2E]">Location</h2>
        </div>

        {/* Original Art Nouveau botanical floral arch + diyas + rings replacing the building inside the oval wreath */}
        <div className="pointer-events-none absolute top-[15.2%] bottom-[44.4%] left-[22.2%] right-[22.2%] z-10 overflow-hidden rounded-[50%] border border-[#806839]/70 shadow-[inset_0_2px_10px_rgba(55,62,46,0.22)]">
          <img
            src="/assets/images/location/botanical-arch.svg"
            alt="Botanical floral wedding arch with lilies, doves, wedding rings, and brass diyas"
            width={360}
            height={460}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center scale-[1.06] block select-none nv-art-tone"
          />
        </div>

        {/* Biya & Reception overlaid seamlessly on real textured paper between oval wreath & bottom lily garland */}
        <div className="absolute top-[63.5%] bottom-[12.5%] inset-x-[10%] z-10 flex flex-col items-center justify-start text-center text-[#373E2E]">
          <div>
            <p className="font-marcellus text-[max(7px,1.85cqw)] uppercase tracking-[0.18em] text-[#6D562C] mb-[0.7cqw]">
              BIYA (WEDDING) · 12&nbsp;FEB&nbsp;2027 · 11:00&nbsp;AM
            </p>
            <p className="font-cormorant font-normal text-[max(14px,3.8cqw)] leading-tight text-[#373E2E] mb-[0.4cqw]">
              Regal Gardenia, Guwahati
            </p>
            <a
              href={weddingConfig.venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-cormorant italic text-[max(10.5px,2.55cqw)] text-[#57614C] border-b border-[#806839]/70 pb-0.5 hover:text-[#373E2E]"
            >
              Directions to Regal Gardenia
            </a>
          </div>

          <div
            aria-hidden="true"
            className="my-[1.8cqw] flex items-center justify-center gap-2 w-full"
          >
            <span className="block h-px w-[14%] bg-[#806839]/60" />
            <span className="block h-1 w-1 rotate-45 bg-[#806839]/90" />
            <span className="block h-px w-[14%] bg-[#806839]/60" />
          </div>

          <div>
            <p className="font-marcellus text-[max(7px,1.85cqw)] uppercase tracking-[0.18em] text-[#6D562C] mb-[0.7cqw]">
              RECEPTION · 12&nbsp;FEB&nbsp;2027 · 3:00&nbsp;PM
            </p>
            <p className="font-cormorant font-normal text-[max(14px,3.8cqw)] leading-tight text-[#373E2E] mb-[0.4cqw]">
              Regal Gardenia
            </p>
            <p className="font-cormorant text-[max(11px,2.7cqw)] leading-[1.3] text-[#373E2E] mb-[2.1cqw]">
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
      {/* 07. WHERE TO STAY — 3-part seamless sage + chandelier crest + arched cream card */}
      <section id="stay" className="relative w-full bg-[#777F64] leading-none">
        <div className="relative w-full">
          <img
            src={weddingConfig.artwork.stayTop}
            alt=""
            aria-hidden="true"
            width={1080}
            height={1025}
            loading="lazy"
            decoding="async"
            className="w-full h-auto block select-none pointer-events-none nv-art-tone"
          />
          <div className="absolute bottom-[16%] inset-x-[18%] text-center pointer-events-none">
            <h2 className="font-cormorant font-light text-[clamp(28px,9cqw,45px)] leading-[1.02] text-[#373E2E]">
              Wedding
              <br />
              Venues
            </h2>
          </div>
        </div>

        <div className="relative w-full -mt-[12%] px-[24cqw] pt-[2cqw] pb-[1cqw] text-center text-[#373E2E] z-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-repeat-y bg-[length:100%_auto] nv-art-tone"
            style={{
              backgroundImage: `url(${weddingConfig.artwork.stayTile})`,
            }}
          />
          <div className="relative z-10">
          <p className="font-cormorant font-normal text-[clamp(17px,4.9cqw,25px)] text-[#373E2E]">
            Celebrate With Us
          </p>
          <p className="font-marcellus text-[max(8px,2cqw)] uppercase tracking-[0.2em] text-[#6D562C] mt-[1cqw] leading-relaxed">
            GUWAHATI, ASSAM
          </p>

          <span className="inline-block w-1.5 h-1.5 rotate-45 bg-[#806839] my-[3.5cqw]" />

          <div className="space-y-[4.5cqw]">
            {weddingConfig.venuesList.map((v) => (
              <div key={v.label}>
                <p className="nv-eyebrow text-[#6D562C] mb-[1.2cqw]">{v.label}</p>
                <p className="font-cormorant text-[max(15px,3.9cqw)] font-normal text-[#373E2E]">
                  {v.name}
                </p>
                <p className="nv-body text-[#57614C] mt-[0.8cqw] mb-[2cqw]">
                  {v.address}
                </p>
                <a
                  href={v.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-cormorant italic text-[max(12.5px,3.2cqw)] text-[#57614C] border-b border-[#806839]/70 pb-0.5 hover:text-[#373E2E]"
                >
                  Open in Google Maps
                </a>
              </div>
            ))}
          </div>

          <div className="relative z-10 mt-[4.5cqw] -mb-[54%] pb-0">
            <span className="inline-block w-1.5 h-1.5 rotate-45 bg-[#806839] mb-[3.5cqw]" />

            <p className="nv-eyebrow text-[#6D562C] mb-[1.5cqw]">ASSISTANCE</p>
            <p className="nv-body text-[#373E2E] mb-[3cqw]">
              {weddingConfig.accommodation.rateNote}
            </p>

            {weddingConfig.accommodation.bookingCode && (
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 font-cormorant italic text-[max(13px,3.4cqw)] text-[#57614C] border-b border-[#806839]/70 pb-0.5 hover:text-[#373E2E] mb-[4.5cqw] cursor-pointer"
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
            )}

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
          </div>
        </div>

        <img
          src={weddingConfig.artwork.stayBottom}
          alt=""
          aria-hidden="true"
          width={1080}
          height={895}
          loading="lazy"
          decoding="async"
          className="w-full h-auto block select-none pointer-events-none nv-art-tone"
        />
      </section>

      {/* Compact Family Details framed in authentic nv-story-top / nv-story-bottom lily arch */}
      <section
        id="family"
        className="relative w-full bg-[#777F64] leading-none text-center"
      >
        {/* TOP PLATE: Sage lily arch opening */}
        <div className="relative w-full">
          <img
            src={weddingConfig.artwork.storyTop}
            alt=""
            aria-hidden="true"
            width={1080}
            height={960}
            loading="lazy"
            decoding="async"
            className="w-full h-auto block select-none pointer-events-none nv-art-tone"
          />
          <div className="absolute bottom-[4%] inset-x-[16%] text-center pointer-events-none">
            <p className="nv-eyebrow text-[#F4EFE6]/90 mb-[1.2cqw]">
              FAMILY DETAILS
            </p>
            <h2 className="nv-title text-[#F4EFE6]">Our Families</h2>
          </div>
        </div>

        {/* SEAMLESS MIDDLE: Exact Family Details inside continuous bordered sage wall */}
        <div className="relative w-full px-[15cqw] py-[4.5cqw] text-center text-[#F4EFE6]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-repeat-y bg-[length:100%_auto] nv-art-tone"
            style={{
              backgroundImage: `url(${weddingConfig.artwork.storyTile})`,
            }}
          />
          <div className="relative z-10 space-y-[4.5cqw]">
            <div>
              <p className="nv-eyebrow text-[#F4EFE6]/80 mb-[1.2cqw]">
                Bride&apos;s Family
              </p>
              <p className="font-cormorant font-normal text-[max(15.5px,4cqw)] leading-snug text-[#F4EFE6]">
                {weddingConfig.couple.bride.fullName}
              </p>
              <p className="font-cormorant italic text-[max(13px,3.3cqw)] leading-snug text-[#F4EFE6]/90 mt-0.5">
                D/o {weddingConfig.couple.bride.father} &amp;{" "}
                {weddingConfig.couple.bride.mother}
              </p>
              <p className="font-cormorant text-[max(12px,3.05cqw)] leading-snug text-[#F4EFE6]/85 mt-0.5">
                {weddingConfig.couple.bride.address}
              </p>
              <p className="font-cormorant italic text-[max(12.5px,3.15cqw)] text-[#F4EFE6]/85 mt-0.5">
                Sister: {weddingConfig.couple.bride.sister}
              </p>
            </div>

            <div
              aria-hidden="true"
              className="flex items-center justify-center gap-2.5"
            >
              <span className="block h-px w-[18%] bg-[#F4EFE6]/35" />
              <span className="block h-1.5 w-1.5 rotate-45 bg-[#F4EFE6]/75" />
              <span className="block h-px w-[18%] bg-[#F4EFE6]/35" />
            </div>

            <div>
              <p className="nv-eyebrow text-[#F4EFE6]/80 mb-[1.2cqw]">
                Groom&apos;s Family
              </p>
              <p className="font-cormorant font-normal text-[max(15.5px,4cqw)] leading-snug text-[#F4EFE6]">
                {weddingConfig.couple.groom.fullName}
              </p>
              <p className="font-cormorant italic text-[max(13px,3.3cqw)] leading-snug text-[#F4EFE6]/90 mt-0.5">
                S/o {weddingConfig.couple.groom.father} &amp;{" "}
                {weddingConfig.couple.groom.mother}
              </p>
              <p className="font-cormorant text-[max(12px,3.05cqw)] leading-snug text-[#F4EFE6]/85 mt-0.5">
                {weddingConfig.couple.groom.address}
              </p>
              <p className="font-cormorant italic text-[max(12.5px,3.15cqw)] text-[#F4EFE6]/85 mt-0.5">
                Sister: {weddingConfig.couple.groom.sister}
              </p>
              {weddingConfig.couple.groom.phone && (
                <p className="font-marcellus text-[max(9px,2.2cqw)] tracking-[0.16em] text-[#F4EFE6]/92 mt-1.5">
                  Ph: {weddingConfig.couple.groom.phone}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* BOTTOM PLATE: Ornate symmetrical white lilies */}
        <img
          src={weddingConfig.artwork.storyBottom}
          alt=""
          aria-hidden="true"
          width={1080}
          height={960}
          loading="lazy"
          decoding="async"
          className="w-full h-auto block select-none pointer-events-none nv-art-tone"
        />
      </section>

      {/* Ornamental Cameo Cartouche Divider */}
      <div className="w-full bg-[#777F64] leading-none">
        <img
          src={weddingConfig.artwork.dividerCartouche}
          alt=""
          aria-hidden="true"
          width={1440}
          height={242}
          loading="lazy"
          decoding="async"
          className="w-full h-auto block select-none pointer-events-none nv-art-tone"
        />
      </div>

      {/* 10. TRAVEL — 3-part seamless sage wall + vintage touring car */}
      <section
        id="travel"
        className="relative w-full bg-[#777F64] leading-none"
      >
        <div className="relative w-full">
          <img
            src={weddingConfig.artwork.travelTop}
            alt="Drawing of a vintage touring car with ribbon"
            width={1080}
            height={1080}
            loading="lazy"
            decoding="async"
            className="w-full h-auto block select-none pointer-events-none nv-art-tone"
          />
          <div className="absolute top-[7%] inset-x-[12%] text-center">
            <p className="nv-eyebrow text-[#F4EFE6]/92 mb-[1.5cqw]">
              GETTING TO {weddingConfig.venue.city.toUpperCase()}
            </p>
            <h2 className="nv-title text-[#F4EFE6]">Travel</h2>
          </div>
        </div>

        <div className="relative w-full px-[15cqw] py-[4cqw] text-center text-[#F4EFE6]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-repeat-y bg-[length:100%_auto] nv-art-tone"
            style={{
              backgroundImage: `url(${weddingConfig.artwork.travelTile})`,
            }}
          />
          <div className="relative z-10 space-y-[5cqw]">
          {weddingConfig.travel.items.map((item) => (
            <div key={item.mode}>
              <p className="nv-eyebrow text-[#F4EFE6]/90 mb-[1.5cqw]">
                {item.mode}
              </p>
              <p className="font-cormorant font-light text-[clamp(24px,7.2cqw,38px)] leading-none text-[#F4EFE6] mb-[1.2cqw]">
                {item.code}
              </p>
              <p className="font-cormorant text-[max(14px,3.6cqw)] text-[#F4EFE6]">
                {item.heading}
              </p>
              <p className="font-cormorant italic text-[max(13px,3.4cqw)] leading-[1.45] text-[#F4EFE6]/92 mt-[1cqw]">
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
        </div>

        <img
          src={weddingConfig.artwork.travelBottom}
          alt=""
          aria-hidden="true"
          width={1080}
          height={840}
          loading="lazy"
          decoding="async"
          className="w-full h-auto block select-none pointer-events-none nv-art-tone"
        />
      </section>
    </>
  );
}
