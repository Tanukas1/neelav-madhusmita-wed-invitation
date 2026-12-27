"use client";

import React, { useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { weddingConfig, type InvitationLang } from "@/data/weddingConfig";
import { CornerFlourish } from "./Ornaments";
import OpeningDoors from "./OpeningDoors";
import HeroSection from "./HeroSection";
import CountdownSection from "./CountdownSection";
import ScratchRevealSection from "./ScratchRevealSection";
import StorySection from "./StorySection";
import { VenueSection, DressStayTravelSection } from "./VenueTravelSection";
import DetailsScheduleSection from "./DetailsScheduleSection";
import GalleryMessagesSection from "./GalleryMessagesSection";
import GiftRsvpSection from "./GiftRsvpSection";
import ClosingFooter from "./ClosingFooter";

export default function WeddingInvitationApp() {
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [doorSession, setDoorSession] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const lang: InvitationLang = "EN";
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const t = weddingConfig.translations[lang];

  useEffect(() => {
    if (!doorsOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [doorsOpen]);

  const handleStartOpen = () => {};

  const handleFullyOpened = () => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setDoorsOpen(true);
  };

  const handleReplayDoors = () => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setDoorSession((s) => s + 1);
    setDoorsOpen(false);
  };

  const handleToggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.volume = 0.35;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full nv-desktop-surround flex justify-center">
        {weddingConfig.music.enabled && (
          <audio
            ref={audioRef}
            src={weddingConfig.music.url}
            loop
            preload="none"
          />
        )}

        {/* Fixed Desktop Flanking Botanical Ornaments & Vertical Editorial Labels */}
        <div className="hidden lg:flex fixed inset-y-8 left-8 xl:left-12 flex-col justify-between items-center pointer-events-none z-10 text-[#F4EFE6]/55">
          <CornerFlourish position="tl" className="!text-[#C8AE89]/55" />
          <span
            className="font-marcellus text-[10px] uppercase tracking-[0.34em]"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            {weddingConfig.couple.bride.fullName} &amp;{" "}
            {weddingConfig.couple.groom.fullName}
          </span>
          <CornerFlourish position="bl" className="!text-[#C8AE89]/55" />
        </div>

        <div className="hidden lg:flex fixed inset-y-8 right-8 xl:right-12 flex-col justify-between items-center pointer-events-none z-10 text-[#F4EFE6]/55">
          <CornerFlourish position="tr" className="!text-[#C8AE89]/55" />
          <span
            className="font-marcellus text-[10px] uppercase tracking-[0.34em]"
            style={{ writingMode: "vertical-rl" }}
          >
            {weddingConfig.wedding.displayDate} · {weddingConfig.venue.city}
          </span>
          <CornerFlourish position="br" className="!text-[#C8AE89]/55" />
        </div>

        {/* 01. CLOSED INVITATION COVER + 3D OPENING DOORS */}
        <OpeningDoors
          key={doorSession}
          isOpen={doorsOpen}
          onStartOpen={handleStartOpen}
          onFullyOpened={handleFullyOpened}
          tapLabel={t.tapToOpen}
          skipLabel={t.skipOpening}
        />

        {/* Whisper-quiet Floating Top Control (English only — NO commercial navbar!) */}
        {doorsOpen && (
          <div className="fixed top-4 right-4 md:top-6 md:right-24 z-40 flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleReplayDoors}
              className="inline-flex items-center rounded-full bg-[#F4EFE6]/88 backdrop-blur-sm border border-[#9A8253]/35 px-3.5 py-1.5 font-marcellus text-[9px] uppercase tracking-[0.16em] text-[#4A5240] hover:bg-[#6E7862] hover:text-[#F4EFE6] transition-colors shadow-sm cursor-pointer"
            >
              {t.envelope}
            </button>
          </div>
        )}

        {/* Signature Dusty-Blue Floating Audio Button (matches reference #9DB6C3, manual play/pause only!) */}
        {doorsOpen && weddingConfig.music.enabled && (
          <button
            type="button"
            onClick={handleToggleMusic}
            aria-label={isPlaying ? "Mute music" : "Play music"}
            title={isPlaying ? "Pause music" : "Play music"}
            className="fixed bottom-4 right-4 md:bottom-8 md:right-24 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#9DB6C3] text-[#334048] shadow-[0_8px_22px_-6px_rgba(32,42,48,0.48)] hover:scale-105 transition-transform cursor-pointer"
          >
            {isPlaying ? (
              <Volume2 className="h-5 w-5" />
            ) : (
              <VolumeX className="h-5 w-5" />
            )}
          </button>
        )}

        {/* ONE Continuous Seamless Illustrated Art Nouveau Wedding Invitation Folio */}
        <main className="nv-folio relative z-20 w-full md:w-[520px] lg:w-[540px] min-h-screen md:shadow-[0_40px_110px_-16px_rgba(24,28,18,0.72)] overflow-x-clip">
          {/* 02. FLORAL HERO WITH COUPLE NAMES */}
          <HeroSection lang={lang} />
          {/* 03. COUNTDOWN MEDALLION */}
          <CountdownSection lang={lang} />
          {/* 04. SCRATCH-TO-REVEAL ARCHED CARD */}
          <ScratchRevealSection />
          {/* 05. OUR STORY (3-part sage lily arch) */}
          <StorySection />
          {/* 06. LOCATION (oval frame + hand-drawn building) */}
          <VenueSection />
          {/* 07. THE WEDDING WEEKEND (blush arch + vertical gold timeline) */}
          <DetailsScheduleSection />
          {/* 08. DRESS CODE FAN · 09. WHERE TO STAY · 10. TRAVEL */}
          <DressStayTravelSection />
          {/* 11. FAQ (dusty-pink lily arch) */}
          <GalleryMessagesSection />
          {/* 12. WEDDING GIFT ENVELOPE & 13. RSVP ENVELOPE */}
          <GiftRsvpSection />
          {/* 14. FINAL CLOSING MEDALLION */}
          <ClosingFooter onReplayDoors={handleReplayDoors} />
        </main>
      </div>
    </MotionConfig>
  );
}
