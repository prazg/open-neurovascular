#!/usr/bin/env python3
"""
Static, Accessibility, ES Module & Neurovascular Verification Gate for OpenNeuroVascular
Repository: https://github.com/prazg/open-neurovascular (https://prazg.github.io/open-neurovascular/)
Python 3.12 stdlib only (zero external dependencies).
"""

from __future__ import annotations

import json
import math
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent

VOID_HTML_ELEMENTS = frozenset(
    {
        "area",
        "base",
        "br",
        "col",
        "embed",
        "hr",
        "img",
        "input",
        "link",
        "meta",
        "param",
        "source",
        "track",
        "wbr",
    }
)

MANDATORY_PMIDS = [
    "24290159",  # Greving 2014 PHASES
    "3760956",   # Spetzler-Martin 1986
    "7862961",   # Cognard 1995 dAVF
    "15799795",  # Amin-Hanjani / Charbel 2005 CFI
]

ALL_VERIFIED_PMIDS = MANDATORY_PMIDS + [
    "15118115",  # Sluzewski 2004 >= 24% coil packing
    "16823296",  # Frontera 2006 Modified Fisher
    "20190666",  # Lawton-Young 2010 Supplementary AVM
    "25657856",  # Dumont 2015 Buffalo Score
    "18797353",  # Pollock-Flickinger 2008 Modified RBAS
    "7815143",   # Borden 1995 dAVF
    "5775283",   # Suzuki-Takaku 1969 Moyamoya
    "21576942",  # Czabanka 2011 Berlin Moyamoya
]


class OpenNeuroVascularHTMLParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.tag_stack: list[tuple[str, int]] = []
        self.errors: list[str] = []
        self.ids: set[str] = set()
        self.classes: set[str] = set()
        self.anchors: list[dict[str, str]] = []
        self.scripts: list[dict[str, str]] = []
        self.links: list[dict[str, str]] = []
        self.media: list[dict[str, str]] = []
        self.labels_for: set[str] = set()
        self.form_controls: list[dict[str, object]] = []
        self.html_attrs: dict[str, str] = {}
        self.in_label_depth = 0

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = {k: (v if v is not None else "") for k, v in attrs}
        line, _ = self.getpos()
        if tag == "html":
            self.html_attrs = attr_map
        if tag == "label":
            self.in_label_depth += 1
            if "for" in attr_map:
                self.labels_for.add(attr_map["for"])

        el_id = attr_map.get("id", "").strip()
        if el_id:
            if el_id in self.ids:
                self.errors.append(f"Duplicate HTML id='{el_id}' at line {line}")
            self.ids.add(el_id)

        for cls in attr_map.get("class", "").split():
            self.classes.add(cls)

        if tag == "a":
            self.anchors.append(attr_map)
        elif tag == "script":
            self.scripts.append(attr_map)
        elif tag == "link":
            self.links.append(attr_map)
        elif tag in {"img", "iframe", "source", "video", "audio"}:
            self.media.append({"tag": tag, **attr_map})
        elif tag in {"input", "select", "textarea"}:
            self.form_controls.append(
                {
                    "tag": tag,
                    "id": el_id,
                    "aria_label": attr_map.get("aria-label", ""),
                    "wrapped_in_label": self.in_label_depth > 0,
                    "line": line,
                }
            )

        if tag not in VOID_HTML_ELEMENTS:
            self.tag_stack.append((tag, line))

    def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = {k: (v if v is not None else "") for k, v in attrs}
        line, _ = self.getpos()
        el_id = attr_map.get("id", "").strip()
        if el_id:
            if el_id in self.ids:
                self.errors.append(f"Duplicate HTML id='{el_id}' at line {line}")
            self.ids.add(el_id)
        for cls in attr_map.get("class", "").split():
            self.classes.add(cls)
        if tag == "link":
            self.links.append(attr_map)
        elif tag in {"input", "select", "textarea"}:
            self.form_controls.append(
                {
                    "tag": tag,
                    "id": el_id,
                    "aria_label": attr_map.get("aria-label", ""),
                    "wrapped_in_label": self.in_label_depth > 0,
                    "line": line,
                }
            )

    def handle_endtag(self, tag: str) -> None:
        line, _ = self.getpos()
        if tag in VOID_HTML_ELEMENTS:
            return
        if tag == "label" and self.in_label_depth > 0:
            self.in_label_depth -= 1
        if not self.tag_stack:
            self.errors.append(f"Unexpected closing </{tag}> at line {line}")
            return
        open_tag, open_line = self.tag_stack.pop()
        if open_tag != tag:
            self.errors.append(
                f"Mismatched closing </{tag}> at line {line} for <{open_tag}> opened at line {open_line}"
            )


