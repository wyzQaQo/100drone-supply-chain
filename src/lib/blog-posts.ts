import deContent from "@/content/blog/de.json";
import arContent from "@/content/blog/ar.json";
import esContent from "@/content/blog/es.json";
import frContent from "@/content/blog/fr.json";
import ptContent from "@/content/blog/pt.json";
import ruContent from "@/content/blog/ru.json";

/**
 * Blog post data, shared by the index and the article route.
 *
 * `content` is markdown-lite: blank-line separated blocks, `## `/`### `
 * headings and `- ` bullets. The article route renders it with that parser.
 */
// Static blog posts data (SSG)
export const BLOG_POSTS: Record<string, {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  excerpt: string;
  content: string;
}> = {
  "china-uav-supply-chain-guide": {
    slug: "china-uav-supply-chain-guide",
    title: "The Complete Guide to China's UAV Supply Chain",
    date: "2025-11-15",
    tags: ["Supply Chain", "Manufacturing"],
    excerpt:
      "Understanding the manufacturing ecosystem that produces the majority of the world's commercial drone components.",
    content: `China's UAV manufacturing ecosystem is the most complete in the world. From basic electronic components to sophisticated flight controllers, from carbon fiber airframes to precision-machined gimbal parts — the entire supply chain exists within a 200-kilometer radius of the Pearl River Delta.

## The Four Manufacturing Hubs

### Shenzhen: Electronics & Innovation

Shenzhen is the undisputed capital of consumer electronics and drone innovation. The city houses thousands of PCB manufacturers, component distributors, and UAV R&D centers. DJI, the world's largest drone manufacturer, is headquartered here.

Key capabilities:
- PCB fabrication and assembly
- Flight controller design and production
- Sensor manufacturing (IMU, GPS, ultrasonic)
- Brushless motor production
- Electronic speed controller (ESC) manufacturing

### Dongguan: Precision Machining

Dongguan specializes in high-tolerance CNC machining, injection molding, and industrial connectors. The city's factories produce millions of precision parts annually for the global drone industry.

Key capabilities:
- 5-axis CNC machining (aluminum, titanium, steel)
- Precision injection molding
- Industrial connector manufacturing
- Surface treatment and finishing

### Suzhou: Advanced Materials

Suzhou has emerged as China's advanced materials hub, particularly for carbon fiber and composite fabrication. The city's factories serve aerospace and UAV industries with lightweight, high-strength components.

Key capabilities:
- Carbon fiber layup and fabrication
- Composite material R&D
- Precision mechanical engineering
- Aerospace-grade quality standards

### Changzhou: Wiring & Power Systems

Changzhou is a key manufacturing center for wiring harnesses, cable assemblies, and battery packs. The city's EV battery expertise translates directly to UAV power system applications.

Key capabilities:
- Custom wiring harnesses
- Cable assembly for UAV applications
- Li-Po / Li-Ion battery pack manufacturing
- Power distribution systems

## How to Access This Ecosystem

Navigating China's UAV supply chain alone is challenging. Language barriers, cultural differences, quality variability, and the sheer number of potential suppliers make it difficult for foreign companies to build reliable supply chains.

This is where a supply chain partner becomes essential — providing on-the-ground engineering support, supplier qualification, quality control, and logistics management.

## What Each Hub Is Actually Good At

The city list above is a map of capability, not a ranking. A few specifics make it usable.

Shenzhen's advantage is not that it makes the best flight controller — it is that a revised board can be fabricated, assembled and back in your hands inside a working week. That is what makes hardware iteration possible at all.

Dongguan's machine shops are tooled for aluminium and titanium at tolerances that consumer-electronics factories cannot hold. If a part needs a ±0.02 mm fit, this is the region that quotes it without a caveat.

Suzhou's composites cluster grew out of aerospace subcontracting, which is why the process documentation is closer to ISO 9001 industrial aerospace-style documentation than to consumer-goods habits. That matters more than the material price when the part is flight-critical.

Changzhou's battery and harness base came from the electric-vehicle industry. The cell chemistry knowledge transfers directly; the pack-level safety and thermal design transfers less directly, because a drone pack has different failure modes than a vehicle pack.

## What a Partner Actually Does

Three functions, in order of how much they save.

Supplier qualification is the largest. A first-time buyer cannot easily tell a factory that runs five CNC lines from one that brokers to a neighbour's machines, and the difference shows up three months into a production run.

Technical translation is the second. A drawing with a GD&T callout that the factory does not read the way you intended produces parts that are correct to their interpretation. Catching that before the tool is cut is the whole value.

Logistics consolidation is the third and the most visible: one export declaration, one freight booking, one set of documents, regardless of how many cities the parts came from.

## Starting a Programme

Send a BOM, a target unit cost and an annual volume. Those three numbers decide which hubs are candidates and whether the programme is worth a factory's schedule at all. A first response that quotes prices before asking about volume is a broker's response, not a manufacturer's.`,
  },
  "drone-component-sourcing-strategy": {
    slug: "drone-component-sourcing-strategy",
    title: "5 Strategies for Sourcing Drone Components from China",
    date: "2025-10-28",
    tags: ["Sourcing", "Strategy"],
    excerpt:
      "How to navigate China's component market, qualify suppliers, and build a reliable supply chain for your UAV program.",
    content: `Sourcing drone components from China requires a strategic approach. Here are five proven strategies for building a reliable supply chain.

## 1. Start with Supplier Qualification

Before placing any orders, invest in proper supplier qualification:
- On-site factory audits
- Quality management system review (ISO 9001)
- Production capability assessment
- Reference checks with existing customers

## 2. Understand Regional Specialization

Not all manufacturing hubs are equal. Match your requirements to the right region:
- Electronics and PCBs → Shenzhen
- Precision machining → Dongguan
- Carbon fiber and composites → Suzhou
- Wiring harnesses and batteries → Changzhou

## 3. Implement Multi-Tier Quality Control

Quality control should happen at multiple stages:
- Incoming material inspection
- In-line production inspection
- Pre-shipment final inspection
- Third-party testing when required

## 4. Consolidate and Manage Logistics

Managing logistics from multiple factories is complex. Work with a partner who can:
- Consolidate shipments from different suppliers
- Handle export documentation
- Manage customs clearance
- Arrange international freight

## 5. Build Long-Term Relationships

The best supply chains are built on long-term relationships:
- Regular factory visits
- Clear communication of quality expectations
- Fair pricing and payment terms
- Continuous improvement programs

A professional supply chain partner can implement all five strategies on your behalf, giving you one point of contact for the entire process.

## What Each Strategy Costs You to Skip

The strategies above are cheap to run and expensive to skip, which is why they survive budget pressure.

Supplier qualification is the clearest case. An on-site audit costs a few days of travel; a supplier who cannot hold tolerance costs a rejected shipment, a re-run, and the schedule slip that follows. Ask for the quality manual and the last two internal audit reports before you ask for a quote — a factory that cannot produce them on request is telling you something.

Regional specialisation is the second. A Shenzhen electronics house will quote a machined aluminium bracket, and it will even deliver one. It will not deliver it at the tolerance or the unit cost of a Dongguan machine shop, because that is not the process it runs every day. Quoting the right region is most of the way to quoting the right price.

Multi-tier quality control is the one buyers most often compress under deadline. Incoming inspection is the cheapest gate in the whole process: a wrong prepreg batch caught at goods-in costs a phone call, and the same batch caught at final assembly costs the whole build.

Logistics consolidation matters once you are buying from three cities. Three separate export declarations, three freight bookings and three sets of documents is three times the administrative surface for a customs error.

Long-term relationships are the least measurable and the most valuable. A supplier who knows your drawings will flag a design problem before quoting it; a supplier who has never seen you will build exactly what the drawing says, including the mistake.

## A Realistic Timeline

For a first order with a new supplier, plan on six to ten weeks from shortlist to shipment: two weeks of qualification and sampling, two to three weeks of tooling and first article, then production and freight. Buyers who plan for four weeks generally get the four-week version of the quality checks as well.`,
  },
  "quality-control-uav-manufacturing": {
    slug: "quality-control-uav-manufacturing",
    title: "Quality Control in Chinese UAV Manufacturing: A Practical Framework",
    date: "2025-10-10",
    tags: ["Quality Control", "Manufacturing"],
    excerpt:
      "What to inspect, when to inspect, and how to ensure your Chinese-manufactured drone components meet international standards.",
    content: `Quality control is the most critical aspect of sourcing UAV components from China. Without proper QC processes, even the best-designed components can fail in the field.

## The Three-Stage QC Framework

### Stage 1: Pre-Production
- Technical specification review
- Material verification
- First Article Inspection (FAI)
- Process capability assessment

### Stage 2: In-Production
- In-line inspection at critical process points
- Statistical Process Control (SPC)
- Daily quality reports
- Immediate corrective action when deviations occur

### Stage 3: Pre-Shipment
- AQL sampling inspection
- Dimensional verification
- Functional testing
- Packaging and labeling check
- Final quality documentation

## Critical Inspection Points by Component Type

### Electronic Components
- PCB visual inspection (IPC-A-610)
- Continuity and isolation testing
- X-ray inspection for BGA components
- Environmental stress screening

### Mechanical Components
- Dimensional accuracy (CMM)
- Surface finish verification
- Material certification
- Assembly fit testing

### Carbon Fiber Components
- Visual inspection for delamination
- Ultrasonic testing
- Weight verification
- Structural load testing

## Documentation Requirements

Every shipment should include:
- Certificate of Conformance (CoC)
- Material certifications
- Inspection reports
- Test data
- Traceability records

A qualified supply chain partner manages all of this on your behalf.

## What Actually Goes Wrong

Three failure modes account for most rejected UAV component shipments, and each is caught by a different stage of the framework above.

The first is a material substitution that passes visual inspection. A carbon tube wound from T300 instead of the specified T700 looks identical, weighs almost the same, and fails at a lower load. Weight verification and material certification catch it; a visual check never will.

The second is a process drift that appears mid-run. The first fifty parts are in tolerance and the next two hundred are not, because a tool wore or a cure cycle was shortened to clear a backlog. This is why in-process SPC matters more than final inspection — the final sample will show the drift, but only after the parts are already made.

The third is documentation that does not match the parts. A certificate of conformance is a claim, not evidence; it is only worth something if the inspection reports behind it are dated, signed and traceable to the serial numbers in the box.

## Setting the AQL

For UAV components, a general inspection level II with an AQL of 0.65 on critical characteristics and 1.5 on major ones is a reasonable starting point. Critical characteristics are the ones where a single failure grounds the aircraft — motor mount geometry, prop balance, battery connector retention. Do not accept a single AQL across every characteristic; it either over-inspects cosmetic parts or under-inspects structural ones.`,
  },
  "shenzhen-drone-ecosystem": {
    slug: "shenzhen-drone-ecosystem",
    title: "Why Shenzhen Dominates the Global Drone Industry",
    date: "2025-09-22",
    tags: ["Shenzhen", "Industry"],
    excerpt:
      "The unique combination of electronics expertise, manufacturing density, and supply chain speed that makes Shenzhen the world's drone capital.",
    content: `Shenzhen is not just a city — it's an ecosystem. The concentration of electronics expertise, manufacturing capability, and supply chain speed in this single city is unmatched anywhere in the world.

## The Numbers

- Over 90% of the world's consumer drones contain components manufactured in or around Shenzhen
- More than 600 drone-related companies operate in the city
- The electronics market in Huaqiangbei has over 50,000 vendors
- A PCB prototype can be manufactured in 24 hours
- Custom components can go from design to production in under a week

## The Ecosystem Advantage

### Speed
The proximity of component suppliers, PCB manufacturers, assembly houses, and testing facilities means iteration cycles are measured in days, not weeks or months.

### Density
Every component a drone needs — motors, ESCs, flight controllers, cameras, gimbals, batteries, frames — is manufactured within a 50km radius.

### Expertise
Decades of consumer electronics manufacturing have created a deep pool of engineering talent and production expertise that directly transfers to UAV manufacturing.

## How to Leverage Shenzhen

International companies can access this ecosystem through:
1. Direct supplier engagement (requires Chinese-speaking staff)
2. Sourcing agents (variable quality and accountability)
3. Professional supply chain partners (comprehensive service, single point of contact)

The right approach depends on your scale, technical requirements, and long-term strategy.

## What the Speed Actually Buys You

The iteration speed in Shenzhen changes what is worth designing. In a supply chain where a revised bracket takes a week rather than a quarter, it becomes rational to prototype three variants instead of specifying one perfectly on paper — the physical comparison is cheaper than the analysis.

It also changes what a schedule slip costs. A factory that can re-run a PCB in 24 hours absorbs a design error that would otherwise consume a month. Buyers used to European or North American lead times routinely over-plan buffer here, and then under-plan the one step that is genuinely slow: the qualification and documentation work, which no amount of local density accelerates.

## Where the Ecosystem Does Not Help

Three things the cluster cannot solve, and buyers should budget for separately.

Intellectual property protection is the first. Physical proximity cuts both ways: the same supplier network that lets you iterate quickly also lets a competing buyer reach the same tooling. Structural and firmware-level differentiation is worth more here than in a supply chain where copying is slow.

Second, English-language engineering communication is uneven. The capability is concentrated in factories whose commercial staff may not read a drawing note. A written specification that survives without interpretation is worth the extra day it takes to write.

Third, the ecosystem is optimised for consumer-electronics volumes. If your programme is fifty units a year, you are a small customer to most of these factories and will be scheduled accordingly. A sourcing partner's existing order book is often the only thing that makes a small programme worth a factory's attention.

## Reading the Cluster

Huaqiangbei is worth visiting once even if you never buy there. The market is a physical index of what is currently cheap and available: components that appear in volume on those stalls are components whose supply chain has already matured. It is a faster read on the state of the industry than most published market reports.`,
  },
  "carbon-fiber-drone-parts-china": {
    slug: "carbon-fiber-drone-parts-china",
    title: "Carbon Fiber UAV Components: Sourcing from China",
    date: "2025-09-05",
    tags: ["Materials", "Components"],
    excerpt:
      "A procurement guide for carbon fiber airframe parts, including supplier qualification, quality standards, and cost considerations.",
    content: `Carbon fiber is the material of choice for high-performance UAV airframes, offering exceptional strength-to-weight ratio, stiffness, and fatigue resistance. China has become a major producer of carbon fiber components for the global drone industry.

## Types of Carbon Fiber Components

### Structural
- Airframe tubes and booms
- Motor mounts
- Landing gear
- Center plates and frames
- Wing spars

### Aerodynamic
- Propeller blades
- Fairings and cowlings
- Control surfaces

## Manufacturing Processes

### Prepreg Layup + Autoclave
Best for: High-performance, aerospace-grade components
Pros: Highest strength-to-weight, consistent quality
Cons: Higher cost, longer lead times

### Wet Layup + Vacuum Bagging
Best for: Medium-performance, cost-sensitive applications
Pros: Lower tooling cost, good quality
Cons: More variability, requires skilled labor

### Compression Molding
Best for: High-volume production
Pros: Fast cycle times, consistent
Cons: Higher tooling investment

## Quality Standards

Key quality indicators for carbon fiber UAV parts:
- Fiber volume fraction (typically 55-65%)
- Void content (< 1% for aerospace)
- Dimensional tolerance (±0.1mm typical)
- Surface finish (visual inspection)
- Weight consistency (±2% of target)

## Cost Factors

- Material grade (T300 vs T700 vs T800)
- Manufacturing process (autoclave vs wet layup)
- Production volume (tooling amortization)
- Quality requirements (aerospace vs industrial)
- Post-processing (drilling, bonding, coating)

A supply chain partner can help you navigate these variables and find the right manufacturer for your specific carbon fiber requirements.

## Specifying a Carbon Part Without Over-Specifying It

The most common procurement mistake on carbon components is specifying an aerospace-grade part for an industrial application. Void content below 1% and autoclave cure are real requirements on a flight-critical spar; on a battery tray or a landing-gear leg they add cost and lead time for a margin of strength the design does not use.

A workable rule: specify autoclave and sub-1% void where a single-part failure ends the mission, and accept vacuum-bagged wet layup everywhere else. Ask the factory which process it runs by default — most will quote the one their line is tooled for, and that is usually the cheaper and faster option.

## Reading a Material Certificate

A carbon certificate should name the fibre grade, the fabric areal weight, the resin system and the cure schedule. It should also carry a batch number that matches the label on the roll the parts were cut from. Certificates that state only "carbon fibre, high strength" are marketing documents rather than traceability documents, and they will not survive an audit.

Two numbers worth checking against your drawing: fibre volume fraction, which should sit between 55% and 65%, and the glass transition temperature of the cured laminate, which tells you the service temperature ceiling. A part that passes dimensional inspection and then softens in a hot avionics bay has failed, and no dimensional check will predict it.

## Tooling Is the Real Lead Time

First-article lead time on a carbon part is dominated by tooling, not by layup. A new mould typically takes two to four weeks before the first part exists, and that clock does not shrink with order volume — it is the same mould for ten parts or ten thousand.

Plan the tooling review into the schedule explicitly. A mould that is dimensionally correct but has the wrong draft angle will produce parts that cannot be released, and the fix is a new mould rather than a process adjustment. Reviewing the tool design before it is cut costs a day; discovering the problem at first article costs a month.`,
  },
};


