/**
 * ============================================================
 * CENTRAL WEDDING INVITATION CONFIGURATION
 * Madhusmita Neog & Neelav Ranjan Sarmah
 * ============================================================
 */

export const weddingConfig = {
  couple: {
    bride: {
      firstName: "Madhusmita",
      fullName: "Madhusmita Neog",
      initial: "M",
      father: "Lt. Jit Ram Neog",
      mother: "Kanaklata Gogoi",
      parentsLine: "Daughter of Lt. Jit Ram Neog & Kanaklata Gogoi",
      address: "Vill. Simoluguri Gaon, P.O. Kuhiarbari, North Lakhimpur, Assam",
      sister: "Nibedita Neog",
    },
    groom: {
      firstName: "Neelav",
      fullName: "Neelav Ranjan Sarmah",
      initial: "N",
      father: "Prodip Sarmah",
      mother: "Kalyani Sarmah",
      parentsLine: "Son of Prodip Sarmah & Kalyani Sarmah",
      address:
        "Behind Govt. Girls School, Tulsi Narayan Path, Nehru Park, Jorhat, Assam",
      phone: "",
      sister: "Baishali Devi",
    },
    displayMonogram: "M & N",
    sealMonogram: "M&N",
    hashtag: "#MadhusmitaAndNeelav2027",
  },

  wedding: {
    /** ISO date-time (IST) used for the live countdown timer */
    isoDate: "2027-02-12T11:00:00+05:30",
    displayDate: "February 12, 2027",
    weekendRange: "February 10–12, 2027",
    rsvpDeadline: "January 31, 2027",
    seasonNote: "With the Blessings of Our Families",
    closingNote:
      "We cannot wait to celebrate these cherished moments with our family and dear friends in Guwahati.",
  },

  venue: {
    name: "Regal Gardenia",
    subtitle: "Lokhra Road · Guwahati, Assam",
    city: "Guwahati",
    country: "India",
    address:
      "Regal Gardenia, Lokhra Rd, Opposite Hansha Bahini, Lokhra, Guwahati, Assam",
    googleMapsUrl:
      "https://maps.google.com/?q=Regal+Gardenia+Lokhra+Road+Guwahati+Assam",
    description:
      "Our Biya and Reception will be celebrated at Regal Gardenia along Lokhra Road, opposite Hansha Bahini in Guwahati, surrounded by the warmth and blessings of our loved ones.",
    arrivalTip:
      "Kindly arrive early to be seated comfortably for the auspicious Biya ceremony beginning at 11:00 AM.",
  },

  venuesList: [
    {
      label: "MEHENDI & SANGEET · 10\u00A0FEB\u00A02027",
      name: "The Hotel Kalyaniz",
      address: "Hengrabari Road, Nayanpur, Guwahati, Assam\u00A0781006",
      mapsUrl:
        "https://maps.google.com/?q=The+Hotel+Kalyaniz+Hengrabari+Road+Nayanpur+Guwahati+Assam+781006",
    },
    {
      label: "JURON · 11\u00A0FEB\u00A02027",
      name: "The Residency Tourist Resort",
      address: "GS Road, Behind SBI, Dispur, Sarumontoria, Guwahati, Assam\u00A0781036",
      mapsUrl:
        "https://maps.google.com/?q=The+Residency+Tourist+Resort+GS+Road+Dispur+Guwahati+Assam+781036",
    },
    {
      label: "BIYA (WEDDING) · 12\u00A0FEB\u00A02027 · 11:00\u00A0AM",
      name: "Regal Gardenia",
      address: "Lokhra Road, Opposite Hansha Bahini, Lokhra, Guwahati, Assam",
      mapsUrl:
        "https://maps.google.com/?q=Regal+Gardenia+Lokhra+Road+Guwahati+Assam",
    },
    {
      label: "RECEPTION · 12\u00A0FEB\u00A02027 · 3:00\u00A0PM",
      name: "Regal Gardenia",
      address: "Lokhra Road, Opposite Hansha Bahini, Lokhra, Guwahati, Assam",
      mapsUrl:
        "https://maps.google.com/?q=Regal+Gardenia+Lokhra+Road+Guwahati+Assam",
    },
  ],

  music: {
    enabled: true,
    url: "https://template-nouveau.thedigitalyes.com/__l5e/assets-v1/2fca3877-3b8f-4d30-80c3-ee4bab23b409/until-were-gone-opt.mp3",
    title: "Romantic Instrumental",
  },

  artwork: {
    doorsCover: "/assets/images/invitation-doors.webp",
    heroArch: "/assets/images/invitation-cover.webp",
    divider: "/assets/images/lily-divider.webp",
    dividerCartouche: "/assets/images/cartouche-divider.webp",
    countdownBg: "/assets/images/countdown-bg.webp",
    countdownRing: "/assets/images/countdown-wreath.webp",
    scratchFrame: "/assets/images/scratch-frame.webp",
    scratchPhoto: "/assets/images/scratch-couple-v2.webp",
    storyTop: "/assets/images/family-top.webp",
    storyTile: "/assets/images/family-tile.webp",
    storyBottom: "/assets/images/family-bottom.webp",
    locationTop: "/assets/images/location-top.webp",
    locationBottom: "/assets/images/location-bottom.webp",
    weekendTop: "/assets/images/schedule-top.webp",
    weekendTile: "/assets/images/schedule-tile.webp",
    weekendBottom: "/assets/images/schedule-bottom.webp",
    stayTop: "/assets/images/venues-top.webp",
    stayTile: "/assets/images/venues-tile.webp",
    stayBottom: "/assets/images/venues-bottom.webp",
    travelTop: "/assets/images/travel-top.webp",
    travelTile: "/assets/images/travel-tile.webp",
    travelBottom: "/assets/images/travel-bottom.webp",
    faqTop: "/assets/images/faq-top.webp",
    faqBottom: "/assets/images/faq-bottom.webp",
    gifts: "/assets/images/gifts-envelope.webp",
    rsvpEnvelopeClosed: "/assets/images/rsvp-envelope-closed.webp",
    rsvpEnvelopeOpen: "/assets/images/rsvp-envelope-open.webp",
    rsvpTop: "/assets/images/rsvp-top.webp",
    rsvpBottom: "/assets/images/rsvp-bottom.webp",
    footer: "/assets/images/closing-medallion.webp",
  },

  story: {
    eyebrow: "OUR FAMILIES",
    title: "With Blessings",
    paragraphs: [
      "Together with the blessings of both families, we joyfully invite you to join us in celebrating the sacred union of Madhusmita Neog and Neelav Ranjan Sarmah.",
      "Across three auspicious days of colour, music, Assamese tradition, and heartfelt gatherings in Guwahati, your presence and blessings will make our celebration truly complete.",
    ],
    milestones: [
      { year: "FEB 10", label: "Mehendi & Sangeet", place: "The Hotel Kalyaniz" },
      { year: "FEB 11", label: "Juron", place: "Residency Tourist Resort" },
      { year: "FEB 12", label: "Biya", place: "Regal Gardenia" },
      { year: "FEB 12", label: "Reception", place: "Regal Gardenia" },
    ],
  },

  ceremony: {
    eyebrow: "THE AUSPICIOUS DAY",
    title: "Biya & Reception",
    date: "Friday, February 12, 2027",
    time: "11:00 AM",
    location: "Regal Gardenia",
    venueLine: "Lokhra Road, Guwahati, Assam",
    note: "Please join us with your family to bless the couple during the Biya and stay for the Reception celebration.",
  },

  schedule: [
    {
      day: "WEDNESDAY · FEBRUARY 10, 2027",
      event: "Mehendi & Sangeet",
      time: "10:00 AM & 7:00 PM ONWARDS",
      place: "The Hotel Kalyaniz, Hengrabari Road, Nayanpur, Guwahati",
      description:
        "We begin the wedding festivities with henna artistry, laughter, and music by day, followed by a vibrant evening of song and dance.",
      timeline: [
        { time: "10:00 AM", title: "Mehendi", detail: "The Hotel Kalyaniz" },
        { time: "7:00 PM", title: "Sangeet", detail: "The Hotel Kalyaniz" },
      ],
    },
    {
      day: "THURSDAY · FEBRUARY 11, 2027",
      event: "Juron",
      time: "11:00 AM ONWARDS",
      place: "The Residency Tourist Resort, GS Road, Dispur, Guwahati",
      description:
        "A cherished traditional Assamese ceremony filled with blessings, heirloom gifts, and joyful warmth between both families.",
      timeline: [
        {
          time: "11:00 AM",
          title: "Juron Ceremony",
          detail: "The Residency Tourist Resort",
        },
      ],
    },
    {
      day: "FRIDAY · FEBRUARY 12, 2027",
      event: "Biya & Reception",
      time: "11:00 AM & 3:00 PM ONWARDS",
      place: "Regal Gardenia, Lokhra Rd, Guwahati",
      description:
        "Join us as Madhusmita and Neelav tie the knot in the sacred Biya ceremony, followed by a joyous Reception feast.",
      timeline: [
        { time: "11:00 AM", title: "Biya (Wedding)", detail: "Regal Gardenia" },
        { time: "3:00 PM", title: "Reception", detail: "Regal Gardenia" },
      ],
    },
  ],

  dressCode: {
    eyebrow: "ATTIRE GUIDE",
    title: "Dress Code",
    events: [
      {
        day: "FEB 10 · MEHENDI & SANGEET",
        attire: "Festive Traditional",
        note: "Vibrant ethnic wear, kurtas, lehengas, and comfortable evening celebration attire.",
      },
      {
        day: "FEB 11–12 · JURON, BIYA & RECEPTION",
        attire: "Traditional Assamese",
        note: "Mekhela Sador, silk sarees, sherwanis, or formal evening attire.",
      },
    ],
    paletteSwatches: [
      { name: "Sage Olive", color: "#4B512F" },
      { name: "Parchment", color: "#EFE5D7" },
      { name: "Dusty Pink", color: "#D8BAB8" },
      { name: "Antique Gold", color: "#A4845C" },
    ],
  },

  accommodation: {
    eyebrow: "EVENT VENUES",
    title: "Venue Guide",
    hotelName: "The Hotel Kalyaniz",
    area: "Hengrabari Road · Guwahati",
    rateNote:
      "For outstation guests and family assistance, please feel free to reach out on the contact number provided below.",
    bookingCode: "",
    deadline: "January 31, 2027",
    nearbyOptions: [
      {
        name: "The Hotel Kalyaniz",
        distance: "Feb 10 · Mehendi & Sangeet",
        note: "Hengrabari Road, Nayanpur, Guwahati, Assam 781006.",
      },
      {
        name: "The Residency Tourist Resort",
        distance: "Feb 11 · Juron",
        note: "GS Road, Behind SBI, Dispur, Sarumontoria, Guwahati, Assam 781036.",
      },
      {
        name: "Regal Gardenia",
        distance: "Feb 12 · Biya & Reception",
        note: "Lokhra Rd, Opposite Hansha Bahini, Lokhra, Guwahati, Assam.",
      },
    ],
  },

  travel: {
    eyebrow: "GETTING TO GUWAHATI",
    title: "Travel",
    items: [
      {
        mode: "BY AIR",
        code: "GAU",
        heading: "Lokpriya Gopinath Bordoloi Airport",
        detail:
          "Well connected across India. About 40–50 minutes from the venues by cab or taxi.",
      },
      {
        mode: "BY TRAIN",
        code: "GHY",
        heading: "Guwahati Railway Station",
        detail:
          "Direct trains connect Guwahati with Jorhat, North Lakhimpur, and major cities across Assam & India.",
      },
      {
        mode: "CONTACT",
        code: "RSVP",
        heading: "Family Assistance",
        detail:
          "Please reach out to our families for directions or venue assistance.",
      },
    ],
  },

  faqs: [
    {
      q: "What are the wedding dates and functions?",
      a: "Mehendi (10 AM) & Sangeet (7 PM) are on Feb 10, 2027; Juron (11 AM) is on Feb 11, 2027; and Biya (11 AM) & Reception (3 PM) are on Feb 12, 2027.",
    },
    {
      q: "Where are Mehendi and Sangeet taking place?",
      a: "Both Mehendi and Sangeet will be held at The Hotel Kalyaniz, Hengrabari Road, Nayanpur, Guwahati, Assam 781006.",
    },
    {
      q: "Where is the Juron ceremony?",
      a: "Juron will be celebrated at The Residency Tourist Resort, GS Road, Behind SBI, Dispur, Sarumontoria, Guwahati, Assam 781036.",
    },
    {
      q: "Where are the Biya and Reception venues?",
      a: "The Biya (Wedding) is at Regal Gardenia at 11:00 AM, followed by the Reception at 3:00 PM at Regal Gardenia, Lokhra Rd, opposite Hansha Bahini, Lokhra, Guwahati, Assam.",
    },
    {
      q: "Whom can we contact for directions or assistance?",
      a: "Please reach out to our families directly for any directions, schedule questions, or guest assistance.",
    },
  ],

  gifts: {
    eyebrow: "WITH GRATITUDE",
    title: "Blessings & Gifts",
    lead: "Your blessings and presence are our greatest gift.",
    note: "We feel truly honoured to celebrate with you. Your love and good wishes mean everything to our families.",
    bankDetails: {
      accountHolder: "Madhusmita Neog & Neelav Ranjan Sarmah",
      bankName: "Available on family request",
      iban: "Available on family request",
      swift: "Guwahati, Assam",
    },
  },

  translations: {
    EN: {
      tapToOpen: "Tap the seal to open",
      skipOpening: "Skip opening",
      togetherWith: "Together with",
      theirFamilies: "their families",
      inviteYou: "invite you to celebrate",
      theirWedding: "their wedding",
      kindlyRsvp: "Kindly RSVP",
      viewSchedule: "View Schedule",
      saveToCalendar: "Add to Calendar",
      downloadIcs: "Download .ics",
      envelope: "Envelope",
      nav: {
        story: "Families",
        venue: "Venue",
        schedule: "Functions",
        stay: "Venues",
        gallery: "FAQ",
        rsvp: "RSVP",
      },
      countdown: {
        eyebrow: "UNTIL WE SAY I DO",
        title: "Countdown",
        days: "Days",
        hours: "Hours",
        minutes: "Minutes",
        seconds: "Seconds",
      },
    },
  },
};

