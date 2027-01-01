import deContent from "@/content/blog/de.json";
import arContent from "@/content/blog/ar.json";
import esContent from "@/content/blog/es.json";
import frContent from "@/content/blog/fr.json";
import ptContent from "@/content/blog/pt.json";
import ruContent from "@/content/blog/ru.json";

/**
 * 工业无人机源头工厂技术专栏文章数据（全站 7 语种共享索引与详情页）。
 */
export const BLOG_POSTS: Record<
  string,
  {
    slug: string;
    title: string;
    date: string;
    tags: string[];
    excerpt: string;
    content: string;
  }
> = {
  "china-uav-supply-chain-guide": {
    slug: "china-uav-supply-chain-guide",
    title: "Vertical UAV Manufacturing: Composites to Flight",
    date: "2025-11-15",
    tags: ["Manufacturing", "Engineering"],
    excerpt:
      "How vertically integrated in-house workshops control airframe tolerances, tethered power reliability, and OEM lead times without multi-vendor handoffs. [TetherCore-100F (TC-GPS100F) tethered power station](/products/tether-gps-100f)",
    content: `Building flight-critical industrial UAV platforms requires tight alignment between composite structures, CNC metal interfaces, high-voltage power electronics, and final flight calibration. [Teso-60 (BT-XL60) tethered multirotor](/products/teso-60) When those stages are split across unrelated workshops, small dimensional or electrical mismatches compound into months of rework.

## The Four Integrated Workshops Under One Roof

### 1. Avionics, Power & SMT Workshop

Industrial tethered UAVs and NDT inspection platforms place far higher electrical demands on PCBs than hobbyist drones. Our ESD-controlled SMT and power electronics lines assemble flight-control carrier boards, 400–800 V DC ground-to-air converters, and EMI-shielded telemetry transceivers directly in-house.

Key capabilities:
- Automated SMT pick-and-place and reflow with 100% AOI verification
- 6 kW to 40 kW DC tethered ground power station assembly and load burn-in
- Conformal coating and EMI shielding for high-voltage substations and offshore wind farms
- Dual-core optical fiber telemetry integration

### 2. 5-Axis CNC & Precision Tooling

Structural motor mounts, quick-release payload locks, and stabilized gimbal frames require tight concentricity and flat datum surfaces. Running our own 5-axis CNC centers lets our mechanical engineers adjust a bracket geometry and verify it on CMM the same day.

Key capabilities:
- 5-axis CNC milling and turning in 7075-T6 aluminum, titanium, and 316L stainless steel
- ±0.01 mm critical bearing-seat and dovetail tolerances verified by CMM
- In-house composite mold fabrication and assembly jigs
- Hard anodizing, passivation, and IP55 gasket sealing

### 3. Carbon-Fiber Composites & Airframe Lab

Heavy-lift multirotors and long-endurance VTOL fixed-wing aircraft live or die by structural stiffness-to-weight ratio. Our climate-controlled prepreg layup room and autoclave curing lines mold one-piece carbon-fiber and epoxy-foam airframes with documented fiber-volume fraction and void control.

Key capabilities:
- Freezer-tracked T700 and T800 prepreg layup
- Autoclave and precision compression molding for one-piece airframes
- Ultrasonic non-destructive inspection for delamination and void content
- Static structural load testing and mass-balance matching

### 4. Harness, Propulsion & Flight Test Center

Every aircraft and mission payload converges in our final integration bays. Custom PTFE/silicone aerospace wire harnesses, aramid fiber-optic tether reels, and propulsion sets are assembled, dynamically balanced, thermally soaked, and flown before export crating.

Key capabilities:
- Custom aerospace wire harnesses with pull-force and continuity verification
- Automated tension-controlled fiber-optic tether spooling
- Dynamic motor and propeller thrust balancing
- Documented pre-delivery acceptance flight testing

## Why Vertical Integration Protects OEM Schedules

When composite molding, CNC machining, and power assembly run inside one engineering organization, three traditional failure modes disappear:

1. **Zero tolerance finger-pointing**: If a carbon boom meets an anodized 7075-T6 clamp, both parts share one master CAD model and one CMM inspection plan.
2. **Rapid EVT iteration**: Updating a payload mount or power-distribution board takes days on our own floor instead of weeks of external RFQ cycles.
3. **Unified traceability**: One serial number links the prepreg batch, CNC inspection report, burn-in log, and signed acceptance flight sheet.

## Starting an OEM Program With Our Factory

Share your STEP drawings, mission payload mass, operating environment, and target annual build rate. Our production engineers return a DFM review, tooling plan, and direct factory schedule within 24 hours.`,
  },
  "drone-component-sourcing-strategy": {
    slug: "drone-component-sourcing-strategy",
    title: "5 Engineering Criteria for an OEM UAV Factory",
    date: "2025-10-28",
    tags: ["OEM/ODM", "Engineering"],
    excerpt:
      "How industrial drone teams verify real factory equipment, Cpk capability, composite traceability, and flight-test infrastructure before locking production. [Teso-30 (BT-XL30) tethered multirotor](/products/teso-30)",
    content: `Selecting an OEM/ODM manufacturing partner for an industrial UAV platform is an engineering decision, not a catalog price comparison. [Xeno-30 (BT-Q30) heavy-lift multirotor](/products/xeno-30) Five concrete technical checks separate a vertically integrated factory from a brokered trading desk.

## 1. Verify In-House Equipment & Core Processes

Before releasing tooling funds, confirm which critical operations happen on the factory's own floor:
- Dedicated 5-axis CNC spindles and CMM inspection rooms
- Climate-controlled carbon-fiber prepreg storage and autoclave or compression presses
- ESD-protected SMT/PCBA lines and high-voltage load banks for tethered power units
- Dedicated indoor and outdoor flight-test zones

## 2. Inspect Process Capability Data (Cpk), Not Brochure Tolerances

Any brochure can print ±0.01 mm. A real manufacturing facility backs critical mating features—motor mount flatness, gimbal bearing seats, and quick-release locks—with measured CMM reports and Cpk trends from serial batches.

## 3. Audit Raw Material & Prepreg Traceability

Flight-critical airframes cannot rely on unverified carbon cloth or unscreened battery cells. Require batch-linked mill certificates showing:
- Exact carbon fiber grade (T300 vs. T700 vs. T800) and resin glass-transition temperature (Tg)
- Freezer out-time logs for prepreg rolls
- Alloy composition certs for 7075-T6 aluminum and titanium hardware
- Cell-matching and UN38.3 documentation for battery packs

## 4. Evaluate Full-Load Burn-In & Acceptance Flight Protocols

Static visual checks miss intermittent harness faults, thermal drift in 400–800 V DC tether converters, and gimbal vibration resonances. Confirm that every serial unit completes:
- Continuous full-load electrical burn-in for ground power stations and airborne DC-DC modules
- Dynamic motor/propeller balance checks
- Documented hover, telemetry, and payload acceptance flight logs tied to each unit's serial number

## 5. Confirm Direct Engineer-to-Engineer DFM Support

When your team talks directly to the production engineers running the molds and CNC machines, design flaws—like tight mold draft angles or unshielded high-current harness runs—are caught during DFM review rather than after tooling is cut.

## Realistic OEM Timeline

For a custom-tooled industrial UAV platform or NDT payload, plan six to eight weeks from DFM freeze to flight-qualified EVT delivery: two to three weeks for in-house mold and CNC fixture fabrication, two weeks for airframe curing, PCBA, and harness integration, and one to two weeks for CMM/AOI checks, thermal burn-in, and acceptance flight validation.`,
  },
  "quality-control-uav-manufacturing": {
    slug: "quality-control-uav-manufacturing",
    title: "In-House UAV Quality Control & Flight Acceptance",
    date: "2025-10-10",
    tags: ["Quality Control", "Manufacturing"],
    excerpt:
      "Inside our three-stage ISO 9001 factory inspection framework covering incoming materials, CMM/AOI process gates, burn-in, and flight acceptance logs. [Teso-60 (BT-XL60) tethered multirotor](/products/teso-60)",
    content: `Reliability in offshore wind inspection, firefighting logistics, and 24/7 tethered operations is engineered on the factory floor long before an aircraft reaches the field. [TetherCore-100F (TC-GPS100F) tethered power station](/products/tether-gps-100f) Our ISO 9001 quality system enforces three mandatory inspection stages on every serial build.

## The Three-Stage Factory QC Framework

### Stage 1: Incoming Material & Pre-Production Gate
- Drawing and GD&T freeze with production engineering sign-off
- Batch verification for carbon prepreg rolls, 7075-T6 alloys, and electronic components
- First Article Inspection (FAI) across CNC, composite, and PCBA sub-assemblies
- Fixture calibration and cure-cycle profile verification

### Stage 2: In-Process Workshop Controls
- Coordinate Measuring Machine (CMM) sampling on critical mechanical datums
- Automated Optical Inspection (AOI) and IPC-A-610 checks on every PCBA
- Statistical Process Control (SPC) tracking tool wear and laminate weight consistency
- Wire-harness crimp pull-force and hi-pot insulation resistance testing

### Stage 3: System Burn-In & Flight Acceptance
- Full-load thermal burn-in on 6 kW–40 kW tethered ground power stations
- Gimbal stabilization, radiometric calibration, and ultrasonic NDT probe verification
- Live acceptance flight test logging vibration spectra, current draw, and telemetry stability
- Export crating inspection and serial-linked documentation pack

## Critical Checkpoints by Subsystem

### Avionics & High-Voltage Tether Power
- IPC-A-610 Class 2/3 solder joint verification and conformal coating thickness checks
- 400–800 V DC isolation and surge protection testing
- Optical fiber insertion-loss testing on 100 m tether reels

### Precision CNC Structures
- CMM dimensional reports on bearing bores, folding arm hinges, and payload locks
- Anodizing thickness and salt-spray corrosion resistance verification for marine deployments

### Carbon-Fiber Airframes
- Ultrasonic scanning for internal voids and delamination
- Weight tolerance verification (±2% of nominal target)
- Proof-load structural deflection checks

## Documentation Shipped With Every Serial Number

Every finished aircraft, ground power station, and payload leaves our facility with:
- Certificate of Conformance (CoC)
- Material & prepreg lot traceability sheet
- CMM / AOI dimensional and electrical test records
- Signed acceptance flight & burn-in log`,
  },
  "vertical-uav-manufacturing-architecture": {
    slug: "vertical-uav-manufacturing-architecture",
    title: "Why Vertical Integration Wins in UAV Production",
    date: "2025-09-22",
    tags: ["Manufacturing", "Industry"],
    excerpt:
      "Why running composite airframes, 5-axis CNC, power electronics, and flight-test bays inside one factory beats fragmented subcontracting for industrial UAV programs. [Xeno-100 (BT-Q100) heavy-lift multirotor](/products/xeno-100)",
    content: `Industrial UAV platforms—especially heavy-lift multirotors, 400–800 V DC tethered systems, and airborne NDT inspection payloads—operate at the intersection of aerospace structures, high-voltage power conversion, and precision optics. [Teso-100 (BT-XL100) tethered multirotor](/products/teso-100) Building them reliably demands tight vertical integration.

## Why Fragmented Assembly Breaks Down

When an airframe is molded at one company, machined brackets come from a second, wire harnesses from a third, and final assembly happens at a trading office, every engineering revision stalls:
- Tolerance stack-ups appear only at final assembly, when parts are already finished.
- EMI interference between high-current motor lines and sensitive ultrasonic or thermal payloads cannot be debugged without simultaneous mechanical and PCB changes.
- Accountability vanishes when a field failure crosses subsystem boundaries.

## The Direct Factory Advantage

### Synchronized Mechanical & Electrical Iteration
On a vertically integrated factory floor, our CNC machinists, composite layup technicians, and avionics engineers work off one unified revision-controlled CAD and BOM database. A bracket stiffness upgrade or connector relocation moves from CAD update to machined hardware and bench test in days.

### High-Voltage & Payload Co-Engineering
Tethered UAV stations running 400–800 V DC over a 3.6 mm aramid fiber-optic cable require tightly coupled thermal management, slip-ring mechanics, and airborne DC-DC regulation. Designing and testing the ground station, tether drum, and airborne power module under one roof guarantees stable 24/7 operation.

### Protected IP & Consistent Serial Repeats
Keeping tooling, molds, firmware loading, and final calibration inside one controlled ISO 9001 facility protects OEM intellectual property and guarantees that unit #500 flies identically to unit #1.

## Built for Both Pilot Batches and Fleet Scale

Many industrial drone programs start with 10 to 50 units per year—far too specialized for mass consumer lines, yet demanding aerospace-grade consistency. Our modular production cells are purpose-built for high-mix, high-reliability industrial UAV manufacturing, scaling smoothly from EVT prototypes to recurring fleet deliveries.`,
  },
  "carbon-fiber-drone-parts-china": {
    slug: "carbon-fiber-drone-parts-china",
    title: "Carbon-Fiber UAV Airframes: Prepreg & Autoclave",
    date: "2025-09-05",
    tags: ["Materials", "Manufacturing"],
    excerpt:
      "An engineering guide from our composites lab covering T700/T800 prepreg layup, autoclave curing, void limits, and mold design for industrial UAV airframes. [Rylen-50 (BT-V50) VTOL fixed-wing](/products/rylen-50)",
    content: `Carbon-fiber composites define the payload capacity, wind resistance, and fatigue life of modern industrial UAVs. [Xeno-100 (BT-Q100) heavy-lift multirotor](/products/xeno-100) Choosing the right layup method, fiber grade, and curing cycle directly governs both flight performance and unit economics.

## Structural Airframe Families We Mold In-House

### Primary Load-Bearing Structures
- One-piece monocoque multirotor fuselages and heavy-lift center plates
- High-modulus carbon arms, booms, and VTOL wing spars
- Spring-damped ultrasonic NDT contact booms and landing skids

### Aerodynamic & Environmental Enclosures
- One-piece epoxy-foam / carbon-fiber VTOL wings and nacelles
- IP55 weather-sealed avionics canopies and gimbal shrouds

## Composite Processes on Our Factory Floor

### Prepreg Layup + Autoclave Curing
Best for: Flight-critical heavy-lift airframes, primary wing spars, and high-stiffness arms.
Strengths: Highest fiber-volume fraction (58–65%), void content below 1%, and repeatable aerospace-grade laminate consistency.

### Precision Compression Molding
Best for: Recurring serial production of brackets, shrouds, and medium-sized structural hubs.
Strengths: Fast cycle times, net-shape exterior surfaces, and tight part-to-part dimensional repeatability.

### Vacuum-Bagged Composite + Epoxy-Foam Core
Best for: Ultra-lightweight long-endurance VTOL wings and weather-sealed fuselages.
Strengths: Exceptional stiffness-to-weight ratio with lower tooling amortization for pilot and mid-volume programs.

## Key Quality Metrics Verified in Our Composites Lab

- Fiber volume fraction: 55–65% controlled by prepreg resin weight and cure pressure
- Void content: < 1% on primary flight structures verified via ultrasonic inspection
- Critical mounting interface tolerances: post-machined on 5-axis CNC to ±0.05 mm
- Laminate weight consistency: ±2% across serial production batches
- Glass transition temperature (Tg): matched to -40 °C to +60 °C field operating envelopes

## Practical DFM Guidance Before Cutting Molds

1. **Match process to load path**: Specify autoclave prepreg on flight-critical spars and heavy-lift frames; use compression molding or vacuum-bagged shells on non-structural fairings to optimize unit cost.
2. **Design for post-cure CNC datums**: Leave controlled machining stock at motor mounts and hinge interfaces so final hole positions are milled after curing rather than relying on hand-drilled templates.
3. **Plan mold tooling early**: Precision aluminum or steel composite molds typically require two to three weeks in our CNC tooling shop before the first cured fuselage comes off the press. Reviewing draft angles and split lines during DFM saves weeks down the line.`,
  },
};

