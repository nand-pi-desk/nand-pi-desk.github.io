---
title: "Welcome: Scope, Methodology & Editorial Principles"
description: "Editorial manifesto for NAND PI Notes — examining the physical coupling between unit-process integration constraints and electrical device behavior across 300L–800L+ 3D NAND, FeNAND, and emerging 3D memories."
pubDate: 2026-12-04
category: "Editorial"
source: "Editorial Manifesto"
pinned: true
---

## 1. Why This Archive Exists

Public discussions of 3D NAND and next-generation non-volatile memory (FeNAND, High-Bandwidth Flash) often reduce generational progress to a single headline number: stacked layer count (300L, 400L, 800L+). From a process integration standpoint, layer count is only the visible outcome.

What actually governs yield, bit density, and product reliability is the tight physical coupling between **unit-process constraints** and **electrical device behavior**:

- How **high-aspect-ratio contact (HARC) plasma etching** bow, twist, and CD taper alter local cylindrical gate electrostatics and vertical $V_{th}$ uniformity across multi-deck strings.
- How **ALD step coverage**, precursor chemistry, and **thermal budget** limits dictate grain-boundary trap density, cell current ($I_{cell}$), random telegraph noise (RTN), and charge-retention tails.
- How **thin-film mechanical stress**, wafer warpage, and Cu-Cu hybrid bonding overlay constrain scaling of Z-pitch, replacement metal gate (RMG) wordlines, and CMOS-under/over-array periphery.

**NAND PI Notes** exists to bridge conference abstracts and fab-level integration reality—breaking down publicly disclosed device architectures through the lens of process physics and integration trade-offs.

---

## 2. Analytical Framework & Public-Domain Policy

Every technical note published in this archive adheres to three strict editorial principles:

1. **100% Public-Domain Sourcing:** All structural schematics, physical interpretations, and benchmark tables are derived exclusively from publicly available conference proceedings (**IEEE IEDM, VLSI Symposium, IMW, IRPS**), peer-reviewed literature, and published patent filings (**USPTO / EPO**).
2. **Balanced Trade-Off Analysis:** New materials and integration schemes rarely offer free wins. Rather than summarizing headline gains alone, each analysis explicitly examines both the **enabling physical mechanism** and its **structural, process, or reliability bottlenecks** (e.g., RC delay vs. barrier-less reliability, thermal budget vs. mobility, multi-deck overlay vs. cost of ownership).
3. **Independent Engineering Perspective:** All commentary is independent technical analysis and does not represent any semiconductor manufacturer, equipment vendor, or research institution.

---

## 3. Three Time-Horizon Tracks

Notes in this archive are organized along the semiconductor technology timeline rather than rigid functional silos:

| Track | Horizon | Primary Public Sources | Analytical Focus |
| :--- | :--- | :--- | :--- |
| **Patents** | Far Future (3–7+ yrs) | Published USPTO / EPO / WIPO filings | Early architectural IP, novel cell/array geometries & structural integration concepts |
| **Conferences** | Near Future (1–3 yrs) | IEEE IEDM, VLSI Symposium, IMW, IRPS | Silicon-proven R&D, unit-process breakthroughs & electrical reliability trade-offs |
| **Industry** | Present Pulse | Public announcements, roadmaps & teardowns | Commercial production shifts, node ramps, packaging transitions & market dynamics |

### Reference Electrostatics: Cylindrical GAA Field Concentration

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
