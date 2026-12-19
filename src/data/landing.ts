/**
 * Landing pages (keyword → page) for the civilian UAV platform families.
 *
 * English is the single source of truth; ProductLanding renders these for
 * every locale (hreflang/canonical come from constructMetadata). Per-locale
 * copy translation is a later batch; product spec tables and product cards
 * localize through localizedProduct.
 *
 * Hard rule: figures in the comparison tables are read live from
 * products.json specs at render time — nothing here hard-codes a spec. FAQ
 * answers that cite a number quote products.json values verified in
 * evidence_batch1_20261219.md.
 */

export interface LandingSection {
  heading: string;
  body?: string;
  bullets?: string[];
}

export interface LandingFAQ {
  q: string;
  a: string;
}

export interface LandingPageData {
  slug: string;
  path: string;
  keyword: string;
  eyebrow: string;
  headline: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  products: string[];
  tableTitle: string;
  specRows: string[];
  tableNote?: string;
  sections: LandingSection[];
  faq: LandingFAQ[];
}

export const LANDING_PAGES: Record<string, LandingPageData> = {
  "xeno-heavy-lift-drones": {
    slug: "xeno-heavy-lift-drones",
    path: "/xeno-heavy-lift-drones",
    keyword: "heavy duty drone",
    eyebrow: "Heavy-Lift Multirotor UAV Series",
    headline: "Heavy Duty Drones for Cargo, Firefighting & Survey",
    metaTitle: "Heavy Duty Drones: 30-100 kg Payload Multirotors",
    metaDescription:
      "Heavy-duty drone platforms from 72 to 210 kg MTOW and 30-100 kg payload, with carbon-fiber airframes, IP55 and 7,000 m ceiling. Sourcing, OEM/ODM and compliance support.",
    intro:
      "The Xeno series are heavy-duty multirotor UAV platforms built for cargo logistics, emergency supply, firefighting and rescue, aerial surveying and high-altitude scientific work. One-piece carbon-fiber airframes, 7,000 m ceiling and IP55 make them a practical choice where a small drone cannot carry the load.",
    products: ["xeno-30", "xeno-60", "xeno-100"],
    tableTitle: "Heavy duty drone comparison",
    specRows: [
      "Maximum take-off weight (MTOW)",
      "Maximum mission payload",
      "Endurance with payload",
      "Cruise speed",
      "Maximum flight speed",
      "Practical ceiling",
      "Wind resistance",
      "Communications range",
      "Protection rating",
    ],
    tableNote:
      "Some Xeno-30 rows carry a source data-flag (values preserved verbatim from the published spec sheet); confirm with the supplier before ordering.",
    sections: [
      {
        heading: "What a heavy duty drone carries",
        body: "Each platform shares a common payload rail: lighting, loudspeaker, electro-optical gimbal, cargo pod and drop-release rack; the Xeno-100 adds an insulated container for cold-chain cargo. Missions map to three main flows:",
        bullets: [
          "Cargo and emergency supply delivery — cross-regional dispatch, disaster zones, islands and high-altitude areas",
          "Firefighting and rescue — drop devices, descent ropes and fire hoses",
          "Aerial surveying and scientific platforms — complex terrain, high-altitude and low-temperature environments",
        ],
      },
      {
        heading: "Compliance & airspace",
        body: "These are commercial civil UAV platforms. We confirm the applicable airworthiness, remote-ID and operating limits for your market (FAA Part 107, EASA or national schemes) with the supplier before shipment, and prepare the supporting documentation your program requires. Program-specific compliance such as NDAA is confirmed per order rather than assumed.",
      },
      {
        heading: "Sourcing, OEM/ODM & pricing",
        body: "Pricing depends on configuration, quantity and payload integration. We consolidate supplier quotes and manage the full cycle — supplier qualification, inspection and export logistics. Send your payload and mission requirements for a formal RFQ.",
      },
    ],
    faq: [
      {
        q: "How much payload can a heavy duty drone carry?",
        a: "Maximum mission payload is 30 kg on the Xeno-30, 60 kg on the Xeno-60 and 100 kg on the Xeno-100 (210 kg maximum take-off weight).",
      },
      {
        q: "What missions are heavy duty drones used for?",
        a: "Cargo and emergency supply delivery, firefighting and rescue, aerial surveying in complex terrain, and high-altitude or low-temperature research platforms.",
      },
      {
        q: "How long do they stay airborne?",
        a: "Endurance depends on payload: about 71 minutes empty on the Xeno-60 down to about 15 minutes at 100 kg on the Xeno-100.",
      },
      {
        q: "Can I integrate a custom payload?",
        a: "Yes — the payload rail supports lighting, loudspeaker, EO/IR gimbal, cargo pod and drop-release rack; the Xeno-100 adds an insulated container.",
      },
    ],
  },

  "rylen-vtol-fixed-wing-drones": {
    slug: "rylen-vtol-fixed-wing-drones",
    path: "/rylen-vtol-fixed-wing-drones",
    keyword: "vtol uav",
    eyebrow: "Long-Endurance VTOL Fixed-Wing Series",
    headline: "VTOL Fixed-Wing UAVs for Survey, Monitoring & Agriculture",
    metaTitle: "VTOL UAVs: Fixed-Wing Endurance with Vertical Take-Off",
    metaDescription:
      "VTOL fixed-wing UAV platforms from 15 to 50 kg MTOW with 2,400-3,800 mm wingspan and up to 8 h endurance. Runway-free take-off for mapping, monitoring and agriculture.",
    intro:
      "The Rylen series are hybrid VTOL fixed-wing UAVs: fixed wings give the endurance of a fixed-wing aircraft, and vertical lift removes the runway. 2,400-3,800 mm wingspan, 15-50 kg take-off weight and up to 8 hours endurance make them a fit for mapping, monitoring and agricultural inspection from confined sites.",
    products: ["rylen-15", "rylen-20", "rylen-50"],
    tableTitle: "VTOL fixed-wing comparison",
    specRows: [
      "Wingspan",
      "Overall length",
      "Maximum take-off weight (MTOW)",
      "Maximum mission payload",
      "Endurance",
      "Economical cruise speed",
      "Maximum flight speed",
      "Practical ceiling",
      "Wind resistance",
      "Protection rating",
    ],
    sections: [
      {
        heading: "VTOL fixed-wing architectures",
        body: "The Rylen platforms are hybrid VTOL fixed-wing aircraft — fixed wings for efficient cruise plus vertical lift for runway-free take-off and landing. Elsewhere in the market you will also find tail-sitter and tiltrotor designs; the trade-off is endurance, payload, speed and transition complexity. The table below compares the three Rylen platforms across wingspan, take-off weight, payload and endurance.",
      },
      {
        heading: "Take-off and recovery",
        body: "All three take off and land vertically, so they operate from a small pad or a vehicle roof with no catapult or runway — practical for mapping and monitoring teams working from confined sites.",
      },
      {
        heading: "Mission fit",
        bullets: [
          "Aerial surveying and mapping in complex terrain",
          "Security monitoring with single/double/triple-light gimbals and AI recognition",
          "Emergency reconnaissance in disaster or remote areas",
          "Environmental monitoring and agricultural inspection with light payloads",
        ],
      },
      {
        heading: "Sourcing, OEM/ODM & pricing",
        body: "Pricing depends on configuration, gimbal payload and quantity. We consolidate supplier quotes and manage supplier qualification, inspection and export logistics. Send your sensor and mission requirements for a formal RFQ.",
      },
    ],
    faq: [
      {
        q: "What is a VTOL fixed-wing UAV?",
        a: "A fixed-wing aircraft that takes off and lands vertically, so it needs no runway while keeping fixed-wing endurance and cruise efficiency.",
      },
      {
        q: "What wingspan do the Rylen platforms have?",
        a: "2,400 mm (Rylen-15), 3,700 mm (Rylen-20) and 3,800 mm (Rylen-50).",
      },
      {
        q: "How long do they stay airborne?",
        a: "From about 2 hours at full payload to 8 hours empty, depending on platform and payload.",
      },
      {
        q: "What can they carry?",
        a: "Maximum mission payload is 2.5 kg on the Rylen-15, 3 kg on the Rylen-20 and 15 kg on the Rylen-50.",
      },
    ],
  },

  "teso-tethered-uav-systems": {
    slug: "teso-tethered-uav-systems",
    path: "/teso-tethered-uav-systems",
    keyword: "tethered uav",
    eyebrow: "Tethered UAV System Series",
    headline: "Tethered UAV Systems for Lighting, Relay & Monitoring",
    metaTitle: "Tethered UAV Systems: 12h Endurance, DC 1,000 V",
    metaDescription:
      "Tethered UAV platforms with 12+ h endurance fed from a 40 kW ground unit at DC 1,000 V. Continuous lighting, emergency comms relay, facade work and 24-hour site monitoring.",
    intro:
      "The Teso series are tethered UAV systems: power and data run up the tether from a ground unit, so the aircraft holds station for 12 hours or more with no battery swap. 42-60 kg payload, DC 1,000 V 40 kW ground power and a 300 kg-tensile cable make them a fit for continuous lighting, emergency communications relay, facade work and round-the-clock site monitoring.",
    products: ["teso-30", "teso-60", "teso-100"],
    tableTitle: "Tethered UAV power & payload comparison",
    specRows: [
      "Maximum take-off weight (MTOW)",
      "Maximum mission payload",
      "Endurance",
      "Input voltage",
      "Output voltage",
      "Output power",
      "Cable operating current",
      "Cable tensile strength",
      "Cable reel speed",
      "Protection rating",
    ],
    sections: [
      {
        heading: "Four ways to use a tethered UAV",
        bullets: [
          "Tethered lighting and broadcast illumination for events and construction",
          "Emergency communications relay for large events and disaster response",
          "High-altitude and glass-facade cleaning and aerial work",
          "24-hour industrial and perimeter site monitoring with station-keeping",
        ],
      },
      {
        heading: "Power and tether",
        body: "The ground unit takes AC 380 V three-phase and outputs DC 1,000 V at 40 kW or more, feeding the aircraft through the tether cable (30 A operating current, 300 kg tensile strength, 0-2 m/s reel). Tether length is configuration-dependent and confirmed at RFQ; the platform holds station for 12 hours or more.",
      },
      {
        heading: "Sourcing, OEM/ODM & pricing",
        body: "Pricing depends on configuration, ground-unit setup and quantity. We consolidate supplier quotes and manage the full cycle — supplier qualification, inspection and export logistics. Send your endurance, payload and station-keeping requirements for a formal RFQ.",
      },
    ],
    faq: [
      {
        q: "How is a tethered UAV powered?",
        a: "From a ground power unit: AC 380 V three-phase input, DC 1,000 V output at 40 kW or more, delivered through the tether cable.",
      },
      {
        q: "How long can it stay airborne?",
        a: "12 hours or more continuously, powered through the tether with no battery swap.",
      },
      {
        q: "What payload can it carry?",
        a: "Maximum mission payload is 42 kg on the Teso-30 and 60 kg on the Teso-60 and Teso-100.",
      },
      {
        q: "What is the tether cable rated for?",
        a: "30 A operating current, 300 kg tensile strength and a 0-2 m/s reel; tether length is configuration-dependent.",
      },
    ],
  },
};