export const LOCALIZED_POST_META: Record<
  string,
  Record<string, { title: string; excerpt: string }>
> = {
  de: {
    "china-uav-supply-chain-guide": {
      title: "Vertikale UAV-Fertigung: Carbon bis Flugtest",
      excerpt:
        "Wie vier integrierte Eigenwerkstätten Maßhaltigkeit, Hochvolt-Tether-Zuverlässigkeit und OEM-Lieferzeiten ohne Zwischenhändler sichern. [TetherCore-100F (TC-GPS100F) Fesseldrohnen-Bodenstation](/de/products/tether-gps-100f)",
    },
    "drone-component-sourcing-strategy": {
      title: "5 Kriterien für die Wahl eines OEM-UAV-Werks",
      excerpt:
        "Wie Industriekunden Maschinenpark, Cpk-Daten, Werkstoffrückverfolgbarkeit und Flugtest-Infrastruktur vor Produktionsstart prüfen. [Teso-30 Fesseldrohne (BT-XL30)](/de/products/teso-30)",
    },
    "quality-control-uav-manufacturing": {
      title: "Werks-QS bei UAV: Material bis Abnahmeflug",
      excerpt:
        "Einblick in unser dreistufiges ISO-9001-Prüfsystem von der Wareneingangskontrolle über CMM/AOI und Burn-in bis zum Flugprotokoll. [Teso-60 Fesseldrohne (BT-XL60)](/de/products/teso-60)",
    },
    "vertical-uav-manufacturing-architecture": {
      title: "Vertikale Integration in der UAV-Fertigung",
      excerpt:
        "Warum eigene Carbon-, 5-Achs-CNC-, Leistungselektronik- und Flugtestlinien fragmentierten Untervergaben klar überlegen sind. [Xeno-100 Schwerlast-Multirotor (BT-Q100)](/de/products/xeno-100)",
    },
    "carbon-fiber-drone-parts-china": {
      title: "Carbonfaser-UAV-Zellen: Prepreg & Autoklav",
      excerpt:
        "Praxisleitfaden aus unserem Verbundwerkstoff-Labor zu T700/T800-Prepreg, Autoklav-Aushärtung, Porenanteil und Formenbau. [Rylen-50 VTOL-Starrflügler (BT-V50)](/de/products/rylen-50)",
    },
  },
  es: {
    "china-uav-supply-chain-guide": {
      title: "Fabricación vertical UAV: compuestos a vuelo",
      excerpt:
        "Cómo cuatro talleres propios integrados garantizan tolerancias, potencia cautiva fiable y plazos OEM sin intermediarios. [estación de potencia TetherCore-100F (TC-GPS100F)](/es/products/tether-gps-100f)",
    },
    "drone-component-sourcing-strategy": {
      title: "5 criterios para elegir una fábrica OEM UAV",
      excerpt:
        "Cómo validar maquinaria propia, datos Cpk, trazabilidad de compuestos e infraestructura de pruebas de vuelo antes de fabricar. [Teso-30 UAV de anclaje (BT-XL30)](/es/products/teso-30)",
    },
    "quality-control-uav-manufacturing": {
      title: "Control de calidad interno y vuelo UAV",
      excerpt:
        "Nuestro marco ISO 9001 en tres etapas: materiales entrantes, inspección CMM/AOI, burn-in de carga completa y vuelo de aceptación. [Teso-60 UAV de anclaje (BT-XL60)](/es/products/teso-60)",
    },
    "vertical-uav-manufacturing-architecture": {
      title: "Integración vertical en manufactura UAV",
      excerpt:
        "Por qué unir compuestos, CNC de 5 ejes, electrónica de potencia y pruebas de vuelo en una sola planta supera la subcontratación. [Xeno-100 multirrotor de carga pesada (BT-Q100)](/es/products/xeno-100)",
    },
    "carbon-fiber-drone-parts-china": {
      title: "Fuselajes UAV de carbono: prepreg y autoclave",
      excerpt:
        "Guía de ingeniería de nuestro laboratorio de compuestos sobre prepreg T700/T800, curado en autoclave y diseño de moldes. [Rylen-50 VTOL ala fija (BT-V50)](/es/products/rylen-50)",
    },
  },
  fr: {
    "china-uav-supply-chain-guide": {
      title: "Fabrication verticale UAV : carbone au vol",
      excerpt:
        "Comment quatre ateliers intégrés sous un même toit maîtrisent tolérances, stations captives et délais OEM sans intermédiaires. [station d'alimentation TetherCore-100F (TC-GPS100F)](/fr/products/tether-gps-100f)",
    },
    "drone-component-sourcing-strategy": {
      title: "5 critères pour choisir une usine OEM UAV",
      excerpt:
        "Comment vérifier le parc machines, les données Cpk, la traçabilité composites et les bancs d'essai en vol avant l'outillage. [Teso-30 drone captif (BT-XL30)](/fr/products/teso-30)",
    },
    "quality-control-uav-manufacturing": {
      title: "Contrôle qualité interne et vol UAV",
      excerpt:
        "Notre système ISO 9001 en trois étapes : contrôle matière, CMM/AOI, rodage pleine charge et procès-verbal d'essai en vol. [Teso-60 drone captif (BT-XL60)](/fr/products/teso-60)",
    },
    "vertical-uav-manufacturing-architecture": {
      title: "Intégration verticale en production UAV",
      excerpt:
        "Pourquoi réunir composites, CNC 5 axes, électronique de puissance et essais en vol en interne surpasse la sous-traitance. [Xeno-100 multirotor forte charge (BT-Q100)](/fr/products/xeno-100)",
    },
    "carbon-fiber-drone-parts-china": {
      title: "Cellules UAV carbone : préimprégné & autoclave",
      excerpt:
        "Guide technique de notre atelier composites sur les grades T700/T800, la cuisson autoclave et la conception des moules. [Rylen-50 VTOL voilure fixe (BT-V50)](/fr/products/rylen-50)",
    },
  },
  pt: {
    "china-uav-supply-chain-guide": {
      title: "Fabricação vertical UAV: carbono ao voo",
      excerpt:
        "Como quatro oficinas próprias integradas controlam tolerâncias, energia cativa confiável e prazos OEM sem intermediários. [estação de alimentação TetherCore-100F (TC-GPS100F)](/pt/products/tether-gps-100f)",
    },
    "drone-component-sourcing-strategy": {
      title: "5 critérios para escolher fábrica OEM UAV",
      excerpt:
        "Como verificar máquinas próprias, dados Cpk, rastreabilidade de compósitos e infraestrutura de ensaio em voo antes de produzir. [Teso-30 UAV de amarração (BT-XL30)](/pt/products/teso-30)",
    },
    "quality-control-uav-manufacturing": {
      title: "Controle de qualidade interno e voo UAV",
      excerpt:
        "Nosso processo ISO 9001 em três fases: inspeção de entrada, CMM/AOI, burn-in em carga plena e teste de aceitação em voo. [Teso-60 UAV de amarração (BT-XL60)](/pt/products/teso-60)",
    },
    "vertical-uav-manufacturing-architecture": {
      title: "Integração vertical na fabricação UAV",
      excerpt:
        "Por que reunir compósitos, CNC 5 eixos, eletrônica de potência e ensaios em voo na mesma fábrica supera a terceirização. [Xeno-100 multirrotor de carga pesada (BT-Q100)](/pt/products/xeno-100)",
    },
    "carbon-fiber-drone-parts-china": {
      title: "Fuselagens UAV carbono: prepreg e autoclave",
      excerpt:
        "Guia técnico do nosso laboratório de compósitos sobre prepreg T700/T800, cura em autoclave, porosidade e projeto de moldes. [Rylen-50 VTOL asa fixa (BT-V50)](/pt/products/rylen-50)",
    },
  },
  ru: {
    "china-uav-supply-chain-guide": {
      title: "Вертикальное производство БПЛА: цех и полёт",
      excerpt:
        "Как четыре собственных цеха под одной крышей обеспечивают точность, надёжность привязного питания и сроки OEM без посредников. [станция питания TetherCore-100F (TC-GPS100F)](/ru/products/tether-gps-100f)",
    },
    "drone-component-sourcing-strategy": {
      title: "5 критериев выбора OEM-завода БПЛА",
      excerpt:
        "Как проверить станочный парк, данные Cpk, прослеживаемость углепластика и лётную базу до запуска оснастки. [Teso-30 привязной БПЛА (BT-XL30)](/ru/products/teso-30)",
    },
    "quality-control-uav-manufacturing": {
      title: "Заводской ОТК БПЛА и приёмочный полёт",
      excerpt:
        "Трёхступенчатая система ISO 9001: входной контроль, измерения КИМ/AOI, прогон под полной нагрузкой и лётный протокол. [Teso-60 привязной БПЛА (BT-XL60)](/ru/products/teso-60)",
    },
    "vertical-uav-manufacturing-architecture": {
      title: "Вертикальная интеграция выпуска БПЛА",
      excerpt:
        "Почему собственные цеха композитов, 5-осевой ЧПУ, силовой электроники и лётных испытаний превосходят разрозненный аутсорсинг. [Xeno-100 тяжёлый мультиротор (BT-Q100)](/ru/products/xeno-100)",
    },
    "carbon-fiber-drone-parts-china": {
      title: "Углепластик для БПЛА: препрег и автоклав",
      excerpt:
        "Инженерное руководство нашего композитного цеха по препрегам T700/T800, автоклавному формованию и проектированию оснастки. [Rylen-50 конвертоплан (BT-V50)](/ru/products/rylen-50)",
    },
  },
  ar: {
    "china-uav-supply-chain-guide": {
      title: "التصنيع المتكامل للطائرات: من الكربون للطيران",
      excerpt:
        "كيف تضمن أربع ورش تصنيع داخلية تحت سقف واحد دقة التفاوتات وموثوقية أنظمة الطاقة المربوطة ومواعيد التسليم دون وسطاء. [محطة طاقة TetherCore-100F (TC-GPS100F)](/ar/products/tether-gps-100f)",
    },
    "drone-component-sourcing-strategy": {
      title: "5 معايير لاختيار مصنع OEM للطائرات دون طيار",
      excerpt:
        "كيف تتحقق من المعدات الداخلية وبيانات Cpk وتتبّع المواد المركّبة وبنية اختبارات الطيران قبل بدء التصنيع. [Teso-30 طائرة مربوطة (BT-XL30)](/ar/products/teso-30)",
    },
    "quality-control-uav-manufacturing": {
      title: "ضبط الجودة الداخلي واختبار طيران UAV",
      excerpt:
        "إطار ISO 9001 من ثلاث مراحل: فحص المواد الواردة، وقياسات CMM/AOI، والاختبار بالحمل الكامل، وسجل قبول الطيران. [Teso-60 طائرة مربوطة (BT-XL60)](/ar/products/teso-60)",
    },
    "vertical-uav-manufacturing-architecture": {
      title: "التكامل الرأسي في تصنيع الطائرات الصناعية",
      excerpt:
        "لماذا يتفوّق دمج هياكل الكربون والتشغيل الخماسي CNC وإلكترونيات القدرة واختبارات الطيران داخل مصنع واحد على التعاقد المجزأ. [Xeno-100 طائرة متعددة المراوح (BT-Q100)](/ar/products/xeno-100)",
    },
    "carbon-fiber-drone-parts-china": {
      title: "هياكل الكربون للطائرات: البريبريغ والأوتوكلاف",
      excerpt:
        "دليل هندسي من مختبر المركّبات لدينا حول درجات T700/T800 والمعالجة بالأوتوكلاف ونسبة الفراغات وتصميم القوالب. [Rylen-50 طائرة VTOL ثابتة الجناح (BT-V50)](/ar/products/rylen-50)",
    },
  },
};

