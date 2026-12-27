"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, X } from "lucide-react";
import { weddingConfig } from "@/data/weddingConfig";

export default function GiftRsvpSection() {
  const [bankOpen, setBankOpen] = useState(false);
  const [copiedIban, setCopiedIban] = useState(false);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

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
      ?.writeText(weddingConfig.gifts.bankDetails.iban)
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
    setFormError("");
    setSubmitted(true);
  };

  return (
    <>
      {/* 12. WEDDING GIFT — Authentic Full-Bleed Open Envelope Plate (ZERO phantom circle behind it!) */}
      <section
        id="gifts"
        className="relative w-full bg-[#8A9177] leading-none text-center pt-[10cqw] pb-[10cqw]"
      >
        <p className="nv-eyebrow text-[#F4EFE6]/90 mb-[1.8cqw] px-4">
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
            className="w-full h-auto block select-none pointer-events-none"
          />
          <div className="absolute top-[57%] bottom-[13%] inset-x-[27%] flex flex-col items-center justify-center text-center text-[#4A5240]">
            <p className="font-cormorant font-normal text-[clamp(14px,4.2cqw,22px)] leading-[1.16]">
              {weddingConfig.gifts.lead}
            </p>
            <p className="font-cormorant text-[max(10px,2.4cqw)] leading-[1.35] text-[#6E7862] mt-[1.6cqw]">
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
            <span className="nv-btn-cream-inner">VIEW BANK DETAILS</span>
          </button>
        </div>
      </section>

      {/* Bank details modal — EXACT pixel match to reference screenshot (sharp double-gold frame!) */}
      <AnimatePresence>
        {bankOpen && (
          <motion.div
            key="bank-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Bank details"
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
              <div className="relative border border-[#9A8253]/55 px-7 pt-10 pb-8 text-center text-[#4A5240]">
                {/* Small sharp square X close button in top-right corner */}
                <button
                  type="button"
                  onClick={() => setBankOpen(false)}
                  aria-label="Close bank details"
                  className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center border border-[#9A8253]/55 text-[#4A5240] hover:bg-[#9A8253]/12 transition-colors cursor-pointer"
                >
                  <X className="h-3.5 w-3.5 stroke-[1.6]" />
                </button>

                <h3 className="font-cormorant font-light text-[38px] leading-none text-[#4A5240] mb-6">
                  Bank details
                </h3>

                <div className="space-y-4">
                  <div>
                    <p className="font-marcellus text-[9.5px] uppercase tracking-[0.22em] text-[#8A7346] mb-0.5">
                      ACCOUNT HOLDER
                    </p>
                    <p className="font-cormorant text-[18px] leading-snug text-[#4A5240]">
                      {weddingConfig.couple.bride.firstName} &amp;{" "}
                      {weddingConfig.couple.groom.firstName}
                    </p>
                  </div>

                  <div>
                    <p className="font-marcellus text-[9.5px] uppercase tracking-[0.22em] text-[#8A7346] mb-0.5">
                      BANK
                    </p>
                    <p className="font-cormorant text-[18px] leading-snug text-[#4A5240]">
                      {weddingConfig.gifts.bankDetails.bankName}
                    </p>
                  </div>

                  <div>
                    <p className="font-marcellus text-[9.5px] uppercase tracking-[0.22em] text-[#8A7346] mb-0.5">
                      IBAN
                    </p>
                    <p className="font-cormorant text-[17.5px] tracking-[0.06em] leading-snug text-[#4A5240]">
                      {weddingConfig.gifts.bankDetails.iban}
                    </p>
                  </div>

                  <div>
                    <p className="font-marcellus text-[9.5px] uppercase tracking-[0.22em] text-[#8A7346] mb-0.5">
                      SWIFT / BIC
                    </p>
                    <p className="font-cormorant text-[18px] tracking-[0.08em] leading-snug text-[#4A5240]">
                      {weddingConfig.gifts.bankDetails.swift}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyIban}
                  className="mt-5 inline-flex items-center gap-1.5 font-marcellus text-[9.5px] uppercase tracking-[0.2em] text-[#6E7862] border-b border-[#9A8253]/50 pb-0.5 hover:text-[#4A5240] cursor-pointer"
                >
                  {copiedIban ? (
                    <>
                      <Check className="h-3 w-3" /> IBAN copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> Copy IBAN
                    </>
                  )}
                </button>

                <p className="mt-4 font-cormorant italic text-[13.5px] text-[#6E7862]">
                  Your blessings are our greatest gift.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 13. RSVP — Semicircular sage lily arch + interactive closed/open envelope */}
      <section id="rsvp" className="relative w-full bg-[#F4EFE6] leading-none">
        <div className="relative w-full">
          <img
            src={weddingConfig.artwork.rsvpTop}
            alt="RSVP"
            className="w-full h-auto block select-none pointer-events-none"
          />
          <div className="absolute bottom-[9%] inset-x-[25%] text-center">
            <h2 className="font-cormorant font-light text-[clamp(28px,9cqw,44px)] tracking-[0.06em] leading-none text-[#4A5240]">
              RSVP
            </h2>
          </div>
        </div>

        <div className="nv-cream-side-lines px-[12cqw] pt-[2cqw] pb-[8cqw] text-center text-[#4A5240]">
          <p className="nv-body text-[#6E7862] mb-[6cqw]">
            Kindly reply by {weddingConfig.wedding.rsvpDeadline}.
            <br />
            Please let us know which events you&apos;ll be joining.
          </p>

          <AnimatePresence mode="wait">
            {!envelopeOpen ? (
              <motion.button
                key="sealed-rsvp"
                type="button"
                onClick={() => setEnvelopeOpen(true)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="group mx-auto flex flex-col items-center cursor-pointer focus:outline-none"
              >
                <img
                  src={weddingConfig.artwork.rsvpEnvelopeClosed}
                  alt="Sealed RSVP envelope with sage wax seal"
                  className="w-[58%] max-w-[270px] h-auto nv-paper-shadow transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="font-marcellus text-[max(9px,2.2cqw)] uppercase tracking-[0.26em] text-[#8A7346] mt-[4.5cqw]">
                  TAP TO OPEN
                </span>
              </motion.button>
            ) : submitted ? (
              <motion.div
                key="rsvp-done"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                className="mx-auto max-w-[400px] text-center py-4"
              >
                <img
                  src={weddingConfig.artwork.rsvpEnvelopeOpen}
                  alt="Opened RSVP envelope"
                  className="w-[46%] max-w-[200px] mx-auto h-auto mb-4"
                />
                <p className="nv-eyebrow text-[#8A7346] mb-2">
                  RESPONSE RECEIVED
                </p>
                <h3 className="font-cormorant font-light text-[34px] leading-tight text-[#4A5240] mb-2">
                  Thank you, {form.fullName}!
                </h3>
                <p className="nv-body text-[#6E7862] mb-5">
                  {form.attending === "yes"
                    ? `We cannot wait to celebrate with you (${form.guests} ${
                        form.guests === "1" ? "guest" : "guests"
                      }). Attending: ${form.events.join(", ") || "To be confirmed"}.`
                    : "Thank you for letting us know. You will be warmly missed."}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="font-marcellus text-[10px] uppercase tracking-[0.2em] text-[#8A7346] border-b border-[#9A8253]/50 pb-0.5 cursor-pointer"
                >
                  Edit response
                </button>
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
                  className="w-[54%] max-w-[230px] mx-auto h-auto mb-4 block"
                />

                <p className="text-center font-cormorant font-light text-[clamp(22px,6cqw,30px)] text-[#4A5240] mb-2">
                  Your details
                </p>

                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block font-cormorant text-[14px] text-[#6E7862] mb-1"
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
                    className="w-full border border-[#9A8253]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-[15px] text-[#4A5240] outline-none focus:border-[#6E7862]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rsvp-email"
                    className="block font-cormorant text-[14px] text-[#6E7862] mb-1"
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
                    className="w-full border border-[#9A8253]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-[15px] text-[#4A5240] outline-none focus:border-[#6E7862]"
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
                          ? "bg-[#6E7862] border-[#6E7862] text-[#F4EFE6]"
                          : "bg-[#FAF7F2] border-[#9A8253]/35 text-[#4A5240]"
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
                        className="block font-cormorant text-[14px] text-[#6E7862] mb-1"
                      >
                        Number of guests
                      </label>
                      <select
                        id="rsvp-guests"
                        name="guests"
                        value={form.guests}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, guests: e.target.value }))
                        }
                        className="w-full border border-[#9A8253]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-[15px] text-[#4A5240] outline-none"
                      >
                        <option value="1">1 guest</option>
                        <option value="2">2 guests</option>
                        <option value="3">3 guests</option>
                        <option value="4">4 guests</option>
                      </select>
                    </div>

                    <div className="pt-1">
                      <p className="text-center font-cormorant font-light text-[clamp(19px,5.2cqw,25px)] text-[#4A5240] mb-2">
                        Weekend attendance
                      </p>
                      <div className="space-y-2">
                        {[
                          "Mehendi · 10 Feb, 10:00 AM",
                          "Sangeet · 10 Feb, 7:00 PM",
                          "Juron · 11 Feb, 11:00 AM",
                          "Biya (Wedding) · 12 Feb, 11:00 AM",
                          "Reception · 12 Feb, 3:00 PM",
                        ].map((ev, i) => (
                          <label
                            key={ev}
                            htmlFor={`rsvp-event-${i}`}
                            className="flex items-center gap-2.5 border border-[#9A8253]/28 bg-[#FAF7F2] px-3 py-2 cursor-pointer"
                          >
                            <input
                              id={`rsvp-event-${i}`}
                              name={`event-${i}`}
                              type="checkbox"
                              checked={form.events.includes(ev)}
                              onChange={() => toggleEvent(ev)}
                              className="h-4 w-4 accent-[#6E7862]"
                            />
                            <span className="font-cormorant text-[14px] text-[#4A5240]">
                              {ev}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="rsvp-dietary"
                        className="block font-cormorant text-[14px] text-[#6E7862] mb-1"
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
                        className="w-full border border-[#9A8253]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-[15px] text-[#4A5240] outline-none"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label
                    htmlFor="rsvp-note"
                    className="block font-cormorant text-[14px] text-[#6E7862] mb-1"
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
                    className="w-full border border-[#9A8253]/35 bg-[#FAF7F2] px-3.5 py-2.5 text-[15px] text-[#4A5240] outline-none"
                  />
                </div>

                {formError && (
                  <p className="text-[13px] italic text-[#4D191D] bg-[#DEC5BA]/45 px-3 py-2 text-center">
                    {formError}
                  </p>
                )}

                <div className="pt-2 flex flex-col items-center gap-3">
                  <button
                    type="submit"
                    onClick={() => handleSubmit()}
                    className="nv-btn-sage"
                  >
                    <span className="nv-btn-sage-inner">SEND RSVP</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEnvelopeOpen(false)}
                    className="font-marcellus text-[9px] uppercase tracking-[0.2em] text-[#8A7346] cursor-pointer"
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
          className="w-full h-auto block select-none pointer-events-none"
        />
      </section>
    </>
  );
}
