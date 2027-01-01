export const SITE = {
  name: "100UAV",
  tagline: "Industrial UAV & Payload Manufacturer",
  description:
    "Direct industrial UAV manufacturer building tethered drone power stations, offshore wind & solar NDT payloads, carbon-fiber airframes, and 5-axis CNC subsystems in-house.",
  url: "https://100uav.com",
  email: "sales@100uav.com",
  whatsapp: "+17864082951",
  whatsappDisplay: "+1 (786) 408-2951",
  whatsappUrl: "https://wa.me/17864082951",
  location: "ISO 9001 Industrial UAV Facility",
  foundingYear: 2018,
};

export const NAV_ITEMS = [
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Manufacturing", href: "/supply-chain" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const SEO_KEYWORDS = [
  "industrial UAV manufacturer",
  "OEM drone factory",
  "tethered UAV ground power station manufacturer",
  "carbon fiber drone airframe factory",
  "5-axis CNC UAV components",
  "wind turbine NDT drone payload",
  "solar PV thermal inspection gimbal",
  "heavy-lift multirotor UAV manufacturer",
  "VTOL fixed-wing drone OEM",
  "custom drone wiring harness factory",
  "UAV payload integration manufacturer",
  "drone ground support equipment factory",
  "autoclave carbon fiber airframe production",
  "ISO 9001 UAV manufacturing facility",
  "direct UAV OEM ODM factory",
  "fiber-optic tethered drone system",
  "ultrasonic thickness NDT UAV payload",
  "industrial drone propulsion assembly",
  "commercial UAV flight testing facility",
  "direct factory industrial drones",
];

/**
 * 工厂内部四大自建核心制造车间，用于首页制造能力展示与 /supply-chain 工厂能力页渲染。
 */
export const PRODUCTION_WORKSHOPS = [
  {
    id: "avionics",
    name: "Avionics, Power & SMT Workshop",
    specialty: "400–800 V DC Power, Flight Control, PCBA, EMI Shielding",
    description:
      "Dedicated ESD-controlled SMT and power electronics lines building tethered ground power converters, flight-control integration boards, and EMI-hardened telemetry modules with 100% AOI verification.",
  },
  {
    id: "cnc",
    name: "5-Axis CNC & Precision Tooling",
    specialty: "7075-T6 Aluminum, Titanium Gimbal Mounts, ±0.01 mm CMM",
    description:
      "In-house 5-axis CNC machining centers fabricating structural brackets, quick-release payload locks, motor mounts, and waterproof housings verified on coordinate measuring machines (CMM).",
  },
  {
    id: "composites",
    name: "Carbon-Fiber Composites & Airframe Lab",
    specialty: "Prepreg Layup, Autoclave Curing, One-Piece Airframe Molding",
    description:
      "Climate-controlled prepreg layup rooms and autoclave curing lines producing lightweight, high-stiffness carbon-fiber and epoxy-foam industrial airframes with ultrasonic void inspection.",
  },
  {
    id: "assembly",
    name: "Harness, Propulsion & Flight Test Center",
    specialty: "Aerospace Harnesses, Fiber Tether Spooling, Acceptance Flight Test",
    description:
      "Final assembly bays for custom silicone/PTFE wire harnesses, aramid fiber-optic tether drums, dynamic thrust balancing, full-load burn-in, and pre-delivery flight acceptance testing.",
  },
] as const;