const TAG_LABELS: Record<string, Record<string, string>> = {
  de: {
    Manufacturing: "Fertigung",
    Engineering: "Engineering",
    "OEM/ODM": "OEM/ODM",
    "Quality Control": "Qualitätskontrolle",
    Industry: "Industrie",
    Materials: "Werkstoffe",
  },
  ru: {
    Manufacturing: "Производство",
    Engineering: "Инженерия",
    "OEM/ODM": "OEM/ODM",
    "Quality Control": "Контроль качества",
    Industry: "Отрасль",
    Materials: "Материалы",
  },
  es: {
    Manufacturing: "Fabricación",
    Engineering: "Ingeniería",
    "OEM/ODM": "OEM/ODM",
    "Quality Control": "Control de calidad",
    Industry: "Industria",
    Materials: "Materiales",
  },
  fr: {
    Manufacturing: "Fabrication",
    Engineering: "Ingénierie",
    "OEM/ODM": "OEM/ODM",
    "Quality Control": "Contrôle qualité",
    Industry: "Industrie",
    Materials: "Matériaux",
  },
  pt: {
    Manufacturing: "Fabricação",
    Engineering: "Engenharia",
    "OEM/ODM": "OEM/ODM",
    "Quality Control": "Controle de qualidade",
    Industry: "Indústria",
    Materials: "Materiais",
  },
  ar: {
    Manufacturing: "التصنيع",
    Engineering: "الهندسة",
    "OEM/ODM": "OEM/ODM",
    "Quality Control": "ضبط الجودة",
    Industry: "الصناعة",
    Materials: "المواد",
  },
};

export function localizedTag(tag: string, locale: string): string {
  return TAG_LABELS[locale]?.[tag] ?? tag;
}

const BODY_CONTENT: Record<string, Record<string, string>> = {
  de: deContent,
  ru: ruContent,
  es: esContent,
  fr: frContent,
  pt: ptContent,
  ar: arContent,
};

export function localizedPost<
  T extends { slug: string; title: string; excerpt: string; content: string },
>(post: T, locale: string): T {
  const meta = LOCALIZED_POST_META[locale]?.[post.slug];
  const body = BODY_CONTENT[locale]?.[post.slug];
  return {
    ...post,
    ...(meta ? { title: meta.title, excerpt: meta.excerpt } : {}),
    ...(body ? { content: body } : {}),
  } as T;
}