// Titles and excerpts are the article's H1 and lead paragraph, so a Russian or
// Arabic reader was getting an English H1 above machine-untouched English body
// text. The body copy itself is still English (a translation project, not a
// code fix); the headline and summary at least identify the page in-language.
export const LOCALIZED_POST_META: Record<string, Record<string, { title: string; excerpt: string }>> = {
  "de": {
    "china-uav-supply-chain-guide": {
      "title": "Leitfaden zur UAV-Lieferkette in China",
      "excerpt": "Lernen Sie die vier chinesischen Fertigungscluster für Drohnenelektronik, CNC-Teile, Carbonfaser und Energiesysteme kennen."
    },
    "drone-component-sourcing-strategy": {
      "title": "5 Strategien für die Beschaffung von Drohnenkomponenten",
      "excerpt": "Ein praxiserprobter Leitfaden für B2B-Einkäufer: Lieferantenqualifizierung, Werksaudits und mehrstufige Qualitätskontrolle."
    },
    "quality-control-uav-manufacturing": {
      "title": "Qualitätskontrolle in der UAV-Fertigung in China",
      "excerpt": "Wie Sie Fertigungslinien, Toleranzen, AQL-Stichproben und Rückverfolgbarkeit vor dem Versand zuverlässig absichern."
    },
    "shenzhen-drone-ecosystem": {
      "title": "Warum Shenzhen die globale Drohnenindustrie prägt",
      "excerpt": "Wie das Elektronik- und Prototypen-Cluster in Shenzhen Entwicklungszyklen verkürzt und worauf Einkäufer achten sollten."
    },
    "carbon-fiber-drone-parts-china": {
      "title": "Carbonfaser-Bauteile für UAV aus China beschaffen",
      "excerpt": "Verfahren, Werkstoffzertifikate, Toleranzen und realistische Werkzeuglaufzeiten für Drohnenstrukturen aus Carbon."
    }
  },
  "es": {
    "china-uav-supply-chain-guide": {
      "title": "Guía Completa de la Cadena de Suministro de UAV de China",
      "excerpt": "Comprenda el ecosistema manufacturero que produce la mayor parte de los componentes comerciales de drones del mundo."
    },
    "drone-component-sourcing-strategy": {
      "title": "5 Estrategias para Abastecerse de Componentes de Drones en China",
      "excerpt": "Un marco práctico para compradores B2B: selección de proveedores, auditorías y control de calidad."
    },
    "quality-control-uav-manufacturing": {
      "title": "Control de Calidad en la Fabricación de UAV en China: Un Marco Práctico",
      "excerpt": "Cómo verificar líneas de producción, tolerancias y trazabilidad antes del envío."
    },
    "shenzhen-drone-ecosystem": {
      "title": "Por Qué Shenzhen Domina la Industria Global de Drones",
      "excerpt": "El clúster de componentes, talento e iteración de prototipos que ninguna otra región replica."
    },
    "carbon-fiber-drone-parts-china": {
      "title": "Componentes de Fibra de Carbono para UAV: Abastecimiento desde China",
      "excerpt": "Grados de material, procesos de curado y qué exigir en las especificaciones."
    }
  },
  "fr": {
    "china-uav-supply-chain-guide": {
      "title": "Guide Complet de la Chaîne d'Approvisionnement UAV en Chine",
      "excerpt": "Comprendre l'écosystème industriel qui produit la majorité des composants de drones commerciaux mondiaux."
    },
    "drone-component-sourcing-strategy": {
      "title": "5 Stratégies pour S'Approvisionner en Composants de Drones en Chine",
      "excerpt": "Un cadre pratique pour les acheteurs B2B : sélection des fournisseurs, audits et contrôle qualité."
    },
    "quality-control-uav-manufacturing": {
      "title": "Contrôle Qualité dans la Fabrication de UAV en Chine : Un Cadre Pratique",
      "excerpt": "Comment vérifier les lignes de production, les tolérances et la traçabilité avant expédition."
    },
    "shenzhen-drone-ecosystem": {
      "title": "Pourquoi Shenzhen Domine l'Industrie Mondiale du Drone",
      "excerpt": "Le cluster de composants, de talents et d'itération de prototypes qu'aucune autre région ne reproduit."
    },
    "carbon-fiber-drone-parts-china": {
      "title": "Pièces de Drone en Fibre de Carbone : S'Approvisionner en Chine",
      "excerpt": "Grades de matériaux, procédés de cuisson et exigences à inscrire au cahier des charges."
    }
  },
  "pt": {
    "china-uav-supply-chain-guide": {
      "title": "Guia Completo da Cadeia de Suprimentos de UAV da China",
      "excerpt": "Entenda o ecossistema industrial que produz a maior parte dos componentes comerciais de drones do mundo."
    },
    "drone-component-sourcing-strategy": {
      "title": "5 Estratégias para Comprar Componentes de Drones na China",
      "excerpt": "Um framework prático para compradores B2B: seleção de fornecedores, auditorias e controle de qualidade."
    },
    "quality-control-uav-manufacturing": {
      "title": "Controle de Qualidade na Fabricação de UAV na China: Um Framework Prático",
      "excerpt": "Como verificar linhas de produção, tolerâncias e rastreabilidade antes do embarque."
    },
    "shenzhen-drone-ecosystem": {
      "title": "Por Que Shenzhen Domina a Indústria Global de Drones",
      "excerpt": "O cluster de componentes, talento e iteração de protótipos que nenhuma outra região replica."
    },
    "carbon-fiber-drone-parts-china": {
      "title": "Peças de Fibra de Carbono para UAV: Fornecimento da China",
      "excerpt": "Graus de material, processos de cura, tolerâncias e tudo o que deve constar da especificação antes de encomendar peças de fibra de carbono na China."
    }
  },
  "ru": {
    "china-uav-supply-chain-guide": {
      "title": "Полное руководство по цепочке поставок БПЛА из Китая",
      "excerpt": "Как устроена производственная экосистема, выпускающая большую часть мировых компонентов для коммерческих дронов."
    },
    "drone-component-sourcing-strategy": {
      "title": "5 стратегий закупки компонентов дронов в Китае",
      "excerpt": "Практическая схема для B2B-закупщиков: отбор поставщиков, аудиты и контроль качества."
    },
    "quality-control-uav-manufacturing": {
      "title": "Контроль качества при производстве БПЛА в Китае: практическая схема",
      "excerpt": "Как проверять производственные линии, допуски и прослеживаемость до отгрузки."
    },
    "shenzhen-drone-ecosystem": {
      "title": "Почему Шэньчжэнь доминирует в мировой индустрии дронов",
      "excerpt": "Кластер компонентов, кадров и быстрой итерации прототипов, который не воспроизводит ни один другой регион."
    },
    "carbon-fiber-drone-parts-china": {
      "title": "Детали дронов из углеволокна: закупка в Китае",
      "excerpt": "Марки материала, режимы отверждения, допуски и всё, что нужно зафиксировать в спецификации перед заказом углепластиковых деталей в Китае."
    }
  },
  "ar": {
    "china-uav-supply-chain-guide": {
      "title": "الدليل الكامل لسلسلة توريد الطائرات دون طيار من الصين",
      "excerpt": "فهم المنظومة الصناعية التي تنتج معظم مكوّنات الطائرات التجارية دون طيار في العالم."
    },
    "drone-component-sourcing-strategy": {
      "title": "5 استراتيجيات لشراء مكوّنات الطائرات دون طيار من الصين",
      "excerpt": "إطار عملي لمشتري الشركات: كيفية اختيار المورّدين وإجراء التدقيق وضبط الجودة وتأمين الشحن عند شراء مكوّنات الطائرات دون طيار من الصين."
    },
    "quality-control-uav-manufacturing": {
      "title": "ضبط الجودة في تصنيع الطائرات دون طيار في الصين: إطار عملي",
      "excerpt": "كيف تتحقق من خطوط الإنتاج والتفاوتات والتتبّع قبل الشحن، وما الوثائق التي يجب أن تطلبها من المورّد الصيني لإثبات ذلك."
    },
    "shenzhen-drone-ecosystem": {
      "title": "لماذا تهيمن شنتشن على صناعة الطائرات دون طيار العالمية",
      "excerpt": "تجمع المكوّنات والكفاءات وسرعة تكرار النماذج الأولية الذي لا تحاكيه أي منطقة أخرى."
    },
    "carbon-fiber-drone-parts-china": {
      "title": "أجزاء الطائرات دون طيار من ألياف الكربون: التوريد من الصين",
      "excerpt": "درجات المادة وعمليات المعالجة والتفاوتات وما يجب اشتراطه في المواصفات قبل إرسال طلب عرض السعر لمورّد صيني."
    }
  }
};

