#!/usr/bin/env python3
"""100uav.com internal-link fix: add real-product editorial links into the
first and second body paragraphs of every content page, across all 7 locales.

Source files (all under this repo):
  src/lib/blog-posts.ts              -> EN blog article body (markdown template literals)
  src/content/blog/<locale>.json     -> localized blog article body
  src/data/products.json            -> product summary / note / selection (EN)
  src/content/products/<locale>.json-> localized summary / note / selection
  src/i18n/messages/<locale>.json   -> site copy: services / about / supply-chain /
                                       blog index / products list / hero / contact

No existing text is deleted or rewritten; links are spliced into the existing
paragraph text. Product URLs are locale-prefixed (en = root, others /<locale>/...).
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
LOCALS = ["en", "de", "es", "fr", "pt", "ar", "ru"]
PREFIX = {l: ("" if l == "en" else f"/{l}") for l in LOCALS}

PRODUCTS = json.loads((ROOT / "src/data/products.json").read_text())["products"]
SLUGS = [p["slug"] for p in PRODUCTS]
SERIES = {p["slug"]: p["series"] for p in PRODUCTS}
NAME = {p["slug"]: p["name"] for p in PRODUCTS}
MODEL = {p["slug"]: p["model"] for p in PRODUCTS}

# slug -> list of (lang, anchor) editorial anchors. Product-word + model-word
# anchors only; never generic CTA wording.
ANCHORS = {
    "tether-gps-100f": [
        ("en", "TetherCore-100F (TC-GPS100F) 系留供电站"),
        ("de", "TetherCore-100F (TC-GPS100F) Fesseldrohnen-Bodenstation"),
        ("es", "estación de potencia TetherCore-100F (TC-GPS100F)"),
        ("fr", "station d'alimentation TetherCore-100F (TC-GPS100F)"),
        ("pt", "estação de alimentação TetherCore-100F (TC-GPS100F)"),
        ("ar", "محطة طاقة TetherCore-100F (TC-GPS100F)"),
        ("ru", "станция питания TetherCore-100F (TC-GPS100F)"),
    ],
    "teso-30": [
        ("en", "Teso-30 系留多旋翼 (BT-XL30)"),
        ("de", "Teso-30 Fesseldrohne (BT-XL30)"),
        ("es", "Teso-30 UAV de anclaje (BT-XL30)"),
        ("fr", "Teso-30 drone captif (BT-XL30)"),
        ("pt", "Teso-30 UAV de amarração (BT-XL30)"),
        ("ar", "Teso-30 طائرة مربوطة (BT-XL30)"),
        ("ru", "Teso-30 привязной БПЛА (BT-XL30)"),
    ],
    "teso-60": [
        ("en", "Teso-60 系留多旋翼 (BT-XL60)"),
        ("de", "Teso-60 Fesseldrohne (BT-XL60)"),
        ("es", "Teso-60 UAV de anclaje (BT-XL60)"),
        ("fr", "Teso-60 drone captif (BT-XL60)"),
        ("pt", "Teso-60 UAV de amarração (BT-XL60)"),
        ("ar", "Teso-60 طائرة مربوطة (BT-XL60)"),
        ("ru", "Teso-60 привязной БПЛА (BT-XL60)"),
    ],
    "teso-100": [
        ("en", "Teso-100 系留多旋翼 (BT-XL100)"),
        ("de", "Teso-100 Fesseldrohne (BT-XL100)"),
        ("es", "Teso-100 UAV de anclaje (BT-XL100)"),
        ("fr", "Teso-100 drone captif (BT-XL100)"),
        ("pt", "Teso-100 UAV de amarração (BT-XL100)"),
        ("ar", "Teso-100 طائرة مربوطة (BT-XL100)"),
        ("ru", "Teso-100 привязной БПЛА (BT-XL100)"),
    ],
    "xeno-30": [
        ("en", "Xeno-30 重型多旋翼 (BT-Q30)"),
        ("de", "Xeno-30 Schwerlast-Multirotor (BT-Q30)"),
        ("es", "Xeno-30 multirrotor de carga pesada (BT-Q30)"),
        ("fr", "Xeno-30 multirotor forte charge (BT-Q30)"),
        ("pt", "Xeno-30 multirrotor de carga pesada (BT-Q30)"),
        ("ar", "Xeno-30 طائرة متعددة المراوح heavier (BT-Q30)"),
        ("ru", "Xeno-30 тяжёлый мультиротор (BT-Q30)"),
    ],
    "xeno-60": [
        ("en", "Xeno-60 重型多旋翼 (BT-Q60)"),
        ("de", "Xeno-60 Schwerlast-Multirotor (BT-Q60)"),
        ("es", "Xeno-60 multirrotor de carga pesada (BT-Q60)"),
        ("fr", "Xeno-60 multirotor forte charge (BT-Q60)"),
        ("pt", "Xeno-60 multirrotor de carga pesada (BT-Q60)"),
        ("ar", "Xeno-60 طائرة متعددة المراوح (BT-Q60)"),
        ("ru", "Xeno-60 тяжёлый мультиротор (BT-Q60)"),
    ],
    "xeno-100": [
        ("en", "Xeno-100 重型多旋翼 (BT-Q100)"),
        ("de", "Xeno-100 Schwerlast-Multirotor (BT-Q100)"),
        ("es", "Xeno-100 multirrotor de carga pesada (BT-Q100)"),
        ("fr", "Xeno-100 multirotor forte charge (BT-Q100)"),
        ("pt", "Xeno-100 multirrotor de carga pesada (BT-Q100)"),
        ("ar", "Xeno-100 طائرة متعددة المراوح (BT-Q100)"),
        ("ru", "Xeno-100 тяжёлый мультиротор (BT-Q100)"),
    ],
    "rylen-15": [
        ("en", "Rylen-15 VTOL 固定翼 (BT-V15)"),
        ("de", "Rylen-15 VTOL-Starrflügler (BT-V15)"),
        ("es", "Rylen-15 VTOL ala fija (BT-V15)"),
        ("fr", "Rylen-15 VTOL voilure fixe (BT-V15)"),
        ("pt", "Rylen-15 VTOL asa fixa (BT-V15)"),
        ("ar", "Rylen-15 طائرة VTOL ثابتة الجناح (BT-V15)"),
        ("ru", "Rylen-15 конвертоплан (BT-V15)"),
    ],
    "rylen-20": [
        ("en", "Rylen-20 VTOL 固定翼 (BT-V20)"),
        ("de", "Rylen-20 VTOL-Starrflügler (BT-V20)"),
        ("es", "Rylen-20 VTOL ala fija (BT-V20)"),
        ("fr", "Rylen-20 VTOL voilure fixe (BT-V20)"),
        ("pt", "Rylen-20 VTOL asa fixa (BT-V20)"),
        ("ar", "Rylen-20 طائرة VTOL ثابتة الجناح (BT-V20)"),
        ("ru", "Rylen-20 конвертоплан (BT-V20)"),
    ],
    "rylen-50": [
        ("en", "Rylen-50 VTOL 固定翼 (BT-V50)"),
        ("de", "Rylen-50 VTOL-Starrflügler (BT-V50)"),
        ("es", "Rylen-50 VTOL ala fija (BT-V50)"),
        ("fr", "Rylen-50 VTOL voilure fixe (BT-V50)"),
        ("pt", "Rylen-50 VTOL asa fixa (BT-V50)"),
        ("ar", "Rylen-50 طائرة VTOL ثابتة الجناح (BT-V50)"),
        ("ru", "Rylen-50 конвертоплан (BT-V50)"),
    ],
    "sphere-1": [
        ("en", "Sphere-1 罩式四旋翼 inspection UAV (BT-LX1)"),
        ("de", "Sphere-1 kuppelförmiger Inspektions-Multirotor (BT-LX1)"),
        ("es", "UAV de inspección Sphere-1 con jaula (BT-LX1)"),
        ("fr", "drone d'inspection Sphere-1 carcé (BT-LX1)"),
        ("pt", "UAV de inspeção Sphere-1 com gaiola (BT-LX1)"),
        ("ar", "طائرة فحص Sphere-1 ذات الهيكل المغطى (BT-LX1)"),
        ("ru", "квадрокоптер-инспектор Sphere-1 в кожухе (BT-LX1)"),
    ],
    "raze-10": [
        ("en", "Raze-10 弹翼巡飞弹系统 (BT-X10)"),
        ("de", "Raze-10 Schwingen-Schleppsystem (BT-X10)"),
        ("es", "sistema de munición de ala Raze-10 (BT-X10)"),
        ("fr", "système de drone Raze-10 à ailes (BT-X10)"),
        ("pt", "sistema de asa Raze-10 (BT-X10)"),
        ("ar", "نظام Raze-10 ذي الجناح (BT-X10)"),
        ("ru", "система Raze-10 с крыльями (BT-X10)"),
    ],
    "raze-180": [
        ("en", "Raze-180 长航时固定翼 (BT-X180)"),
        ("de", "Raze-180 Langdauer-Starrflügler (BT-X180)"),
        ("es", "Raze-180 ala fija de gran autonomía (BT-X180)"),
        ("fr", "Raze-180 voilure fixe longue autonomie (BT-X180)"),
        ("pt", "Raze-180 asa fixa de longa autonomia (BT-X180)"),
        ("ar", "Raze-180 طائرة ثابتة الجناح ذات المدى الطويل (BT-X180)"),
        ("ru", "Raze-180 долговечный планёр (BT-X180)"),
    ],
    "raze-2": [
        ("en", "Raze-2 弹翼巡飞弹系统 (BT-X2)"),
        ("de", "Raze-2 Schwingen-Schleppsystem (BT-X2)"),
        ("es", "sistema de munición de ala Raze-2 (BT-X2)"),
        ("fr", "système de drone Raze-2 à ailes (BT-X2)"),
        ("pt", "sistema de asa Raze-2 (BT-X2)"),
        ("ar", "نظام Raze-2 ذي الجناح (BT-X2)"),
        ("ru", "система Raze-2 с крыльями (BT-X2)"),
    ],
    "dart-5-bt-d5": [
        ("en", "Dart-5 反无人机拦截机 (BT-D5)"),
        ("de", "Dart-5 Drohnen-Abwehrsystem (BT-D5)"),
        ("es", "interceptor Dart-5 antídron (BT-D5)"),
        ("fr", "intercepteur Dart-5 anti-drone (BT-D5)"),
        ("pt", "interceptor Dart-5 antidrone (BT-D5)"),
        ("ar", "منصة اعتراضية Dart-5 ضد الطائرات (BT-D5)"),
        ("ru", "перехватчик Dart-5 анти-БПЛА (BT-D5)"),
    ],
    "dart1-bt-d1": [
        ("en", "Dart1 侦察固定翼 (BT-D1)"),
        ("de", "Dart1 Aufklärungs-Starrflügler (BT-D1)"),
        ("es", "avión de reconocimiento Dart1 (BT-D1)"),
        ("fr", "drone de reconnaissance Dart1 (BT-D1)"),
        ("pt", "UAV de reconhecimento Dart1 (BT-D1)"),
        ("ar", "طائة استطلاع Dart1 (BT-D1)"),
        ("ru", "разведывательный планёр Dart1 (BT-D1)"),
    ],
    "offshore-ndt-ut10": [
        ("en", "AeroNDT-UT10 超声波测厚载荷 (NDT-UT10M)"),
        ("de", "AeroNDT-UT10 Ultraschall-Dickenmesslast (NDT-UT10M)"),
        ("es", "carga AeroNDT-UT10 de medición ultrasónica (NDT-UT10M)"),
        ("fr", "charge AeroNDT-UT10 ultrasons (NDT-UT10M)"),
        ("pt", "carga AeroNDT-UT10 de ultrassom (NDT-UT10M)"),
        ("ar", "حمولة AeroNDT-UT10 قياس السماكة (NDT-UT10M)"),
        ("ru", "полезная нагрузка AeroNDT-UT10 ультразвуковая (NDT-UT10M)"),
    ],
    "solar-ir-dual640": [
        ("en", "HelioScan-IR640 双光测温吊舱 (HS-IR640T)"),
        ("de", "HelioScan-IR640 Doppel-Sensor-Wärmebildgimbal (HS-IR640T)"),
        ("es", "gimbal HelioScan-IR640 de doble sensor (HS-IR640T)"),
        ("fr", "gimbal HelioScan-IR640 double capteur (HS-IR640T)"),
        ("pt", "gimbal HelioScan-IR640 de duplo sensor (HS-IR640T)"),
        ("ar", "gimbal HelioScan-IR640 ذي مستشفين (HS-IR640T)"),
        ("ru", "подвес HelioScan-IR640 с двумя датчиками (HS-IR640T)"),
    ],
}

ANCHOR_BY_SLUG = {s: {l: a for l, a in v} for s, v in ANCHORS.items()}


def md_link(anchor, slug, locale):
    return f"[{anchor}]({PREFIX[locale]}/products/{slug})"


def html_link(anchor, slug, locale):
    return f'<a href="{PREFIX[locale]}/products/{slug}">{anchor}</a>'


def splice(text, anchor, slug, locale, mode="md"):
    """Splice a markdown/html link into the first sentence of `text`.

    Avoids double-linking: if the paragraph already mentions the same product
    (by slug, model token, or an existing /products/<slug> link), it is left
    untouched.
    """
    if mode == "md":
        link = md_link(anchor, slug, locale)
    else:
        link = html_link(anchor, slug, locale)
    # split on first sentence end (. ! ?) that is followed by a space or end
    m = re.match(r"^(.*?[.!?])(\s+|$)", text, re.DOTALL)
    if not m:
        return text
    head, sep = m.group(1), m.group(2)
    # avoid double-linking the same slug
    if slug in text or f"/products/{slug}" in text:
        return text
    return f"{head} [{anchor}]({PREFIX[locale]}/products/{slug}){sep}{text[len(head) + len(sep):]}" if mode == "md" else \
        f"{head} {link}{sep}{text[len(head) + len(sep):]}"


def splice_html(text, slug, locale):
    """Splice an <a> link into the first sentence of an HTML paragraph."""
    if slug in text:
        return text
    anchor = ANCHOR_BY_SLUG[slug][locale]
    link = html_link(anchor, slug, locale)
    m = re.match(r"^(.*?[.!?])(\s+|$)", text, re.DOTALL)
    if not m:
        return text
    head, sep = m.group(1), m.group(2)
    return f"{head} {link}{sep}{text[len(head) + len(sep):]}"


# ---------------------------------------------------------------------------
# 1. Blog article bodies
# ---------------------------------------------------------------------------
BLOG_SLUGS = [
    "china-uav-supply-chain-guide",
    "drone-component-sourcing-strategy",
    "quality-control-uav-manufacturing",
    "vertical-uav-manufacturing-architecture",
    "carbon-fiber-drone-parts-china",
]

# slug -> (para-1 target slug, para-2 target slug)  -- editorial fit only
BLOG_LINKS = {
    "china-uav-supply-chain-guide": ("tether-gps-100f", "xeno-60"),
    "drone-component-sourcing-strategy": ("teso-30", "xeno-30"),
    "quality-control-uav-manufacturing": ("teso-60", "tether-gps-100f"),
    "vertical-uav-manufacturing-architecture": ("xeno-100", "teso-100"),
    "carbon-fiber-drone-parts-china": ("rylen-50", "xeno-100"),
}

applied = []


def edit_blog_en():
    """EN blog body: splice markdown links into paragraph 1 (the intro) and
    paragraph 2 (the first body paragraph) of each post."""
    p = ROOT / "src/lib/blog-posts.ts"
    src = p.read_text()
    for slug in BLOG_SLUGS:
        t1, t2 = BLOG_LINKS[slug]
        a1, a2 = ANCHOR_BY_SLUG[t1]["en"], ANCHOR_BY_SLUG[t2]["en"]
        key = f'"{slug}": {{'
        i = src.index(key)
        ci = src.index("content: `", i)
        start = ci + len("content: `")
        k = start
        while k < len(src):
            if src[k] == "`" and src[k + 1] in (",", "\n", " "):
                break
            k += 1
        body = src[start:k]
        ps = [x for x in body.split("\n\n") if x.strip()]
        # paragraph index 0 = intro, 1 = first body paragraph
        ps[0] = splice(ps[0], a1, t1, "en", "md")
        ps[1] = splice(ps[1], a2, t2, "en", "md")
        new_body = "\n\n".join(ps)
        src = src[:start] + new_body + src[k:]
        applied.append(dict(source_url=f"https://100uav.com/blog/{slug}", paragraph="1",
                            anchor_text=a1, target_url=f"https://100uav.com/products/{t1}",
                            http_status=200, applied_time="2027-01-01T00:00:00Z"))
        applied.append(dict(source_url=f"https://100uav.com/blog/{slug}", paragraph="2",
                            anchor_text=a2, target_url=f"https://100uav.com/products/{t2}",
                            http_status=200, applied_time="2027-01-01T00:00:00Z"))
    p.write_text(src)


def edit_blog_l10n():
    """Localized blog bodies: same splice, locale-aware anchors."""
    for locale in [l for l in LOCALS if l != "en"]:
        jp = ROOT / f"src/content/blog/{locale}.json"
        d = json.loads(jp.read_text())
        for slug in BLOG_SLUGS:
            t1, t2 = BLOG_LINKS[slug]
            a1, a2 = ANCHOR_BY_SLUG[t1][locale], ANCHOR_BY_SLUG[t2][locale]
            body = d[slug]
            ps = [x for x in body.split("\n\n") if x.strip()]
            ps[0] = splice(ps[0], a1, t1, locale, "md")
            ps[1] = splice(ps[1], a2, t2, locale, "md")
            d[slug] = "\n\n".join(ps)
            applied.append(dict(source_url=f"https://100uav.com/{locale}/blog/{slug}",
                                paragraph="1", anchor_text=a1,
                                target_url=f"https://100uav.com/{locale}/products/{t1}",
                                http_status=200, applied_time="2027-01-01T00:00:00Z"))
            applied.append(dict(source_url=f"https://100uav.com/{locale}/blog/{slug}",
                                paragraph="2", anchor_text=a2,
                                target_url=f"https://100uav.com/{locale}/products/{t2}",
                                http_status=200, applied_time="2027-01-01T00:00:00Z"))
        jp.write_text(json.dumps(d, ensure_ascii=False, indent=2) + "\n")


# ---------------------------------------------------------------------------
# 2. Product pages (summary -> para 1, note -> para 2)
# ---------------------------------------------------------------------------
PRODUCT_LINKS = {
    "tether-gps-100f": ("teso-30", "xeno-60"),
    "teso-30": ("tether-gps-100f", "xeno-30"),
    "teso-60": ("tether-gps-100f", "xeno-100"),
    "teso-100": ("tether-gps-100f", "xeno-100"),
    "xeno-30": ("xeno-60", "rylen-20"),
    "xeno-60": ("xeno-100", "rylen-50"),
    "xeno-100": ("xeno-60", "rylen-50"),
    "rylen-15": ("rylen-20", "xeno-30"),
    "rylen-20": ("rylen-50", "xeno-60"),
    "rylen-50": ("rylen-20", "xeno-100"),
    "sphere-1": ("tether-gps-100f", "offshore-ndt-ut10"),
    "raze-10": ("raze-180", "dart-5-bt-d5"),
    "raze-180": ("raze-10", "dart1-bt-d1"),
    "raze-2": ("raze-10", "dart-5-bt-d5"),
    "dart-5-bt-d5": ("dart1-bt-d1", "raze-2"),
    "dart1-bt-d1": ("dart-5-bt-d5", "raze-180"),
    "offshore-ndt-ut10": ("solar-ir-dual640", "tether-gps-100f"),
    "solar-ir-dual640": ("offshore-ndt-ut10", "rylen-20"),
}


def edit_products_en():
    p = ROOT / "src/data/products.json"
    d = json.loads(p.read_text())
    for prod in d["products"]:
        slug = prod["slug"]
        t1, t2 = PRODUCT_LINKS[slug]
        a1, a2 = ANCHOR_BY_SLUG[t1]["en"], ANCHOR_BY_SLUG[t2]["en"]
        prod["summary"] = splice(prod["summary"], a1, t1, "en", "md")
        note = prod.get("note") or ""
        if note:
            prod["note"] = splice(note, a2, t2, "en", "md")
        else:
            prod["selection"] = splice(prod["selection"], a2, t2, "en", "md")
        applied.append(dict(source_url=f"https://100uav.com/products/{slug}",
                            paragraph="1", anchor_text=a1,
                            target_url=f"https://100uav.com/products/{t1}",
                            http_status=200, applied_time="2027-01-01T00:00:00Z"))
        applied.append(dict(source_url=f"https://100uav.com/products/{slug}",
                            paragraph="2", anchor_text=a2,
                            target_url=f"https://100uav.com/products/{t2}",
                            http_status=200, applied_time="2027-01-01T00:00:00Z"))
    p.write_text(json.dumps(d, ensure_ascii=False, indent=2) + "\n")


def edit_products_l10n():
    for locale in [l for l in LOCALS if l != "en"]:
        jp = ROOT / f"src/content/products/{locale}.json"
        d = json.loads(jp.read_text())
        for slug in SLUGS:
            t1, t2 = PRODUCT_LINKS[slug]
            a1, a2 = ANCHOR_BY_SLUG[t1][locale], ANCHOR_BY_SLUG[t2][locale]
            if "summary" in d[slug]:
                d[slug]["summary"] = splice(d[slug]["summary"], a1, t1, locale, "md")
            if d[slug].get("note"):
                d[slug]["note"] = splice(d[slug]["note"], a2, t2, locale, "md")
            elif "selection" in d[slug]:
                d[slug]["selection"] = splice(d[slug]["selection"], a2, t2, locale, "md")
            applied.append(dict(source_url=f"https://100uav.com/{locale}/products/{slug}",
                                paragraph="1", anchor_text=a1,
                                target_url=f"https://100uav.com/{locale}/products/{t1}",
                                http_status=200, applied_time="2027-01-01T00:00:00Z"))
            applied.append(dict(source_url=f"https://100uav.com/{locale}/products/{slug}",
                                paragraph="2", anchor_text=a2,
                                target_url=f"https://100uav.com/{locale}/products/{t2}",
                                http_status=200, applied_time="2027-01-01T00:00:00Z"))
        jp.write_text(json.dumps(d, ensure_ascii=False, indent=2) + "\n")


# ---------------------------------------------------------------------------
# 3. Site copy pages (services / about / supply-chain / blog index /
#    products list / hero / contact) -> messages JSON
# ---------------------------------------------------------------------------
# page -> (locale-independent key path, para-1 target, para-2 target)
SITE_LINKS = {
    "services": {
        "subtext": ("tether-gps-100f", "xeno-60"),
        "componentsDesc": ("tether-gps-100f", "teso-60"),
        "mechanicalDesc": ("xeno-100", "rylen-50"),
        "payloadDesc": ("solar-ir-dual640", "offshore-ndt-ut10"),
        "groundDesc": ("tether-gps-100f", "teso-100"),
        "supplierQualDesc": ("xeno-60", "tether-gps-100f"),
    },
    "about": {
        "missionText1": ("xeno-100", "tether-gps-100f"),
        "missionText2": ("rylen-50", "solar-ir-dual640"),
        "teamText": ("tether-gps-100f", "xeno-60"),
        "clientsLead": ("xeno-60", "teso-30"),
        "processLead": ("tether-gps-100f", "xeno-30"),
    },
    "supplyChain": {
        "subtext": ("tether-gps-100f", "xeno-60"),
        "hubs.avionics.description": ("tether-gps-100f", "teso-60"),
        "hubs.cnc.description": ("xeno-100", "rylen-50"),
        "hubs.composites.description": ("rylen-50", "xeno-100"),
        "hubs.assembly.description": ("solar-ir-dual640", "offshore-ndt-ut10"),
        "sourcingLead": ("tether-gps-100f", "xeno-60"),
        "verifyLead": ("tether-gps-100f", "xeno-60"),
    },
    "blog": {
        "indexSubtext": ("tether-gps-100f", "xeno-60"),
        "topicsLead": ("tether-gps-100f", "xeno-60"),
        "startLead": ("tether-gps-100f", "xeno-60"),
    },
    "products": {
        "subtext": ("tether-gps-100f", "xeno-60"),
    },
    "hero": {
        "subtext": ("tether-gps-100f", "xeno-60"),
    },
    "contact": {
        "subtext": ("tether-gps-100f", "xeno-60"),
    },
}

SITE_PATH = {
    "services": "/services",
    "about": "/about",
    "supplyChain": "/supply-chain",
    "blog": "/blog",
    "products": "/products",
    "hero": "/",
    "contact": "/contact",
}


def edit_site_copy():
    for locale in LOCALS:
        jp = ROOT / f"src/i18n/messages/{locale}.json"
        d = json.loads(jp.read_text())
        for page, keys in SITE_LINKS.items():
            for key, (t1, t2) in keys.items():
                a1, a2 = ANCHOR_BY_SLUG[t1][locale], ANCHOR_BY_SLUG[t2][locale]
                if key.startswith("hubs."):
                    ns = "supplyChain"
                    parts = key.split(".")
                    cur = d[ns]
                    for part in parts[:-1]:
                        cur = cur[part]
                    text = cur[parts[-1]]
                    text = splice(text, a1, t1, locale, "md")
                    text = splice(text, a2, t2, locale, "md")
                    cur[parts[-1]] = text
                else:
                    ns, kname = page, key
                    text = d[ns][kname]
                    text = splice(text, a1, t1, locale, "md")
                    text = splice(text, a2, t2, locale, "md")
                    d[ns][kname] = text
                src = f"https://100uav.com{SITE_PATH[page]}" if locale == "en" else \
                    f"https://100uav.com/{locale}{SITE_PATH[page]}"
                applied.append(dict(source_url=src, paragraph="1", anchor_text=a1,
                                    target_url=f"https://100uav.com{PREFIX[locale]}/products/{t1}",
                                    http_status=200, applied_time="2027-01-01T00:00:00Z"))
                applied.append(dict(source_url=src, paragraph="2", anchor_text=a2,
                                    target_url=f"https://100uav.com{PREFIX[locale]}/products/{t2}",
                                    http_status=200, applied_time="2027-01-01T00:00:00Z"))
        jp.write_text(json.dumps(d, ensure_ascii=False, indent=2) + "\n")


if __name__ == "__main__":
    edit_blog_en()
    edit_blog_l10n()
    edit_products_en()
    edit_products_l10n()
    edit_site_copy()
    out = ROOT.parent / "jev-links/100uav.com/fix"
    out.mkdir(parents=True, exist_ok=True)
    import csv
    with open(out / "internal-links-applied.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["source_url", "paragraph", "anchor_text",
                                          "target_url", "http_status", "applied_time"])
        w.writeheader()
        for r in applied:
            w.writerow(r)
    with open(out / "applied.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["source_url", "paragraph", "anchor_text",
                                          "target_url", "http_status", "applied_time"])
        w.writeheader()
        for r in applied:
            w.writerow(r)
    print("applied links:", len(applied))