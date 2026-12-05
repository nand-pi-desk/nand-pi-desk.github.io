---
title: "Welcome: Scope, Methodology & Three-Horizon Research Architecture"
description: "Editorial manifesto for NAND PI Notes — integrating an 8-conference 2026 semiconductor corpus (205 papers), weekly 5-camp industry monitoring, and upcoming patent intelligence under strict primary-source verification."
pubDate: 2026-12-04
updatedDate: 2026-12-05
category: "Editorial"
source: "Editorial Manifesto"
pinned: true
---

## 1. Why This Archive Exists

Public discussions of 3D NAND and next-generation non-volatile memory (FeNAND, High-Bandwidth Flash) often reduce generational progress to a single headline metric: stacked layer count (300L, 400L, 800L+). From a process integration standpoint, layer count is only the visible outcome.

What actually governs bit density, array yield, and product reliability is the physical coupling between **unit-process constraints** and **electrical device behavior**:

- How **high-aspect-ratio contact (HARC) plasma etching** bow, twist, and CD taper perturb cylindrical gate electrostatics and vertical $V_{th}$ uniformity across multi-deck strings.
- How **ALD step coverage**, precursor chemistry (such as fluorine-free Mo metallization), and **thermal budget** ceilings dictate grain-boundary trap density, cell current ($I_{cell}$), random telegraph noise (RTN), and retention tails.
- How **thin-film mechanical stress**, wafer warpage, and **Cu-Cu hybrid bonding** overlay constrain Z-pitch scaling, replacement metal gate (RMG) fill, and CMOS-bonded-array (CBA) periphery performance.

**NAND PI Notes** bridges public technical disclosures and fab-level integration physics—tracking how architectural concepts evolve across three distinct time horizons: **Patents (Far Future)**, **Conferences (Near Future)**, and **Industry (Present Pulse)**.

---

## 2. Research Scope Across Three Time Horizons

| Track | Time Horizon | Status | Primary Public Sources | Core Analytical Scope |
| :--- | :--- | :--- | :--- | :--- |
| **Patents** | Far Future (3–7+ yrs) | **Planned Expansion** | USPTO, EPO, WIPO, KIPO & JPO filings | Early architectural IP, cell/channel geometries, metallization & bonding claims ahead of silicon publication |
| **Conferences** | Near Future (1–3 yrs) | **Active (8 Conferences)** | IEEE / JSAP proceedings & official programs | Silicon-proven R&D, unit-process breakthroughs, device physics & reliability trade-offs |
| **Industry** | Present Pulse | **Active (Weekly Monitor)** | Corporate IR/newsrooms, filings & trade press | Commercial node ramps, Fab/CapEx transitions, product specs & executive strategy signals |

### A. Conference Research (`Conferences` — Near Future, 1–3 yrs)

The conference track establishes a structured baseline across **eight major 2026 semiconductor conferences**. Out of **680** screened conference papers and invited talks, **205** NAND process-integration and memory-architecture studies (`33` High, `46` Middle, `126` Low relevance, with **38** deep-dive technical analyses) were curated into a unified 16-category taxonomy:

| Conference | Focus & Screening Scope | Screened | Curated | Deep-Dive | Key Process & Device Themes |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **IEEE IEDM 2026** | Flagship device & integration program (Program v3) | 298 | 78 | 20 | 9th-Gen QLC, 240L FG PLC, 30 nm Z-pitch ASD CTL, multi-seed MILC, IGZO GAA HV, 8 FeNAND papers, CBA/Xtacking, HBF |
| **IEEE VLSI 2026** | Technology & Circuits symposium program | 255 | 64 | — | Multi-step annealing CBA (MSA-CBA), >900L multi-tier bonding, Mo/W metallization, Ferro & oxide-channel cells |
| **IEEE IMW 2026** | Full memory workshop proceedings (235 pages) | 54 | 31 | 11 | 3D NAND reliability physics, FeNAND cycling/retention, IGZO/2D channel cells & charge-trap engineering |
| **IEEE IRPS 2026** | Reliability physics symposium index | 18 | 12 | 4 | Endurance, data retention, RTN, disturb mechanisms & gate-dielectric breakdown physics |
| **IEEE IITC 2026** | Interconnect technology conference index | 12 | 6 | — | Mo metallization, CMP & wafer-to-wafer (W2W) hybrid bonding unit processes |
| **IEEE ESSERC 2026** | European solid-state research (Session A1L-A / Track 12) | 8 | 6 | 2 | 10 ns 3D vertical Si FeFET & 650 °C thermal-budget limits in OS-FeFETs |
| **IEEE ISSCC 2026** | Solid-state circuits (Memory / CIM / Interface Sessions) | 28 | 4 | 1 | 332L CBA QLC circuit architecture & high-speed NAND I/O / periphery design |
| **IEEE SISC 2026** | Semiconductor interface specialists (pre-conference talks) | 7 | 4 | — | Gate-dielectric interfaces, trap characterization & ferroelectric/oxide interfacial physics |
| **Total (2026)** | **8 Conferences Complete** | **680** | **205** | **38** | **16 Integrated PI Categories** |