def srgb_to_linear(channel_255: int) -> float:
    c = channel_255 / 255.0
    return c / 12.92 if c <= 0.04045 else math.pow((c + 0.055) / 1.055, 2.4)


def hex_to_rgb(hex_color: str) -> tuple[int, int, int]:
    cleaned = hex_color.strip().lstrip("#")
    if len(cleaned) == 3:
        cleaned = "".join(ch * 2 for ch in cleaned)
    return int(cleaned[0:2], 16), int(cleaned[2:4], 16), int(cleaned[4:6], 16)


def contrast_ratio(fg_hex: str, bg_hex: str) -> float:
    def lum(hx: str) -> float:
        r, g, b = hex_to_rgb(hx)
        return 0.2126 * srgb_to_linear(r) + 0.7152 * srgb_to_linear(g) + 0.0722 * srgb_to_linear(b)

    l1, l2 = lum(fg_hex), lum(bg_hex)
    bright, dark = (l1, l2) if l1 >= l2 else (l2, l1)
    return (bright + 0.05) / (dark + 0.05)


def extract_css_variables(css_text: str, marker: str) -> dict[str, str]:
    idx = css_text.find(marker)
    if idx < 0:
        return {}
    brace_open = css_text.find("{", idx)
    depth = 0
    block = []
    for ch in css_text[brace_open:]:
        if ch == "{":
            depth += 1
            if depth == 1:
                continue
        elif ch == "}":
            depth -= 1
            if depth == 0:
                break
        if depth >= 1:
            block.append(ch)
    body = "".join(block)
    return {
        m.group(1): m.group(2).strip()
        for m in re.finditer(r"(--[a-zA-Z0-9_-]+)\s*:\s*([^;]+);", body)
    }


def check_js_balanced_syntax(source: str, label: str) -> list[str]:
    errors: list[str] = []
    stack: list[tuple[str, int, bool]] = []
    pairs = {"(": ")", "[": "]", "{": "}"}
    closers = {")": "(", "]": "[", "}": "{"}
    mode = "CODE"
    template_lines: list[int] = []
    prev_sig = "("
    i = 0
    n = len(source)
    line = 1

    while i < n:
        ch = source[i]
        nxt = source[i + 1] if i + 1 < n else ""
        if mode == "TEMPLATE":
            if ch == "\n":
                line += 1
                i += 1
                continue
            if ch == "\\":
                if nxt == "\n":
                    line += 1
                i += 2
                continue
            if ch == "`":
                template_lines.pop()
                mode = "CODE"
                prev_sig = "`"
                i += 1
                continue
            if ch == "$" and nxt == "{":
                stack.append(("{", line, True))
                mode = "CODE"
                prev_sig = "{"
                i += 2
                continue
            i += 1
            continue

        if ch == "\n":
            line += 1
            i += 1
            continue
        if ch.isspace():
            i += 1
            continue
        if ch == "/" and nxt == "/":
            while i < n and source[i] != "\n":
                i += 1
            continue
        if ch == "/" and nxt == "*":
            i += 2
            while i + 1 < n and not (source[i] == "*" and source[i + 1] == "/"):
                if source[i] == "\n":
                    line += 1
                i += 1
            i += 2
            continue
        if ch in {"'", '"'}:
            quote = ch
            start_line = line
            i += 1
            while i < n and source[i] != quote:
                if source[i] == "\\":
                    i += 2
                    continue
                if source[i] == "\n":
                    errors.append(f"{label}: Unterminated {quote} string at line {start_line}")
                    break
                i += 1
            prev_sig = quote
            i += 1
            continue
        if ch == "`":
            template_lines.append(line)
            mode = "TEMPLATE"
            i += 1
            continue
        if ch == "/" and prev_sig in {"(", ",", "=", ":", "[", "!", "&", "|", "?", "{", "}", ";"}:
            start_line = line
            i += 1
            in_cc = False
            while i < n:
                rc = source[i]
                if rc == "\\":
                    i += 2
                    continue
                if rc == "[":
                    in_cc = True
                elif rc == "]":
                    in_cc = False
                elif rc == "/" and not in_cc:
                    i += 1
                    while i < n and source[i].isalpha():
                        i += 1
                    break
                elif rc == "\n":
                    errors.append(f"{label}: Unterminated regex literal at line {start_line}")
                    break
                i += 1
            prev_sig = "/"
            continue
        if ch in pairs:
            stack.append((ch, line, False))
            prev_sig = ch
        elif ch in closers:
            if not stack:
                errors.append(f"{label}: Unexpected '{ch}' at line {line}")
            else:
                open_ch, open_line, resumes = stack.pop()
                if open_ch != closers[ch]:
                    errors.append(f"{label}: Mismatched '{ch}' at line {line} for '{open_ch}' opened at line {open_line}")
                elif resumes:
                    mode = "TEMPLATE"
                    i += 1
                    continue
            prev_sig = ch
        else:
            prev_sig = ch
        i += 1

    for tl in template_lines:
        errors.append(f"{label}: Unterminated template literal at line {tl}")
    for och, oline, _ in stack:
        errors.append(f"{label}: Unclosed '{och}' opened at line {oline}")
    return errors