export const SERVICES = [
  {
    id: "avionics-power",
    title: "Avionics, Power & Harness Production",
    subtitle: "PCBA · WIRE HARNESS · TETHER POWER · BATTERIES",
    description:
      "In-house fabrication of high-voltage 400–800 V DC tethered power units, industrial flight-control assemblies, custom aerospace-grade wire harnesses, and high-discharge battery packs.",
    features: [
      "ESD-controlled SMT & industrial PCBA production",
      "Custom PTFE/silicone aerospace wiring harnesses",
      "400–800 V DC tethered power & fiber-optic reel assemblies",
      "High-rate Li-Po / Li-Ion smart battery pack integration",
      "100% automated optical inspection (AOI) & load burn-in",
    ],
    icon: "CircuitBoard",
  },
  {
    id: "mechanical-parts",
    title: "5-Axis CNC & Composite Airframes",
    subtitle: "CNC · CARBON FIBER · AUTOCLAVE · TOOLING",
    description:
      "Direct factory manufacturing of precision structural hardware — from ±0.01 mm 5-axis CNC aluminum and titanium brackets to one-piece carbon-fiber airframes cured in our autoclave lab.",
    features: [
      "5-axis CNC machining (7075-T6 aluminum, titanium, stainless)",
      "Prepreg carbon-fiber layup & autoclave airframe molding",
      "In-house mold fabrication & rapid fixture tooling",
      "Hard anodizing, sealing & IP55 environmental protection",
      "CMM dimensional inspection & ultrasonic composite NDT",
    ],
    icon: "Gear",
  },
  {
    id: "payload-integration",
    title: "Payload & NDT System Integration",
    subtitle: "EO/IR · THERMAL · ULTRASONIC NDT · GIMBAL",
    description:
      "Mechanical, electrical, and firmware integration of radiometric 640×512 thermal gimbals, airborne ultrasonic thickness (UT) probes, and mission sensors directly on our assembly floor.",
    features: [
      "2-axis & 3-axis stabilized EO/IR thermal gimbals",
      "Airborne ultrasonic thickness (UT) NDT contact booms",
      "Custom CNC quick-release mounts & vibration isolation",
      "MAVLink / SDK telemetry & power-bus integration",
      "Bench calibration & live flight payload validation",
    ],
    icon: "Crosshair",
  },
  {
    id: "ground-support",
    title: "Ground Support & Tether Stations",
    subtitle: "TETHER BOX · GCS · LAUNCH · TEST RIGS",
    description:
      "Complete ground infrastructure manufactured in-house, including 6 kW–40 kW tethered ground power stations, rugged ground control consoles, launch rails, and field maintenance kits.",
    features: [
      "6 kW to 40 kW DC tethered ground power stations",
      "Automated tension-controlled fiber-optic tether reels",
      "Rugged portable ground control stations (GCS)",
      "Pneumatic & rail launch systems for fixed-wing UAVs",
      "Custom flight cases, spare kits & bench test rigs",
    ],
    icon: "Wrench",
  },
  {
    id: "oem-quality-assurance",
    title: "OEM/ODM Engineering & Flight QA",
    subtitle: "DFM · ISO 9001 · FLIGHT TEST · EXPORT",
    description:
      "End-to-end OEM and ODM manufacturing from drawing review and EVT prototyping to ISO 9001 serial production, full-load burn-in, acceptance flight testing, and direct global dispatch.",
    features: [
      "Direct factory DFM review & structural weight optimization",
      "ISO 9001 documented lot & material traceability",
      "First-article inspection (FAI) & in-process SPC control",
      "Full-load environmental burn-in & flight acceptance logs",
      "Custom export crating & direct international factory dispatch",
    ],
    icon: "Shield",
  },
];

export const CLIENT_TIERS = [
  {
    tier: "Drone OEMs & Brands",
    description:
      "Private-label and custom-engineered airframes, power modules, and sub-assemblies built directly on our production lines — cutting development lead time with zero middleman markup.",
    examples: [
      "Industrial & commercial UAV brands",
      "Tethered & inspection drone developers",
      "Specialized payload manufacturers",
    ],
  },
  {
    tier: "System Integrators",
    description:
      "Flight-ready industrial platforms, 400–800 V DC tethered power stations, and calibrated wind/solar NDT payloads delivered with mechanical CAD, SDK protocols, and direct engineering support.",
    examples: [
      "Offshore wind & solar PV inspection integrators",
      "Grid, pipeline & infrastructure contractors",
      "Industrial aerial robotics solution providers",
    ],
  },
  {
    tier: "Enterprise & Public-Safety Fleets",
    description:
      "Direct factory fleet production for continuous field operations, backed by long-term spare-parts availability, lot-level quality records, and lifecycle engineering support.",
    examples: [
      "Emergency response & firefighting fleets",
      "Energy & utility inspection operators",
      "High-altitude logistics & aerial survey teams",
    ],
  },
];

export const STATS = [
  { value: 18, suffix: "+", label: "In-House Production Cells" },
  { value: 100, suffix: "%", label: "Flight & Load Tested" },
  { value: 30, suffix: "+", label: "Countries Delivered" },
  { value: 98, suffix: "%", label: "On-Time Factory Dispatch" },
];