// Category chips shown above each headline. They read as English labels on
// every locale, so the chip is the one piece of English left once the body is
// translated.
const TAG_LABELS: Record<string, Record<string, string>> = {
  de: {
    "Supply Chain": "Lieferkette",
    Manufacturing: "Fertigung",
    Sourcing: "Beschaffung",
    Strategy: "Strategie",
    "Quality Control": "Qualitätskontrolle",
    Shenzhen: "Shenzhen",
    Industry: "Branche",
    Materials: "Werkstoffe",
    Components: "Komponenten",
  },
  ru: {
    "Supply Chain": "Цепочка поставок",
    Manufacturing: "Производство",
    Sourcing: "Закупки",
    Strategy: "Стратегия",
    "Quality Control": "Контроль качества",
    Shenzhen: "Шэньчжэнь",
    Industry: "Отрасль",
    Materials: "Материалы",
    Components: "Компоненты",
  },
  es: {
    "Supply Chain": "Cadena de suministro",
    Manufacturing: "Fabricación",
    Sourcing: "Aprovisionamiento",
    Strategy: "Estrategia",
    "Quality Control": "Control de calidad",
    Shenzhen: "Shenzhen",
    Industry: "Industria",
    Materials: "Materiales",
    Components: "Componentes",
  },
  fr: {
    "Supply Chain": "Chaîne d'approvisionnement",
    Manufacturing: "Fabrication",
    Sourcing: "Sourcing",
    Strategy: "Stratégie",
    "Quality Control": "Contrôle qualité",
    Shenzhen: "Shenzhen",
    Industry: "Industrie",
    Materials: "Matériaux",
    Components: "Composants",
  },
  pt: {
    "Supply Chain": "Cadeia de abastecimento",
    Manufacturing: "Fabrico",
    Sourcing: "Aprovisionamento",
    Strategy: "Estratégia",
    "Quality Control": "Controlo da qualidade",
    Shenzhen: "Shenzhen",
    Industry: "Indústria",
    Materials: "Materiais",
    Components: "Componentes",
  },
  ar: {
    "Supply Chain": "سلسلة التوريد",
    Manufacturing: "التصنيع",
    Sourcing: "التوريد",
    Strategy: "الاستراتيجية",
    "Quality Control": "ضبط الجودة",
    Shenzhen: "شنتشن",
    Industry: "الصناعة",
    Materials: "المواد",
    Components: "المكوّنات",
  },
};

export function localizedTag(tag: string, locale: string): string {
  return TAG_LABELS[locale]?.[tag] ?? tag;
}

// Article bodies, per locale. Titles and excerpts were translated first and
// live in LOCALIZED_POST_META above; the body copy stayed English, so a reader
// on /ru/blog/... got a Russian headline over four thousand words of English.
// The bodies live in src/content/blog/<locale>.json, keyed by slug.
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