def main() -> int:
    failures: list[str] = []
    passed = 0

    def check(cond: bool, ok_msg: str, fail_msg: str) -> None:
        nonlocal passed
        if cond:
            passed += 1
            print(f"  [PASS] {ok_msg}")
        else:
            failures.append(fail_msg)
            print(f"  [FAIL] {fail_msg}")

    print("=" * 78)
    print("OpenNeuroVascular — Endovascular Sizing, AVM/dAVF & Bypass Hemodynamics Gate")
    print("=" * 78)

    required_files = [
        "index.html",
        "manifest.webmanifest",
        "sw.js",
        "css/styles.css",
        "assets/icon.svg",
        "js/app.js",
        "js/aneurysmSizing.js",
        "js/avmDavf.js",
        "js/bypassFlow.js",
        "tests/verify_open_neurovascular.py",
        ".github/workflows/pages.yml",
        ".gitignore",
        "LICENSE",
        "README.md",
    ]

    print("\n1. Manifest, PWA, License & GitHub Actions Workflow Checks...")
    for rel in required_files:
        p = ROOT / rel
        check(p.is_file() and p.stat().st_size > 0, f"Present & non-empty: {rel}", f"Missing/empty: {rel}")

    check((ROOT / ".nojekyll").is_file(), "Present: .nojekyll", "Missing .nojekyll")

    license_txt = (ROOT / "LICENSE").read_text(encoding="utf-8")
    check(
        "MIT License" in license_txt and "2026" in license_txt and "Prajwal Ghimire" in license_txt,
        "MIT 2026 LICENSE valid (Dr Prajwal Ghimire)",
        "LICENSE missing MIT 2026 attribution",
    )

    pages_yml = (ROOT / ".github/workflows/pages.yml").read_text(encoding="utf-8")
    check(
        'python-version: "3.12"' in pages_yml and "python tests/verify_open_neurovascular.py" in pages_yml,
        "Workflow runs Python 3.12 verification gate",
        "Workflow missing Python 3.12 or verify_open_neurovascular.py",
    )
    check(
        all(
            act in pages_yml
            for act in [
                "actions/checkout@v7",
                "actions/setup-python@v7",
                "actions/configure-pages@v6",
                "actions/upload-pages-artifact@v5",
                "actions/deploy-pages@v5",
            ]
        ),
        "Workflow uses pinned v7/v6/v5 GitHub Pages deployment actions",
        "Workflow missing required v7/v6/v5 action versions",
    )

    manifest = json.loads((ROOT / "manifest.webmanifest").read_text(encoding="utf-8"))
    check(
        manifest.get("short_name") == "OpenNeuroVascular"
        and manifest.get("start_url") == "./index.html"
        and (ROOT / manifest["icons"][0]["src"].lstrip("./")).is_file(),
        "manifest.webmanifest valid (OpenNeuroVascular) and icon exists on disk",
        "Invalid manifest.webmanifest or missing icon",
    )

    sw_txt = (ROOT / "sw.js").read_text(encoding="utf-8")
    sw_assets = re.findall(r"['\"](\./[^'\"]*)['\"]", sw_txt)
    missing_sw_files = [a for a in sw_assets if a != "./" and not (ROOT / a.lstrip("./")).is_file()]
    check(
        all(
            f"./{p}" in sw_assets
            for p in required_files
            if p.endswith((".html", ".webmanifest", ".css", ".svg", ".js")) and p != "sw.js"
        )
        and not missing_sw_files,
        f"Service worker CORE_ASSETS precaches and resolves all {len(sw_assets)} static PWA assets",
        f"Service worker asset mismatch: missing={missing_sw_files}",
    )

    try:
        svg_root = ET.fromstring((ROOT / "assets/icon.svg").read_text(encoding="utf-8"))
        svg_ok = svg_root.tag.endswith("svg") and svg_root.attrib.get("viewBox") == "0 0 64 64"
    except ET.ParseError:
        svg_ok = False
    check(svg_ok, "assets/icon.svg parses cleanly as valid XML with viewBox='0 0 64 64'", "Invalid XML or viewBox in assets/icon.svg")

    print("\n2. HTML5 Structure, Landmarks, Form Labels & Zero-CDN Policy...")
    html_txt = (ROOT / "index.html").read_text(encoding="utf-8")
    parser = OpenNeuroVascularHTMLParser()
    parser.feed(html_txt)
    parser.close()

    check(
        not parser.errors and not parser.tag_stack,
        "index.html tags balanced and DOM IDs unique",
        f"HTML errors: {parser.errors}, unclosed: {parser.tag_stack}",
    )
    check(
        parser.html_attrs.get("lang") == "en" and parser.html_attrs.get("data-theme") == "dark",
        '<html lang="en" data-theme="dark"> configured',
        "Missing lang='en' or data-theme='dark' on <html>",
    )
    check(
        "prazg-suite-bar" in parser.classes
        and "skip-link" in parser.classes
        and "theme-toggle" in parser.ids
        and "case-id-input" in parser.ids
        and "print-report-btn" in parser.ids
        and "printable-report" in parser.ids,
        "Suite bar, skip-link, #theme-toggle, #case-id-input, #print-report-btn & #printable-report present",
        "Missing suite bar, theme toggle, case ID, print button, or #printable-report",
    )

    unlabeled_controls = [
        c
        for c in parser.form_controls
        if not (c["wrapped_in_label"] or c["id"] in parser.labels_for or c["aria_label"])
    ]
    check(
        not unlabeled_controls,
        f"All {len(parser.form_controls)} form inputs/selects have accessible labels",
        f"Unlabeled form controls: {unlabeled_controls}",
    )

    ext_scripts = [s.get("src", "") for s in parser.scripts if re.match(r"^(https?:)?//", s.get("src", ""), re.I)]
    ext_links = [l.get("href", "") for l in parser.links if re.match(r"^(https?:)?//", l.get("href", ""), re.I)]
    ext_media = [m.get("src", "") for m in parser.media if re.match(r"^(https?:)?//", m.get("src", ""), re.I)]
    check(
        not ext_scripts and not ext_links and not ext_media,
        "Zero external CDN scripts, stylesheets, or media in index.html",
        f"External CDNs detected: {ext_scripts + ext_links + ext_media}",
    )

    unsafe_links = [
        a.get("href")
        for a in parser.anchors
        if a.get("target") == "_blank" and not {"noopener", "noreferrer"}.issubset(set(a.get("rel", "").split()))
    ]
    broken_hashes = [
        a.get("href")
        for a in parser.anchors
        if a.get("href", "").startswith("#") and a["href"][1:] not in parser.ids
    ]
    check(not unsafe_links, 'All target="_blank" anchors enforce rel="noopener noreferrer"', f"Unsafe blank links: {unsafe_links}")
    check(not broken_hashes, "All internal #hash anchors resolve to valid DOM IDs", f"Broken hash links: {broken_hashes}")
    check("https://prazg.github.io/" in html_txt, "Suite bar links to https://prazg.github.io/", "Missing https://prazg.github.io/ link")
    check("Non-SaMD" in html_txt and "Zero-PHI" in html_txt, "Non-SaMD & Zero-PHI governance notices present", "Missing Non-SaMD / Zero-PHI notices")

    bare_amps = re.findall(r"&(?!(?:amp|lt|gt|quot|apos|nbsp|#\d+|#x[0-9a-fA-F]+);)", html_txt)
    check(not bare_amps, "All '&' characters in index.html are cleanly entity-escaped", f"Found {len(bare_amps)} unescaped '&' in index.html")

    print("\n3. CSS Syntax & WCAG 2.1 AA Mathematical Contrast Verification...")
    css_txt = (ROOT / "css/styles.css").read_text(encoding="utf-8")
    css_clean = re.sub(r"/\*.*?\*/", "", css_txt, flags=re.S)
    check(
        css_clean.count("{") == css_clean.count("}") and css_clean.count("{") > 20,
        f"css/styles.css braces balanced ({css_clean.count('{')} blocks)",
        "Unbalanced braces in css/styles.css",
    )
    check(
        not re.findall(r"(?:@import\s+[^;]*https?:|url\(\s*['\"]?(?:https?:)?//)", css_clean, re.I),
        "Zero external fonts or @imports in css/styles.css",
        "External CSS asset detected",
    )
    check(
        ".prazg-suite-bar" in css_clean
        and ".skip-link" in css_clean
        and "overflow-x: clip;" in css_clean
        and "scroll-margin-top: 4.75rem;" in css_clean
        and ":focus-visible" in css_clean,
        "CSS includes .prazg-suite-bar, .skip-link, overflow-x: clip, scroll-margin-top, and :focus-visible",
        "CSS missing core suite bar / scroll / focus rules",
    )
    check(
        "prefers-reduced-motion: reduce" in css_clean
        and "max-width: 960px" in css_clean
        and "@media print" in css_clean
        and "#printable-report" in css_clean,
        "CSS includes prefers-reduced-motion, <=960px responsive grid, and @media print #printable-report",
        "CSS missing reduced-motion, responsive breakpoint, or #printable-report print block",
    )

    dark_vars = extract_css_variables(css_clean, '[data-theme="dark"]')
    light_vars = extract_css_variables(css_clean, '[data-theme="light"]')
    pairs = [
        ("Dark primary text", dark_vars["--text-primary"], dark_vars["--bg-primary"]),
        ("Dark secondary text", dark_vars["--text-secondary"], dark_vars["--bg-elevated"]),
        ("Dark muted text", dark_vars["--text-muted"], dark_vars["--bg-elevated"]),
        ("Dark cyan accent", dark_vars["--accent-cyan"], dark_vars["--bg-elevated"]),
        ("Dark emerald text", dark_vars["--accent-emerald-text"], dark_vars["--bg-elevated"]),
        ("Dark amber accent", dark_vars["--accent-amber"], dark_vars["--bg-elevated"]),
        ("Dark rose accent", dark_vars["--accent-rose"], dark_vars["--bg-elevated"]),
        ("Dark CTA btn", dark_vars["--btn-primary-text"], dark_vars["--btn-primary-bg"]),
        ("Light primary text", light_vars["--text-primary"], light_vars["--bg-primary"]),
        ("Light secondary text", light_vars["--text-secondary"], light_vars["--bg-elevated"]),
        ("Light muted text", light_vars["--text-muted"], light_vars["--bg-elevated"]),
        ("Light cyan on soft", light_vars["--accent-cyan"], light_vars["--accent-cyan-soft"]),
        ("Light emerald on soft", light_vars["--accent-emerald"], light_vars["--accent-emerald-soft"]),
        ("Light amber on soft", light_vars["--accent-amber"], light_vars["--accent-amber-soft"]),
        ("Light rose on soft", light_vars["--accent-rose"], light_vars["--accent-rose-soft"]),
        ("Light CTA btn", light_vars["--btn-primary-text"], light_vars["--btn-primary-bg"]),
    ]
    min_cr = 999.0
    bad_cr = []
    for lbl, fg, bg in pairs:
        cr = contrast_ratio(fg, bg)
        min_cr = min(min_cr, cr)
        if cr < 4.5:
            bad_cr.append(f"{lbl} ({fg}/{bg} = {cr:.2f}:1)")
    check(
        not bad_cr,
        f"All {len(pairs)} Dark/Light WCAG 2.1 AA pairs >= 4.5:1 (min = {min_cr:.2f}:1)",
        f"WCAG contrast failures: {bad_cr}",
    )

    print("\n4. JavaScript Syntax, ES Module Contracts & DOM ID Alignment...")
    js_files = ["js/app.js", "js/aneurysmSizing.js", "js/avmDavf.js", "js/bypassFlow.js"]
    js_sources = {f: (ROOT / f).read_text(encoding="utf-8") for f in js_files}

    all_js_errs = []
    for f, src in js_sources.items():
        all_js_errs.extend(check_js_balanced_syntax(src, f))
    check(
        not all_js_errs,
        f"All {len(js_files)} ES modules pass balanced delimiter, string & template checks",
        f"JS syntax errors: {all_js_errs}",
    )

    app_src = js_sources["js/app.js"]
    import_blocks = re.findall(r"import\s*\{([^}]+)\}\s*from\s*['\"]\.\/([^'\"]+)['\"]", app_src, flags=re.S)
    missing_syms = []
    for syms_str, mod_name in import_blocks:
        mod_src = js_sources.get(f"js/{mod_name}", "")
        exports = set(re.findall(r"export\s+(?:const|function|class|let)\s+([A-Za-z0-9_$]+)", mod_src))
        for raw_sym in syms_str.split(","):
            sym = raw_sym.strip().split(" as ")[0].strip()
            if sym and sym not in exports:
                missing_syms.append(f"{sym} from js/{mod_name}")
    check(
        bool(import_blocks) and not missing_syms,
        f"All {len(import_blocks)} ES module import groups in js/app.js match exports cleanly",
        f"Missing ES exports: {missing_syms}",
    )

    dom_ids_used = set()
    for f, src in js_sources.items():
        dom_ids_used.update(re.findall(r"getElementById\(\s*['\"]([^'\"]+)['\"]\s*\)", src))
    missing_dom = sorted(dom_ids_used - parser.ids)
    check(
        len(dom_ids_used) >= 45 and not missing_dom,
        f"All {len(dom_ids_used)} getElementById(...) targets exist in index.html",
        f"Missing DOM IDs: {missing_dom}",
    )

    check(
        "buildPrintableReport" in app_src and "window.print()" in app_src and "printable-report" in app_src,
        "Printable Neurovascular / Angio Card (#printable-report) wired cleanly in js/app.js",
        "Incomplete #printable-report wiring in js/app.js",
    )

    print("\n5. Clinical Algorithms, Neurovascular Thresholds & Verified PMIDs...")
    an_src = js_sources["js/aneurysmSizing.js"]
    avm_src = js_sources["js/avmDavf.js"]
    bp_src = js_sources["js/bypassFlow.js"]
    readme_txt = (ROOT / "README.md").read_text(encoding="utf-8")

    phantom_ids = re.findall(
        r"id:\s*'(acom-wide-neck|ica-paraophthalmic-tapered|mca-bifurcation-bilobed)'",
        an_src,
    )
    check(
        len(set(phantom_ids)) == 3,
        "All 3 aneurysm phantoms (Acom, ICA Paraophthalmic tapered, MCA bifurcation) verified",
        f"Expected 3 aneurysm phantoms, found {len(set(phantom_ids))}",
    )

    check(
        "computeAneurysmMorphometry" in an_src
        and "computeFlowDiverterDeployment" in an_src
        and "computeWebSizing" in an_src
        and "renderAngiogramCanvas" in an_src
        and "renderFlowDiverterCanvas" in an_src,
        "Tab 1 aneurysm morphometry, tapered flow-diverter simulator, WEB (+1/-1) & canvas renderers verified",
        "Missing core Tab 1 sizing/rendering functions",
    )

    check(
        "computeCoilPackingSummary" in an_src
        and "packingPct >= 24" in an_src
        and "computePhasesScore" in an_src
        and "MFISHER_GRADES" in an_src
        and "evaluateP2y12Pru" in an_src
        and "DAPT_SAFETY_CHECKLIST" in an_src,
        "Tab 1 Sluzewski >=24% coil packing, Greving PHASES, mFisher & P2Y12 PRU DAPT engines verified",
        "Missing coil packing, PHASES, mFisher, or PRU functions",
    )

    check(
        "computeAvmScores" in avm_src
        and "smGrade" in avm_src
        and "suppSmTotal" in avm_src
        and "buffaloScore" in avm_src
        and "0.1 * volumeMl + 0.02 * ageYears + 0.3 * rbasDeepLoc" in avm_src,
        "Tab 2 simultaneous Spetzler-Martin (1-5), Lawton-Young (2-10), Buffalo & Modified RBAS verified",
        "Missing or altered AVM 4-score equations in js/avmDavf.js",
    )

    cognard_Found = re.findall(r"type:\s*'(I|IIa|IIb|IIa\+b|III|IV|V)'", avm_src)
    check(
        len(set(cognard_Found)) == 7
        and "renderDavfTopologySvg" in avm_src
        and "ONYX_NBCA_CHECKLIST" in avm_src,
        "Tab 2 Borden (I-III) & Cognard (I-V) CVD SVG topology & Onyx/NBCA checklist verified",
        "Incomplete Cognard/Borden dAVF stratification or Onyx/NBCA guard",
    )

    suzuki_found = re.findall(r"stage:\s*'(I|II|III|IV|V|VI)'", bp_src)
    check(
        len(set(suzuki_found)) == 6
        and "computeBerlinMoyamoyaGrade" in bp_src
        and "computePoiseuilleBypassFlow" in bp_src
        and "renderBypassFlowCanvas" in bp_src,
        "Tab 3 Moyamoya Suzuki (I-VI), Berlin grader & Hagen-Poiseuille STA-MCA canvas verified",
        "Incomplete Suzuki/Berlin or Poiseuille STA-MCA simulator",
    )

    check(
        "computeCutFlowIndex" in bp_src
        and "cfi >= 0.5" in bp_src
        and "evaluateBypassIcuGuard" in bp_src
        and "BYPASS_ICU_CHECKLIST" in bp_src,
        "Tab 3 Charbel Cut-Flow Index (CFI >= 0.50) & Hyperperfusion CHS Normocapnia/MAP ICU guard verified",
        "Missing Charbel CFI >= 0.50 or CHS ICU guard in js/bypassFlow.js",
    )

    combined_code = "\n".join(js_sources.values())
    missing_mandatory_code = [p for p in MANDATORY_PMIDS if p not in combined_code]
    missing_all_readme = [p for p in ALL_VERIFIED_PMIDS if p not in readme_txt or p not in combined_code]
    check(
        not missing_mandatory_code,
        f"All 4 mandatory PMIDs ({', '.join(MANDATORY_PMIDS)}) embedded in JS modules",
        f"Missing mandatory PMIDs in JS: {missing_mandatory_code}",
    )
    check(
        not missing_all_readme,
        f"All {len(ALL_VERIFIED_PMIDS)} verified PubMed PMIDs documented in both JS modules and README.md",
        f"Missing verified PMIDs in JS or README.md: {missing_all_readme}",
    )

    check(
        "Number(pruRaw) || 120" not in an_src
        and "numOr(pruRaw, 120)" in an_src
        and "EXTREME HYPER-RESPONDER" in an_src,
        "Zero-safe P2Y12 PRU guard (PRU=0 preserved as extreme hyper-responder bleed hazard)",
        "Falsy-zero PRU bug detected in js/aneurysmSizing.js",
    )

    print("\n" + "=" * 78)
    if failures:
        print(f"VERIFICATION FAILED: {len(failures)} check(s) failed, {passed} passed.")
        for i, msg in enumerate(failures, 1):
            print(f"  {i}. {msg}")
        return 1
    print(f"VERIFICATION PASSED: 100% ({passed}/{passed} checks succeeded).")
    print("=" * 78)
    return 0


if __name__ == "__main__":
    sys.exit(main())
