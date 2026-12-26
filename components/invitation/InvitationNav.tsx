"use client";

import React, { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { weddingConfig, type InvitationLang } from "@/data/weddingConfig";

export default function InvitationNav({
  isPlaying,
  onToggleMusic,
  onReplayDoors,
  lang,
  onLangChange,
}: {
  isPlaying: boolean;
  onToggleMusic: () => void;
  onReplayDoors: () => void;
  lang: InvitationLang;
  onLangChange: (l: InvitationLang) => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const t = weddingConfig.translations[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: t.nav.story, href: "#story" },
    { label: t.nav.venue, href: "#venue" },
    { label: t.nav.schedule, href: "#schedule" },
    { label: t.nav.stay, href: "#stay" },
    { label: t.nav.gallery, href: "#gallery" },
    { label: t.nav.rsvp, href: "#rsvp" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#EFE5D7]/94 backdrop-blur-md border-b border-[#A4845C]/30 shadow-[0_8px_28px_-18px_rgba(77,25,29,0.28)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1200px] h-[64px] px-4 sm:px-8 flex items-center justify-between gap-3">
        <a
          href="#top"
          className="font-cormorant italic text-[23px] sm:text-[25px] tracking-[0.06em] text-[#4D191D] whitespace-nowrap"
        >
          {weddingConfig.couple.displayMonogram}
        </a>

        <nav
          aria-label="Invitation sections"
          className="hidden md:flex items-center gap-6"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-marcellus text-[11px] uppercase tracking-[0.18em] text-[#4B512F] hover:text-[#4D191D] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Compact Language Switcher */}
          <div
            className="flex items-center rounded-full border border-[#A4845C]/40 bg-[#F8F2E8]/75 p-0.5"
            role="group"
            aria-label="Select invitation language"
          >
            {(["EN", "ES", "IT"] as InvitationLang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onLangChange(code)}
                className={`rounded-full px-2 py-1 font-marcellus text-[9.5px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                  lang === code
                    ? "bg-[#4B512F] text-[#F8F2E8]"
                    : "text-[#4B512F] hover:text-[#4D191D]"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onReplayDoors}
            className="hidden sm:inline-block rounded-full border border-[#A4845C]/50 bg-[#F8F2E8]/80 px-3 py-1.5 font-marcellus text-[10px] uppercase tracking-[0.16em] text-[#4D191D] hover:bg-[#4B512F] hover:border-[#4B512F] hover:text-[#EFE5D7] transition-colors cursor-pointer"
          >
            {t.envelope}
          </button>

          {/* Manual Music Play/Pause (never autoplays) */}
          {weddingConfig.music.enabled && (
            <button
              type="button"
              onClick={onToggleMusic}
              aria-label={isPlaying ? "Pause background music" : "Play background music"}
              title={isPlaying ? "Pause music" : "Play music"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#4B512F]/40 bg-[#4B512F]/90 text-[#EFE5D7] hover:bg-[#4B512F] transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5 ml-[1px]" />
              )}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
