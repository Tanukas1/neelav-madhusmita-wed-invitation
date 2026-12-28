"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronDown, Copy, X } from "lucide-react";
import { weddingConfig } from "@/data/weddingConfig";

const RSVP_WHATSAPP_NUMBER = weddingConfig.couple.groom.phone
  ? `91${weddingConfig.couple.groom.phone}`
  : "";

const EVENT_OPTIONS = [
  "Mehendi · 10 Feb, 10:00 AM",
  "Sangeet · 10 Feb, 7:00 PM",
  "Juron · 11 Feb, 11:00 AM",
  "Biya (Wedding) · 12 Feb, 11:00 AM",
  "Reception · 12 Feb, 3:00 PM",
];

export default function GiftRsvpSection() {
  const [bankOpen, setBankOpen] = useState(false);
  const [copiedIban, setCopiedIban] = useState(false);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBankOpen(false);
    };
    if (bankOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [bankOpen]);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    attending: "yes",
    guests: "2",
    events: [
      "Biya (Wedding) · 12 Feb, 11:00 AM",
      "Reception · 12 Feb, 3:00 PM",
    ],
    dietary: "",
    song: "",
    note: "",
  });

  const toggleEvent = (ev: string) => {
    setForm((prev) => ({
      ...prev,
      events: prev.events.includes(ev)
        ? prev.events.filter((x) => x !== ev)
        : [...prev.events, ev],
    }));
  };

  const handleCopyIban = () => {
    navigator.clipboard
      ?.writeText(weddingConfig.couple.groom.phone)
      .catch(() => {});
    setCopiedIban(true);
    setTimeout(() => setCopiedIban(false), 2200);
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim()) {
      setFormError("Please enter your name and email address.");
      return;
    }

    const orderedEvents = EVENT_OPTIONS.filter((ev) =>
      form.events.includes(ev)
    );

    const lines = [
      "New Wedding RSVP — Madhusmita & Neelav",
      "",
      `Name: ${form.fullName.trim()}`,
      `Email: ${form.email.trim()}`,
      `Attending: ${
        form.attending === "yes" ? "Joyfully accepts" : "Regretfully declines"
      }`,
    ];

    if (form.attending === "yes") {
      lines.push(`Guests: ${form.guests}`);
      lines.push(
        `Functions: ${
          orderedEvents.length ? orderedEvents.join(", ") : "To be confirmed"
        }`
      );
      if (form.dietary.trim()) {
        lines.push(`Dietary / Allergies: ${form.dietary.trim()}`);
      }
    }

    if (form.note.trim()) {
      lines.push(`Note / Song Request: ${form.note.trim()}`);
    }

    setFormError("");
    setSubmitted(true);
    if (RSVP_WHATSAPP_NUMBER) {
      const url = `https://wa.me/${RSVP_WHATSAPP_NUMBER}?text=${encodeURIComponent(
        lines.join("\n")
      )}`;
      setWhatsappUrl(url);
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      setWhatsappUrl("");
    }
  };

  return (
    <>
      {/* 12. WEDDING GIFT — Authentic Full-Bleed Open Envelope Plate (ZERO phantom circle behind it!) */}
      <section
        id="gifts"
        className="relative w-full bg-[#777F64] leading-none text-center pt-[10cqw] pb-[10cqw]"
      >
        <p className="nv-eyebrow text-[#F4EFE6]/92 mb-[1.8cqw] px-4">
          {weddingConfig.gifts.eyebrow}
        </p>
        <h2 className="nv-title text-[#F4EFE6] mb-[3cqw] px-4">
          {weddingConfig.gifts.title}
        </h2>

        {/* Full-bleed authentic botanical-lined gift envelope with copy centered inside front panel */}
        <div className="relative w-full">
          <img
            src={weddingConfig.artwork.gifts}
            alt="Open botanical lined wedding gift envelope"
            width={1080}
            height={1350}
            loading="lazy"
            decoding="async"
            className="w-full h-auto block select-none pointer-events-none nv-art-tone"
          />
          <div className="absolute top-[52%] bottom-[13%] inset-x-[27%] flex flex-col items-center justify-center text-center text-[#373E2E]">
            <p className="font-cormorant font-normal text-[clamp(14px,4.2cqw,22px)] leading-[1.16]">
              {weddingConfig.gifts.lead}
            </p>
            <p className="font-cormorant text-[max(10px,2.4cqw)] leading-[1.35] text-[#57614C] mt-[1.6cqw]">
              Your love, presence, and good wishes mean everything to our families.
            </p>
          </div>
        </div>

        <div className="mt-[4cqw] px-4">
          <button
            type="button"
            onClick={() => setBankOpen(true)}
            aria-haspopup="dialog"
            className="nv-btn-cream"
          >
            <span className="nv-btn-cream-inner">VIEW FAMILY DETAILS</span>
          </button>
        </div>
      </section>

      {/* Family & Gift Details Modal — Sharp Double-Gold Stationery Frame */}
      <AnimatePresence>
        {bankOpen && (
          <motion.div
            key="bank-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Family and gift details"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setBankOpen(false)}
            className="fixed inset-0 z-[120] bg-[#1F231A]/75 backdrop-blur-[2px] flex items-center justify-center p-5"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[380px] bg-[#F4EFE6] p-[5px] shadow-[0_28px_70px_-14px_rgba(16,20,12,0.65)]"
            >
              {/* Double antique-gold sharp rectangular hairline frame */}
              <div className="relative border border-[#806839]/55 px-7 pt-10 pb-8 text-center text-[#373E2E]">
                <button
                  type="button"
                  onClick={() => setBankOpen(false)}
                  aria-label="Close family details"
                  className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center border border-[#806839]/55 text-[#373E2E] hover:bg-[#806839]/12 transition-colors cursor-pointer"
                >
                  <X className="h-3.5 w-3.5 stroke-[1.6]" />
                </button>

                <h3 className="font-cormorant font-light text-[36px] leading-none text-[#373E2E] mb-6">
                  Blessings &amp; Gifts
                </h3>

                <div className="space-y-4">
                  <div>
                    <p className="font-marcellus text-[9.5px] uppercase tracking-[0.22em] text-[#6D562C] mb-0.5">
                      COUPLE
                    </p>
                    <p className="font-cormorant text-[18px] leading-snug text-[#373E2E]">
                      {weddingConfig.couple.bride.fullName} &amp;{" "}
                      {weddingConfig.couple.groom.fullName}
                    </p>
                  </div>

                  <div>
                    <p className="font-marcellus text-[9.5px] uppercase tracking-[0.22em] text-[#6D562C] mb-0.5">
                      BANK / UPI
                    </p>
                    <p className="font-cormorant text-[18px] leading-snug text-[#373E2E]">
                      Available on family request
                    </p>
                  </div>

                  {weddingConfig.couple.groom.phone && (
                    <div>
                      <p className="font-marcellus text-[9.5px] uppercase tracking-[0.22em] text-[#6D562C] mb-0.5">
                        FAMILY CONTACT
                      </p>
                      <p className="font-cormorant text-[18.5px] tracking-[0.06em] leading-snug text-[#373E2E]">
                        +91 {weddingConfig.couple.groom.phone}
                      </p>
                    </div>
                  )}

                  <div>
                    <p className="font-marcellus text-[9.5px] uppercase tracking-[0.22em] text-[#6D562C] mb-0.5">
                      CITY
                    </p>
                    <p className="font-cormorant text-[18px] tracking-[0.04em] leading-snug text-[#373E2E]">
                      Guwahati, Assam
                    </p>
                  </div>
                </div>

                {weddingConfig.couple.groom.phone && (
                  <button
                    type="button"
                    onClick={handleCopyIban}
                    className="mt-5 inline-flex items-center gap-1.5 font-marcellus text-[9.5px] uppercase tracking-[0.2em] text-[#57614C] border-b border-[#806839]/50 pb-0.5 hover:text-[#373E2E] cursor-pointer"
                  >
                    {copiedIban ? (
                      <>
                        <Check className="h-3 w-3" /> Contact copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy contact
                      </>
                    )}
                  </button>
                )}

                <p className="mt-4 font-cormorant italic text-[13.5px] text-[#57614C]">
                  Your blessings are our greatest gift.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 13. RSVP — Semicircular sage lily arch + interactive closed/open envelope matching screenshot */}
      <section id="rsvp" className="relative w-full bg-[#E8E1D2] leading-none">
        {!envelopeOpen ? (
          /* CLOSED STATE: Stack top + bottom textured plates flush — ZERO seam, ZERO line offset, ZERO blank gap! */
          <div className="relative w-full">
            <img
              src={weddingConfig.artwork.rsvpTop}
              alt="RSVP"
              width={1080}
              height={1025}
              loading="lazy"
              decoding="async"
              className="w-full h-auto block select-none pointer-events-none nv-art-tone"
            />
            <img
              src={weddingConfig.artwork.rsvpBottom}
              alt=""
              aria-hidden="true"
              width={1080}
              height={895}
              loading="lazy"
              decoding="async"
              className="w-full h-auto block select-none pointer-events-none nv-art-tone"
            />

            <div className="absolute top-[17.5%] bottom-[17%] inset-x-[10%] z-10 flex flex-col items-center justify-between text-center text-[#373E2E]">
              <div>
                <h2 className="font-cormorant font-light text-[clamp(28px,9cqw,46px)] tracking-[0.06em] leading-none text-[#373E2E]">
                  RSVP
                </h2>
                <p className="nv-body text-[#57614C] mt-[14.5cqw]">
                  Kindly reply by {weddingConfig.wedding.rsvpDeadline}.
                  <br />
                  Please let us know which events you&apos;ll be joining.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setEnvelopeOpen(true)}
                className="group w-full mx-auto flex flex-col items-center cursor-pointer focus:outline-none mb-[4cqw]"
              >
                <div className="relative w-[78%] max-w-[330px]">
                  <img
                    src={weddingConfig.artwork.rsvpEnvelopeClosed}
                    alt="Sealed RSVP envelope with M&N wax seal"
                    width={1160}
                    height={1330}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto nv-paper-shadow-toned transition-transform duration-500 group-hover:scale-[1.03] block"
                  />
                  {/* Custom circular M&N sage-green wax seal aligned directly over the baked seal */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-[80.2%] -translate-x-1/2 -translate-y-1/2 flex w-[20%] aspect-square items-center justify-center rounded-full shadow-[0_3px_8px_rgba(38,46,28,0.45),inset_0_1px_3px_rgba(235,245,225,0.42)] transition-transform duration-500 group-hover:scale-[1.03]"
                    style={{
                      background:
                        "radial-gradient(circle at 35% 28%, #9EB08E 0%, #718363 45%, #516144 100%)",
                    }}
                  >
                    <span className="flex items-center justify-center w-[76%] h-[76%] rounded-full border border-[#3B4730]/55">
                      <span className="font-cormorant italic font-medium text-[max(10px,2.5cqw)] leading-none tracking-[0.02em] text-[#2F3A26] drop-shadow-[0_0.5px_0_rgba(235,245,225,0.45)]">
                        {weddingConfig.couple.sealMonogram}
                      </span>
                    </span>
                  </span>
                </div>
                <span className="font-marcellus text-[max(9px,2.2cqw)] uppercase tracking-[0.26em] text-[#6D562C] mt-[4.5cqw]">
                  TAP TO OPEN
                </span>
              </button>
            </div>
          </div>
        ) : (
          /* OPEN STATE: Expanding stationery form / confirmation card framed cleanly between top & bottom plates */
          <>
            <div className="relative w-full">
              <img
                src={weddingConfig.artwork.rsvpTop}
                alt="RSVP"
                width={1080}
                height={1025}
                loading="lazy"
                decoding="async"
                className="w-full h-auto block select-none pointer-events-none nv-art-tone"
              />
              <div className="absolute top-[36%] inset-x-[25%] text-center pointer-events-none">
                <h2 className="font-cormorant font-light text-[clamp(28px,9cqw,46px)] tracking-[0.06em] leading-none text-[#373E2E]">
                  RSVP
                </h2>
              </div>
            </div>

            <div className="nv-cream-side-lines px-[12cqw] pt-[1.5cqw] pb-[4.5cqw] text-center text-[#373E2E]">
              <p className="nv-body text-[#57614C] mb-[5cqw]">
                Kindly reply by {weddingConfig.wedding.rsvpDeadline}.
                <br />
                Please let us know which events you&apos;ll be joining.
              </p>

              <AnimatePresence mode="wait">
                {submitted ? (
              <motion.div
                key="rsvp-done"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                className="mx-auto max-w-[400px] text-center py-4"
              >
                <img
                  src={weddingConfig.artwork.rsvpEnvelopeOpen}
                  alt="Opened RSVP envelope"
                  width={1160}
                  height={1330}
                  loading="lazy"
                  decoding="async"
                  className="w-[46%] max-w-[200px] mx-auto h-auto mb-4 nv-art-tone"
                />
                <p className="nv-eyebrow text-[#6D562C] mb-2">
                  RESPONSE RECEIVED
                </p>
                <h3 className="font-cormorant font-light text-[34px] leading-tight text-[#373E2E] mb-2">
                  Thank you, {form.fullName}!
                </h3>
                <p className="nv-body text-[#57614C] mb-[5cqw]">
                  {form.attending === "yes"
                    ? `We cannot wait to celebrate with you (${form.guests} ${
                        form.guests === "1" ? "guest" : "guests"
                      }). Attending: ${
                        EVENT_OPTIONS.filter((e) =>
                          form.events.includes(e)
                        ).join(", ") || "To be confirmed"
                      }.`
                    : "Thank you for letting us know. You will be warmly missed."}
                </p>
                <div className="flex flex-col items-center gap-3">
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nv-btn-sage"
                    >
                      <span className="nv-btn-sage-inner">
                        SEND ON WHATSAPP
                      </span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="font-marcellus text-[10px] uppercase tracking-[0.2em] text-[#6D562C] border-b border-[#806839]/50 pb-0.5 cursor-pointer"
                  >
                    Edit response
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="rsvp-open-form"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                onSubmit={handleSubmit}
                noValidate
                className="text-left space-y-4"
              >
                <img
                  src={weddingConfig.artwork.rsvpEnvelopeOpen}
                  alt="Opened dusty-pink lined RSVP envelope"
                  width={1160}
                  height={1330}
                  loading="lazy"
                  decoding="async"
                  className="w-[54%] max-w-[230px] mx-auto h-auto mb-4 block nv-art-tone"
                />

                <p className="text-center font-cormorant font-light text-[clamp(22px,6cqw,30px)] text-[#373E2E] mb-2">
                  Your details
                </p>

                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block font-cormorant text-[14px] text-[#57614C] mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="rsvp-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.fullName}
                    onChange={(e) => {
                      setFormError("");
                      setForm((p) => ({ ...p, fullName: e.target.value }));
                    }}
                    placeholder="First and last name"
                    className="w-full border border-[#806839]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-[15px] text-[#373E2E] outline-none focus:border-[#57614C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rsvp-email"
                    className="block font-cormorant text-[14px] text-[#57614C] mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="rsvp-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setFormError("");
                      setForm((p) => ({ ...p, email: e.target.value }));
                    }}
                    placeholder="you@example.com"
                    className="w-full border border-[#806839]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-[15px] text-[#373E2E] outline-none focus:border-[#57614C]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  {[
                    { value: "yes", label: "Joyfully accepts" },
                    { value: "no", label: "Regretfully declines" },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() =>
                        setForm((p) => ({ ...p, attending: opt.value }))
                      }
                      className={`border py-2.5 px-2 text-[13px] font-cormorant transition-colors cursor-pointer ${
                        form.attending === opt.value
                          ? "bg-[#57614C] border-[#57614C] text-[#F4EFE6]"
                          : "bg-[#FAF7F2] border-[#806839]/35 text-[#373E2E]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {form.attending === "yes" && (
                  <>
                    <div>
                      <label
                        htmlFor="rsvp-guests"
                        className="block font-cormorant text-[14px] text-[#57614C] mb-1"
                      >
                        Number of guests
                      </label>
                      <div className="relative">
                        <select
                          id="rsvp-guests"
                          name="guests"
                          value={form.guests}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, guests: e.target.value }))
                          }
                          className="w-full appearance-none border border-[#806839]/35 bg-[#FAF7F2] px-3.5 pr-10 py-2.5 text-[15px] text-[#373E2E] outline-none focus:border-[#57614C]"
                        >
                          <option value="1">1 guest</option>
                          <option value="2">2 guests</option>
                          <option value="3">3 guests</option>
                          <option value="4">4 guests</option>
                        </select>
                        <ChevronDown
                          aria-hidden="true"
                          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6D562C]"
                        />
                      </div>
                    </div>

                    <div className="pt-1">
                      <p className="text-center font-cormorant font-light text-[clamp(19px,5.2cqw,25px)] text-[#373E2E] mb-2">
                        Wedding functions
                      </p>
                      <div className="space-y-2">
                        {EVENT_OPTIONS.map((ev, i) => (
                          <label
                            key={ev}
                            htmlFor={`rsvp-event-${i}`}
                            className="flex items-center gap-2.5 border border-[#806839]/28 bg-[#FAF7F2] px-3 py-2 cursor-pointer"
                          >
                            <input
                              id={`rsvp-event-${i}`}
                              name={`event-${i}`}
                              type="checkbox"
                              checked={form.events.includes(ev)}
                              onChange={() => toggleEvent(ev)}
                              className="h-4 w-4 accent-[#57614C]"
                            />
                            <span className="font-cormorant text-[14px] text-[#373E2E]">
                              {ev}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="rsvp-dietary"
                        className="block font-cormorant text-[14px] text-[#57614C] mb-1"
                      >
                        Allergies or dietary requests
                      </label>
                      <input
                        id="rsvp-dietary"
                        name="dietary"
                        type="text"
                        value={form.dietary}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, dietary: e.target.value }))
                        }
                        placeholder="Vegetarian, gluten-free, allergies…"
                        className="w-full border border-[#806839]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-[15px] text-[#373E2E] outline-none"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label
                    htmlFor="rsvp-note"
                    className="block font-cormorant text-[14px] text-[#57614C] mb-1"
                  >
                    A note or song request
                  </label>
                  <textarea
                    id="rsvp-note"
                    name="note"
                    rows={2}
                    value={form.note}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, note: e.target.value }))
                    }
                    placeholder="Write a note for the couple…"
                    className="w-full border border-[#806839]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-[15px] text-[#373E2E] outline-none"
                  />
                </div>

                {formError && (
                  <p className="text-[13px] italic text-[#4D191D] bg-[#DEC5BA]/45 px-3 py-2 text-center">
                    {formError}
                  </p>
                )}

                <div className="pt-2 flex flex-col items-center gap-3">
                  <button type="submit" className="nv-btn-sage">
                    <span className="nv-btn-sage-inner">SEND RSVP</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEnvelopeOpen(false)}
                    className="font-marcellus text-[9px] uppercase tracking-[0.2em] text-[#6D562C] cursor-pointer"
                  >
                    Seal envelope
                  </button>
                </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            <img
              src={weddingConfig.artwork.rsvpBottom}
              alt=""
              aria-hidden="true"
              width={1080}
              height={895}
              loading="lazy"
              decoding="async"
              className="w-full h-auto block select-none pointer-events-none nv-art-tone"
            />
          </>
        )}
      </section>
    </>
  );
}