export type InvitationLang = keyof typeof weddingConfig.translations;

export function getGoogleCalendarUrl() {
  // Feb 12, 2027 11:00 AM IST = 05:30 UTC; 10:00 PM IST = 16:30 UTC
  const start = "20270212T053000Z";
  const end = "20270212T163000Z";
  const text = encodeURIComponent(
    "Madhusmita Neog & Neelav Ranjan Sarmah — Biya & Reception"
  );
  const details = encodeURIComponent(
    "Wedding ceremony (Biya) at 11:00 AM, followed by Reception at 3:00 PM at Regal Gardenia, Lokhra Rd, Guwahati, Assam."
  );
  const location = encodeURIComponent(weddingConfig.venue.address);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${start}/${end}&details=${details}&location=${location}`;
}

export function downloadWeddingIcs() {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Madhusmita & Neelav Wedding Invitation//EN",
    "BEGIN:VEVENT",
    "DTSTART:20270212T053000Z",
    "DTEND:20270212T163000Z",
    "SUMMARY:Madhusmita & Neelav — Biya & Reception",
    "DESCRIPTION:Biya ceremony at 11:00 AM followed by Reception at 3:00 PM at Regal Gardenia, Lokhra Rd, Guwahati, Assam.",
    `LOCATION:${weddingConfig.venue.address}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "madhusmita-neelav-wedding.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