Across this 205-paper corpus, classification follows a **device-essence-first** 16-category hierarchy rather than generic functional buckets: `Ferro` (`48`), `CTF/Cell` (`28`), `IGZO` (`28`), `Design/Arch` (`21`), `Bonding` (`19`), `Reliability` (`17`), `Interconnect` (`16`), `Etch/Depo` (`6`), `CBA` (`3`), `HBF` (`3`), `Segmented CT` (`2`), `MILC` (`2`), `F/G` (`1`), `CSL` (`1`), `HCF` (Horizontal Channel Flash / Vertical Gate, `1`), and `ETC` (`9`).

### B. Industry Research (`Industry` — Present Pulse)

To connect R&D breakthroughs to commercial execution, the industry track runs a rolling **7-day global monitor** across the **five major NAND manufacturing camps**—**Samsung Electronics**, **SK hynix / Solidigm**, **Micron**, **Kioxia / SanDisk**, and **YMTC** (excluding standalone equipment-vendor PR unless tied directly to fab tool-in or line conversion)—organized along three axes:

1. **Product & Technology Development:** High-layer 3D NAND roadmaps (375L–500L+ generation transitions), wafer-bonded architectures, PLC/QLC enterprise SSD commercialization, and AI-targeted high-bandwidth/TSV-coupled NAND solutions (such as `zNAND-O` and `HBF`).
2. **Fab Capacity, CapEx & Line Transitions:** Greenfield/brownfield fab investments, wafer capacity trajectories, line conversions, and multi-quarter supply projections.
3. **Executive & Market Signals:** Official investor-conference remarks, regulatory filings, long-term supply agreements (LTAs), and structural shifts from commodity consumer NAND toward customized data-center and AI storage.

Every industry brief strictly separates **`[Official Disclosure]`** (corporate newsrooms, IR/regulatory filings, executive keynotes) from **`[Media / Market Observation]`** (trade press and market-research forecasts, with explicit flagging of single-source reports).

### C. Patent Intelligence (`Patents` — Far Future, 3–7+ yrs · Planned Expansion)

The **`Patents`** track is slated as the next major expansion of this archive. While relevant patent disclosures (such as `US12581658B2`, `US20250118547A1`, `US12740140B2`, `US20260122907A1`, and `US20260290452A1`) are already cross-referenced inside conference analyses, the dedicated `Patents` track will systematically monitor **USPTO, EPO, WIPO, KIPO, and JPO** publications to trace structural ideas **3–7+ years** before commercial production:

- Early cell/channel geometries (horizontal channel / vertical gate topologies, segmented charge-trap layers, multi-seed crystallization, and 2D/oxide channels)
- High-aspect-ratio etch/fill schemes, barrier-less metallization, and stress-compensation structures
- Multi-tier wafer-to-wafer bonding, backside power/routing, and periphery-under/over-array layouts

---

## 3. Verification & Editorial Standards

Every published note follows a four-part editorial standard designed to keep the archive strictly verifiable:

1. **100% Public-Domain Sourcing:** All metrics, architectural schematics, and tables are derived solely from publicly disclosed IEEE/JSAP programs and proceedings, open patent filings, official corporate disclosures, and public technical media.
2. **Fact-Only, Zero-Editorializing Policy:** Articles separate verifiable measurements, simulations, and author-reported trade-offs from speculation. Claims without primary-source backing, unverified yield/cost extrapolations, and subjective hype are excluded.
3. **Independent Pre-Publication Audit:** Before any research draft is translated and published to this site, every numerical metric, unit, attribution, URL, and schematic diagram undergoes an independent primary-source audit against archived source materials.
4. **Conceptual Schematics Notice:** Vector diagrams authored for this site are conceptual schematics built strictly from published text to clarify device or integration structure—never misrepresented as original paper figures.

---

## 4. Reference Electrostatics: Cylindrical GAA Baseline

In a vertical gate-all-around (GAA) 3D NAND cell, radial curvature concentrates the tunnel-oxide electric field $E_{ox}(r)$ at the inner channel wall $r_{ch}$ relative to a planar stack:

$$
E_{ox}(r) = \frac{V_{ox}}{r \ln\!\left(\frac{r_{eff}}{r_{ch}}\right)}
$$

where $V_{ox}$ is the potential drop across the effective gate dielectric stack and $r_{eff}$ is the permittivity-weighted outer gate radius. Injecting trapped charge density $Q_{trap}$ at the charge-trap radius $r_t$ shifts the cell threshold voltage by:

$$
\Delta V_{th} = -\frac{Q_{trap}\, r_t}{\varepsilon_0 \varepsilon_{box}} \ln\!\left(\frac{r_{gate}}{r_t}\right)
$$

Tightening $r_{ch}$ enhances program/erase efficiency through geometric field concentration, while simultaneously magnifying the sensitivity of $V_{th}$ distribution to vertical HARC etch CD taper along the string.

![3D NAND Vertical Channel Cross-Section](/images/welcome-3d-nand-cross-section.svg)

*Fig. 1 — Schematic cross-section of a vertical GAA 3D NAND channel hole intersecting alternating wordline (W/Mo) gates and ILD spacers, illustrating concentric ONO charge-trap layers, macaroni Poly-Si channel, and HARC CD taper ($r_{ch}$).*
