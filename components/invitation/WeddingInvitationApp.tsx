"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { weddingConfig, type InvitationLang } from "@/data/weddingConfig";
import { CornerFlourish } from "./Ornaments";
import OpeningDoors from "./OpeningDoors";
import HeroSection from "./HeroSection";
import CountdownSection from "./CountdownSection";
import ScratchRevealSection from "./ScratchRevealSection";
import { VenueSection, DressStayTravelSection } from "./VenueTravelSection";
import DetailsScheduleSection from "./DetailsScheduleSection";
import GalleryMessagesSection from "./GalleryMessagesSection";
import GiftRsvpSection from "./GiftRsvpSection";
import ClosingFooter from "./ClosingFooter";

const AUTO_SCROLL_SPEED_PX_PER_SEC = 58;
const NEXT_RESUME_DELAY_MS = 850;

export default function WeddingInvitationApp() {
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [doorSession, setDoorSession] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoSlide, setAutoSlide] = useState(false);
  const lang: InvitationLang = "EN";
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number | null>(null);
  const virtualYRef = useRef(0);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isResumingAfterNavRef = useRef(false);

  const t = weddingConfig.translations[lang];

  const getSlides = useCallback((): HTMLElement[] => {
    if (!mainRef.current) return [];
    return Array.from(
      mainRef.current.querySelectorAll<HTMLElement>(":scope > section, :scope > footer")
    );
  }, []);

  const getCurrentSlideIndex = useCallback(() => {
    const slides = getSlides();
    if (!slides.length) return 0;
    const probeY = window.scrollY + window.innerHeight * 0.25;
    let best = 0;
    for (let i = 0; i < slides.length; i++) {
      const top = slides[i].getBoundingClientRect().top + window.scrollY;
      if (top <= probeY) best = i;
      else break;
    }
    return best;
  }, [getSlides]);

  const stopAutoScrollLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (resumeTimerRef.current !== null) {
      clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
    lastFrameTimeRef.current = null;
    isResumingAfterNavRef.current = false;
  }, []);

  const scrollToSlide = useCallback(
    (index: number) => {
      const slides = getSlides();
      if (!slides.length) return;
      const clamped = Math.max(0, Math.min(slides.length - 1, index));
      const top = slides[clamped].getBoundingClientRect().top + window.scrollY;
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      virtualYRef.current = top;
      window.scrollTo({
        top,
        behavior: prefersReduced ? "auto" : "smooth",
      });
    },
    [getSlides]
  );

  // Continuous, frame-rate-independent auto-scroll with floating-point accumulator
  // Starts moving IMMEDIATELY when Play is clicked and stops cleanly at the footer bottom
  useEffect(() => {
    if (!doorsOpen || !autoSlide) {
      stopAutoScrollLoop();
      return;
    }

    const startLoop = () => {
      virtualYRef.current = window.scrollY;
      lastFrameTimeRef.current = null;

      const tick = (now: number) => {
        if (lastFrameTimeRef.current === null) {
          lastFrameTimeRef.current = now;
        }
        const dt = Math.min((now - lastFrameTimeRef.current) / 1000, 0.1);
        lastFrameTimeRef.current = now;

        const maxScroll = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight
        );
        if (virtualYRef.current >= maxScroll - 1) {
          window.scrollTo(0, maxScroll);
          setAutoSlide(false);
          return;
        }

        virtualYRef.current = Math.min(
          maxScroll,
          virtualYRef.current + AUTO_SCROLL_SPEED_PX_PER_SEC * dt
        );
        window.scrollTo(0, virtualYRef.current);
        rafRef.current = requestAnimationFrame(tick);
      };

      rafRef.current = requestAnimationFrame(tick);
    };

    if (isResumingAfterNavRef.current) {
      resumeTimerRef.current = setTimeout(() => {
        isResumingAfterNavRef.current = false;
        startLoop();
      }, NEXT_RESUME_DELAY_MS);
    } else {
      startLoop();
    }

    return stopAutoScrollLoop;
  }, [doorsOpen, autoSlide, stopAutoScrollLoop]);

  // Pause auto-scroll if the visitor manually scrolls or interacts with content/forms
  useEffect(() => {
    if (!autoSlide) return;
    let touchStartY: number | null = null;

    const pauseOnWheel = () => {
      setAutoSlide(false);
    };
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? null;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (touchStartY === null) {
        setAutoSlide(false);
        return;
      }
      const curY = e.touches[0]?.clientY ?? touchStartY;
      if (Math.abs(curY - touchStartY) > 6) {
        setAutoSlide(false);
      }
    };
    const pauseOnFormFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("input, textarea, select, [role='dialog']")) {
        setAutoSlide(false);
      }
    };
    const pauseOnMainClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("main button, main a, main canvas")) {
        setAutoSlide(false);
      }
    };
    const pauseOnKey = (e: KeyboardEvent) => {
      if (
        e.key === "ArrowDown" ||
        e.key === "ArrowUp" ||
        e.key === "PageDown" ||
        e.key === "PageUp" ||
        e.key === "Home" ||
        e.key === "End" ||
        e.key === " "
      ) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
          setAutoSlide(false);
        }
      }
    };

    window.addEventListener("wheel", pauseOnWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", pauseOnKey);
    document.addEventListener("focusin", pauseOnFormFocus);
    document.addEventListener("click", pauseOnMainClick);
    return () => {
      window.removeEventListener("wheel", pauseOnWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", pauseOnKey);
      document.removeEventListener("focusin", pauseOnFormFocus);
      document.removeEventListener("click", pauseOnMainClick);
    };
  }, [autoSlide]);

  const handlePrevSlide = () => {
    stopAutoScrollLoop();
    setAutoSlide(false);
    scrollToSlide(getCurrentSlideIndex() - 1);
  };

  const handleNextSlide = () => {
    const slides = getSlides();
    const next = getCurrentSlideIndex() + 1;
    stopAutoScrollLoop();
    if (next < slides.length) {
      scrollToSlide(next);
      const isLast = next >= slides.length - 1;
      isResumingAfterNavRef.current = !isLast;
      setAutoSlide(!isLast);
    } else {
      setAutoSlide(false);
    }
  };

  const handleToggleAutoSlide = () => {
    if (autoSlide) {
      stopAutoScrollLoop();
      setAutoSlide(false);
      return;
    }
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    if (window.scrollY >= maxScroll - 4) {
      window.scrollTo(0, 0);
      virtualYRef.current = 0;
    }
    isResumingAfterNavRef.current = false;
    setAutoSlide(true);
  };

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
    setDoorsOpen(true);
  };

  const handleReplayDoors = () => {
    setAutoSlide(false);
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
        <div className="hidden lg:flex fixed inset-y-8 left-8 xl:left-12 flex-col justify-between items-center pointer-events-none z-10 text-[#F4EFE6]/72">
          <CornerFlourish position="tl" className="!text-[#C8AE89]/75" />
          <span
            className="font-marcellus text-[10px] uppercase tracking-[0.34em]"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            {weddingConfig.couple.bride.fullName} &amp;{" "}
            {weddingConfig.couple.groom.fullName}
          </span>
          <CornerFlourish position="bl" className="!text-[#C8AE89]/75" />
        </div>

        <div className="hidden lg:flex fixed inset-y-8 right-8 xl:right-12 flex-col justify-between items-center pointer-events-none z-10 text-[#F4EFE6]/72">
          <CornerFlourish position="tr" className="!text-[#C8AE89]/75" />
          <span
            className="font-marcellus text-[10px] uppercase tracking-[0.34em]"
            style={{ writingMode: "vertical-rl" }}
          >
            {weddingConfig.wedding.displayDate} · {weddingConfig.venue.city}
          </span>
          <CornerFlourish position="br" className="!text-[#C8AE89]/75" />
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
              className="inline-flex items-center rounded-full bg-[#F4EFE6]/92 backdrop-blur-sm border border-[#806839]/55 px-3.5 py-1.5 font-marcellus text-[9px] uppercase tracking-[0.16em] text-[#373E2E] hover:bg-[#57614C] hover:text-[#F4EFE6] transition-colors shadow-sm cursor-pointer"
            >
              {t.envelope}
            </button>
          </div>
        )}

        {/* Compact Slide Navigation Control (Play/Pause Auto-Advance + Manual Prev/Next) */}
        {doorsOpen && (
          <nav
            aria-label="Invitation slide navigation"
            className="fixed bottom-4 left-4 md:bottom-8 md:left-24 z-40 inline-flex items-center gap-0.5 rounded-full bg-[#F4EFE6]/92 backdrop-blur-sm border border-[#806839]/55 p-1 shadow-[0_8px_22px_-6px_rgba(24,34,40,0.45)] text-[#373E2E]"
          >
            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label="Previous section"
              title="Previous section"
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#57614C] hover:text-[#F4EFE6] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleToggleAutoSlide}
              aria-label={autoSlide ? "Pause automatic tour" : "Start automatic tour"}
              aria-pressed={autoSlide}
              title={autoSlide ? "Pause auto-slide" : "Play auto-slide"}
              className={`inline-flex items-center gap-1 rounded-full px-3 h-8 font-marcellus text-[9px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                autoSlide
                  ? "bg-[#57614C] text-[#F4EFE6]"
                  : "hover:bg-[#57614C]/12 text-[#373E2E]"
              }`}
            >
              {autoSlide ? (
                <>
                  <Pause className="h-3 w-3" /> Pause
                </>
              ) : (
                <>
                  <Play className="h-3 w-3" /> Play
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleNextSlide}
              aria-label="Next section"
              title="Next section"
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#57614C] hover:text-[#F4EFE6] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </nav>
        )}

        {/* Signature Dusty-Blue Floating Audio Button (matches reference #9DB6C3, manual play/pause only!) */}
        {doorsOpen && weddingConfig.music.enabled && (
          <button
            type="button"
            onClick={handleToggleMusic}
            aria-label={isPlaying ? "Mute music" : "Play music"}
            title={isPlaying ? "Pause music" : "Play music"}
            className="fixed bottom-4 right-4 md:bottom-8 md:right-24 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#829FAE] text-[#223038] shadow-[0_8px_22px_-6px_rgba(24,34,40,0.55)] hover:scale-105 transition-transform cursor-pointer"
          >
            {isPlaying ? (
              <Volume2 className="h-5 w-5" />
            ) : (
              <VolumeX className="h-5 w-5" />
            )}
          </button>
        )}

        {/* ONE Continuous Seamless Illustrated Art Nouveau Wedding Invitation Folio */}
        <main
          ref={mainRef}
          className="nv-folio relative z-20 w-full md:w-[520px] lg:w-[540px] min-h-screen md:shadow-[0_40px_110px_-16px_rgba(24,28,18,0.72)] overflow-x-clip"
        >
          {/* 02. FLORAL HERO WITH COUPLE NAMES */}
          <HeroSection lang={lang} />
          {/* 03. COUNTDOWN MEDALLION */}
          <CountdownSection lang={lang} />
          {/* 04. SCRATCH-TO-REVEAL ARCHED CARD */}
          <ScratchRevealSection />
          {/* 05. LOCATION (oval frame + botanical wedding illustration) */}
          <VenueSection />
          {/* 07. THE WEDDING WEEKEND (blush arch + vertical gold timeline) */}
          <DetailsScheduleSection />
          {/* 07. WHERE TO STAY · 08. TRAVEL */}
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
