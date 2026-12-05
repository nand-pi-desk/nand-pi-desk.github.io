---
title: "[Pre-IEDM 2026 Preview] 18 Key NAND Flash Papers Across 11 Categories & Deep-Dive into 8 Ferroelectric NAND Studies"
description: "Pre-conference factual preview of 18 key NAND Flash presentations from the IEEE IEDM 2026 Official Technical Program (v3), organized across Part 1 (Cell, Device & Channel — 13 papers, including 8 Ferroelectric NAND studies) and Part 2 (Bonding, Architecture & Operation — 5 papers)."
pubDate: 2026-12-05T10:05:00+09:00
category: "Conferences"
source: "IEEE IEDM 2026 (Program v3)"
tags: ["IEDM2026", "3D-NAND", "FeNAND", "MILC", "Segmented-CT", "IGZO", "CBA", "HBF"]
---

> **Pre-IEDM 2026 Preview — Source & Schematic Notice**  
> This preview summarizes strictly objective technical facts disclosed in advance of the 72nd IEEE International Electron Devices Meeting (IEDM 2026, December 12–16, 2026, San Francisco), based on the [IEEE IEDM 2026 Official Technical Program PDF (v3)](https://ieee-iedm.org/wp-content/uploads/2026/11/2026_IEDM_Program_v3.pdf), the [MapYourShow Official Session Portal](https://iedm26.mapyourshow.com/8_0/sessions/index.cfm), session Co-Chair overviews, and corresponding public patent disclosures and reviews.  
> All SVG diagrams in this article are **conceptual schematics** created to aid comprehension of the published abstract text and are **not** original figures from the papers.

---

## Intro — Overview of 18 Key NAND Presentations at IEEE IEDM 2026

Excluding `ETC` entries, **18 key NAND presentations** selected across 11 core technical categories from the IEEE IEDM 2026 official program are organized along two primary axes: **Part 1 (Cell · Device · Channel)** and **Part 2 (Bonding · Architecture · Operation)**.

- **Part 1. Cell · Device · Channel (6 categories · 13 papers):** `CTF/Cell` (1), `F/G` (1), `Segmented CT` (1), `MILC` (1), `IGZO` (1), and `Ferro` (8, accounting for 44.4% of the total).
- **Part 2. Bonding · Architecture · Operation (5 categories · 5 papers):** `CBA` (1), `CSL` (1), `Reliability` (1), `HBF` (1), and `Design/Arch` (1).

![IEEE IEDM 2026 18 Key NAND Presentations — 11-Category Distribution](/images/iedm2026-preview/iedm2026_taxonomy_overview.svg)

*Fig. 1 — Distribution of 18 key NAND presentations across 11 technical categories based on the IEEE IEDM 2026 Official Technical Program PDF (v3).*

### Summary Table of All 18 Presentations

| Part | Category | Count | Paper ID | Affiliation | Abstract-Disclosed Highlights |
| :--- | :--- | :---: | :--- | :--- | :--- |
| **Part 1** | `CTF/Cell` | 1 | [`[11-7]`](#1-1-ctfcell-9th-generation-2tb-qlc-3d-nand-11-7-samsung-electronics) | Samsung Electronics | 9th-Gen 2Tb QLC, fluorine-free Mo gate, ONO redesign, HARC optimization |
| **Part 1** | `F/G` | 1 | [`[11-8]`](#1-2-fg-240-layer-floating-gate-plc-nand-11-8-solidigm--sk-hynix) | Solidigm · SK Hynix | 240-layer FG PLC, 30.9 Gb/mm², digital-timing Timed SSPC |
| **Part 1** | `Segmented CT` | 1 | [`[11-5]`](#1-3-segmented-ct-30-nm-z-pitch-asd-self-aligned-ctl-confinement--airgap-co-integration-11-5-imec--ku-leuven--kokusai-electric) | imec · KU Leuven · Kokusai Electric | 30 nm Z-pitch ASD self-aligned SiN CTL confinement, airgap, high-k liner |
| **Part 1** | `MILC` | 1 | [`[11-6]`](#1-4-milc-multi-seed-milc-large-grain-si-channel-integration-11-6-sk-hynix) | SK Hynix | Multi-seed MILC large-grain Si channel, 176-WL (>500-WL), 3× cell current |
| **Part 1** | `IGZO` | 1 | [`[38-2]`](#1-5-igzo-vertically-stacked-igzo-gaa-high-voltage-device-38-2-imec) | imec | Vertically stacked IGZO GAA HV device, BV > 27 V (OFF-state), 35 nm channel hole radius scaling & first array operation |
| **Part 1** | **`Ferro`** | **8** | [`[2-1]`](#1-low-vpass-operation--poly-si-chip-level-demonstration-2-1-sk-hynix),[`[2-2]`](#2-pass-disturb-suppression--multi-bit-operation-2-3-kaist--2-2-postech--samsung),[`[2-3]`](#2-pass-disturb-suppression--multi-bit-operation-2-3-kaist--2-2-postech--samsung),[`[24-6]`](#4-fenand-array-based-in-storage-computing-for-moe-llm-24-6-peking-univ--beihang-univ),[`[32-4]`](#3-array-erase--endurance-challenges-in-oxide-os-and-2d-channel-fenand-32-5--35-3--40-4--32-4),[`[32-5]`](#3-array-erase--endurance-challenges-in-oxide-os-and-2d-channel-fenand-32-5--35-3--40-4--32-4),[`[35-3]`](#3-array-erase--endurance-challenges-in-oxide-os-and-2d-channel-fenand-32-5--35-3--40-4--32-4),[`[40-4]`](#3-array-erase--endurance-challenges-in-oxide-os-and-2d-channel-fenand-32-5--35-3--40-4--32-4) | SK Hynix · SAIT/Samsung · POSTECH · KAIST · NUS · Peking Univ. | 176L 4D FeNAND chip demo, Pass-Disturb suppression, OS/2D channels, endurance, ΔISC |
| **Part 2** | `CBA` | 1 | [`[1-2]`](#2-1-cba-cell-periphery-wafer-bonding-separation--memory-specific-periphery-platform-1-2-sk-hynix-keynote) | SK Hynix | Cell-periphery wafer bonding separation, memory-specific HKMG·RMG·FinFET, DTCO/STCO |
| **Part 2** | `CSL` | 1 | [`[24-4]`](#2-2-csl-source-line-shutter-ssa--xtacking-3-tier-compute-in-3d-nand-24-4-peking-univ--ymtc) | Peking Univ. · YMTC | 232-layer Xtacking 3-tier bonding, source-line shutter (SSA), 47.9 TOPS@INT8 |
| **Part 2** | `Reliability` | 1 | [`[35-2]`](#2-3-reliability-negative-region--52-v-vt-placement--vpass1v-pgm-inhibit-35-2-notre-dame--univ-of-seoul--samsung--penn-state) | Notre Dame · Univ. of Seoul · Samsung · Penn State | -5.2 V centered TLC MW placement, ISPP -97% · READ -96%, $V_{\text{PASS}} = 1\text{ V}$ PGM-inhibit |
| **Part 2** | `HBF` | 1 | [`[T3]`](#2-4-hbf-ai-memory-subsystems--high-bandwidth-flash-t3-intel-tutorial) | Intel | AI memory hierarchy, `Tokens/sec/$` optimization, High Bandwidth Flash (HBF) |
| **Part 2** | `Design/Arch` | 1 | [`[SC2-4]`](#2-5-designarch-nand-technology-system-scaling--memory-storage-convergence-sc2-4-micron-short-course) | Micron | NAND technology-to-system scaling mapping & memory-storage convergence |

---

## Part 1. Cell · Device · Channel (6 Categories · 13 Papers)

### 1-1. [CTF/Cell] 9th-Generation 2Tb QLC 3D NAND (`[11-7]` Samsung Electronics)

- **Paper:** *Achieving TLC-like Endurance and Retention in 9th-Generation 2Tb QLC 3D NAND Flash Memory* ([MapYourShow](https://iedm26.mapyourshow.com/8_0/sessions/session-details.cfm?ScheduleID=211) · [Program PDF p.46](https://ieee-iedm.org/wp-content/uploads/2026/11/2026_IEDM_Program_v3.pdf#page=46))
- **Key Technical Summary:**
  - Reports endurance and retention characteristics approaching TLC levels in a 9th-generation 2Tb QLC 3D NAND Flash memory.
  - Reduces shallow trap sites at the tunnel oxide / charge-trap nitride interface to suppress trap-assisted electron tunneling during retention, and introduces new material engineering to achieve electrical robustness against anode hole injection (AHI) damage during program/erase cycling.
  - Redesigns the ONO stack for a fluorine-free molybdenum (Mo) gate to restore cell reliability, applies flexible cell pitch across wordlines to compensate inter-wordline reliability variations, optimizes HARC etching to suppress channel-hole profile distortion, and integrates a seeded poly-channel architecture (per paper abstract and Session 11 Co-Chair overview).

![11-7 9th-Gen 2Tb QLC 3D NAND Conceptual Schematic](/images/iedm2026-preview/iedm2026_paper_11-7.svg)

*Conceptual schematic based on the `[11-7]` official abstract (not an original paper figure).*

### 1-2. [F/G] 240-Layer Floating-Gate PLC NAND (`[11-8]` Solidigm · SK Hynix)

- **Paper:** *Innovations in Floating-Gate PLC NAND Flash* ([MapYourShow](https://iedm26.mapyourshow.com/8_0/sessions/session-details.cfm?ScheduleID=212) · [Program PDF p.46](https://ieee-iedm.org/wp-content/uploads/2026/11/2026_IEDM_Program_v3.pdf#page=46) · [PC Watch Review](https://pc.watch.impress.co.jp/docs/column/semicon/2158572.html))
- **Key Technical Summary:**
  - Scales the floating-gate (FG) PLC (5-bit/cell) NAND platform from 192 to 240 layers with a 3.7% vertical pitch reduction and 5.1% 2D pillar pitch reduction, achieving an areal bit density of 30.9 Gb/mm².
  - Introduces timed selective slow programming convergence (timed SSPC), replacing conventional analog SSPC bias with digital timing ratios to recover reliability and performance margins under high multi-level operation.
  - Demonstrates experimentally that timed SSPC narrows programmed state distributions in both QLC and PLC modes, enabling the recovered margin to be traded for lower RBER or faster programming with larger ISPP step sizes.

![11-8 240-Layer Floating-Gate PLC NAND Conceptual Schematic](/images/iedm2026-preview/iedm2026_paper_11-8.svg)

*Conceptual schematic based on the `[11-8]` official abstract (not an original paper figure).*

### 1-3. [Segmented CT] 30 nm Z-Pitch ASD Self-Aligned CTL Confinement & Airgap Co-Integration (`[11-5]` imec · KU Leuven · Kokusai Electric)

- **Paper:** *Self-aligned Charge-Trap-Layer Confinement by Area-Selective-Deposition and Airgap co-Integration for Improved Retention and Cell Interference in 30 nm Z-pitch 3D-NAND* ([MapYourShow](https://iedm26.mapyourshow.com/8_0/sessions/session-details.cfm?ScheduleID=110) · [Program PDF p.45](https://ieee-iedm.org/wp-content/uploads/2026/11/2026_IEDM_Program_v3.pdf#page=45) · [Patent US20250118547A1](https://patents.google.com/patent/US20250118547A1/en))
- **Key Technical Summary:**
  - Demonstrates a self-aligned process in 30 nm Z-pitch 3D NAND that completely separates and confines the SiN charge-trap layer (CTL) inside the memory hole (CTC) via surface-differentiated area-selective deposition (ASD).
  - Enables thickness control of the confined CTL while simultaneously allowing co-integration of local airgaps (AG) between separated CTL regions.
  - Reports that baseline confined-CTL devices exhibit degraded programming performance relative to continuous-CTL devices, and recovers programming efficiency without sacrificing complete CTL separation by introducing a wrap-around high-k (Hk) liner.
  - Confirms improved retention and reduced cell-to-cell interference via CTC, with further suppression of neighbor-cell-induced barrier lowering (NIBL) achieved through airgap co-integration.

![11-5 30 nm Z-Pitch ASD Confined CTL and Airgap Conceptual Schematic](/images/iedm2026-preview/iedm2026_paper_11-5.svg)

*Conceptual schematic based on the `[11-5]` official abstract (not an original paper figure).*

### 1-4. [MILC] Multi-Seed MILC Large-Grain Si Channel Integration (`[11-6]` SK Hynix)

- **Paper:** *Advanced MILC Channel Integration for Enhanced Cell Current and Reliable Operation in High-Layer (>176-WL) 3D NAND Flash Memory* ([MapYourShow](https://iedm26.mapyourshow.com/8_0/sessions/session-details.cfm?ScheduleID=210) · [Program PDF p.46](https://ieee-iedm.org/wp-content/uploads/2026/11/2026_IEDM_Program_v3.pdf#page=46))
- **Key Technical Summary:**
  - Integrates a large-grain silicon channel into 176-WL 3D NAND Flash memory using a multi-seed metal-induced lateral crystallization (MILC) process, and reports extendability to >500-WL structures.
  - Achieves a 3× increase in cell current, a 30% improvement in subthreshold swing (SS), and improved threshold voltage ($V_t$) uniformity.

![11-6 Multi-Seed MILC Large-Grain Channel Conceptual Schematic](/images/iedm2026-preview/iedm2026_paper_11-6.svg)

*Conceptual schematic based on the `[11-6]` official abstract (not an original paper figure).*

### 1-5. [IGZO] Vertically Stacked IGZO GAA High-Voltage Device (`[38-2]` imec)

- **Paper:** *Ultra-small Footprint Vertically Stacked IGZO-based GAA High-Voltage Device for Future 3D-NAND Flash and High Bandwidth Storage Periphery* ([MapYourShow](https://iedm26.mapyourshow.com/8_0/sessions/session-details.cfm?ScheduleID=379) · [Program PDF p.117](https://ieee-iedm.org/wp-content/uploads/2026/11/2026_IEDM_Program_v3.pdf#page=117))
- **Key Technical Summary:**
  - Reports the first CMOS BEOL- and 3D NAND process-compatible vertical-channel IGZO multi-gate GAA high-voltage device targeting the large footprint and delay constraints of high-breakdown-voltage (BV) peripheral transistors in 3D NAND and High Bandwidth Storage (HBS) program/read paths.
  - Replacing the poly-Si channel with IGZO improves OFF-state breakdown voltage by ~4× (`BV > 27 V (OFF-state)`), while drain-contact and ungated-extension engineering yields $I_{D,\text{ON}} \sim 1\ \mu\text{A}/\mu\text{m}$ without BV degradation.
  - Scaling gate pitch to 45 nm raises $I_{D,\text{ON}}$ to $\sim 100\ \mu\text{A}/\mu\text{m}$ while maintaining BV ~18 V; channel-hole radius scaling to 35 nm and array operation are demonstrated for the first time.

![38-2 Vertically Stacked IGZO GAA High-Voltage Device Conceptual Schematic](/images/iedm2026-preview/iedm2026_paper_38-2.svg)

*Conceptual schematic based on the `[38-2]` official abstract (not an original paper figure).*

### 1-6. [Ferro — Deep-Dive] Shared Bottlenecks & Quantitative Benchmarks Across 8 FeNAND Papers

Eight of the 18 presentations (44.4%) focus on ferroelectric-based NAND (`Ferro`). Across these eight abstracts, the recurring engineering bottlenecks and experimental axes group into four themes: (1) low-$V_{\text{PASS}}$ operation and Poly-Si chip-level demonstration, (2) pass-disturb suppression, (3) erase, array-level, and endurance limits in unipolar oxide-semiconductor (OS) and 2D channels, and (4) FeNAND array-based in-storage computing (ISC) for MoE LLM inference.

![Part 1-6 Ferro 8 Papers Shared Bottlenecks and Channel Strategy Map](/images/iedm2026-preview/iedm2026_ferro_landscape.svg)

*Conceptual positioning map based on the 8 `[Ferro]` official abstracts (not an original paper figure).*

#### (1) Low-$V_{\text{PASS}}$ Operation & Poly-Si Chip-Level Demonstration (`[2-1]` SK Hynix)

- **Paper:** *Chip-Level Demonstration of 176-Layer 4D Ferroelectric NAND Towards High-Bandwidth and Ultra-Low-Power Operations* ([MapYourShow](https://iedm26.mapyourshow.com/8_0/sessions/session-details.cfm?ScheduleID=49) · [Program PDF p.20](https://ieee-iedm.org/wp-content/uploads/2026/11/2026_IEDM_Program_v3.pdf#page=20) · [Patent US12581658B2](https://patents.google.com/patent/US12581658B2/en))
- **Key Technical Summary:**
  - Demonstrates chip-level operation of a 176-layer 4D FeNAND using a conventional NAND-compatible Poly-Si channel, avoiding the block-erase efficiency limitation caused by low hole mobility in oxide-semiconductor (OSC) channel FeNAND.
  - Gate-stack engineering optimizing the intermediate ferroelectric (FE) layer and channel-side interfacial layer (IL) achieves an erase $V_{\text{th}} < 1\text{ V}$ and a memory window (MW) exceeding 6 V.
  - Projects a 32% reduction in energy per bit (EpB) when lowering $V_{\text{PASS}}$ from 6 V (`6V-class`) to 3 V.

![2-1 176-Layer Poly-Si 4D FeNAND Conceptual Schematic](/images/iedm2026-preview/iedm2026_paper_2-1.svg)

*Conceptual schematic based on the `[2-1]` official abstract (not an original paper figure).*

#### (2) Pass-Disturb Suppression & Multi-Bit Operation (`[2-3]` KAIST · `[2-2]` POSTECH / Samsung)

- **`[2-3]` KAIST:** *Hidden Domain-State Engineering for Pass-Disturb Suppression in FeFET-Based 3D NAND Flash Memory* ([MapYourShow](https://iedm26.mapyourshow.com/8_0/sessions/session-details.cfm?ScheduleID=51) · [Program PDF p.21](https://ieee-iedm.org/wp-content/uploads/2026/11/2026_IEDM_Program_v3.pdf#page=21))
  - **Key Technical Summary:** Proposes controlling internal ferroelectric domain states that are not visible during electrical readout via pre-switching operations to suppress unintended $V_{\text{th}}$ shifts under high-$V_{\text{PASS}}$ stress in multi-hundred-layer 3D Fe-NAND. In the high-$V_{\text{th}}$ state, pre-switching low-field-switching domains suppresses negative $\Delta V_{\text{th}}$ from partial polarization reversal; in the low-$V_{\text{th}}$ state, partial reversal of intentionally preserved switchable domains compensates positive $\Delta V_{\text{th}}$ from charge trapping. This reduces pass-disturb by up to 87% and achieves $>10^7$ $V_{\text{PASS}}$ cycles under TLC operation.

![2-3 3D Fe-NAND Hidden Domain-State Engineering Conceptual Schematic](/images/iedm2026-preview/iedm2026_paper_2-3.svg)

*Conceptual schematic based on the `[2-3]` official abstract (not an original paper figure).*

- **`[2-2]` POSTECH · Samsung Electronics:** *A 5-bit Ferroelectric–Ionic Hybrid FET with $>10^7\text{ s}$ Retention and Disturb-Free Operation toward 3D V-NAND via Polarization-Engineered Asymmetric Barrier and Time-Scale Selective Switching* ([MapYourShow](https://iedm26.mapyourshow.com/8_0/sessions/session-details.cfm?ScheduleID=50) · [Program PDF p.20](https://ieee-iedm.org/wp-content/uploads/2026/11/2026_IEDM_Program_v3.pdf#page=20))
  - **Key Technical Summary:** Demonstrates a 3D-stackable ferroelectric-ionic hybrid FET addressing pass-disturb and retention limits of ionic memory in series V-NAND strings without array area overhead. Polarization of an embedded FE layer asymmetrically modulates the ion migration barrier by 0.2 eV, yielding $>10^7\text{ s}$ room-temperature retention. Exploiting a ~1,000× time-scale separation between FE switching ($\sim\text{ns}$) and ion migration ($\sim\mu\text{s}$), a short inhibit pulse screens the $V_{\text{PASS}}$ field on unselected cells, reducing pass-disturb $\Delta V_{\text{th}}$ from 680 mV to 21 mV (confirmed by measurement and TCAD). The device also achieves ~8.1 V MW, 5-bit operation, and $>10^7$ cycling endurance (<3% window loss).

![2-2 Ferroelectric-Ionic Hybrid FET Conceptual Schematic](/images/iedm2026-preview/iedm2026_paper_2-2.svg)

*Conceptual schematic based on the `[2-2]` official abstract (not an original paper figure).*

#### (3) Array, Erase & Endurance Challenges in Oxide (OS) and 2D-Channel FeNAND (`[32-5]` · `[35-3]` · `[40-4]` · `[32-4]`)

- **`[32-5]` SAIT · Samsung Electronics:** *Overcoming Array-Level Challenges for Low-Power Oxide-Channel Ferroelectric NAND Flash* ([MapYourShow](https://iedm26.mapyourshow.com/8_0/sessions/session-details.cfm?ScheduleID=337) · [Program PDF p.101](https://ieee-iedm.org/wp-content/uploads/2026/11/2026_IEDM_Program_v3.pdf#page=101) · [Patent US20260122907A1](https://patents.google.com/patent/US20260122907A1/en))
  - **Key Technical Summary:** Extends low-$V_{\text{PASS}}$ FeNAND (LVP FeNAND) combining a ferroelectric gate stack with an oxide-semiconductor channel to array-level operation. Identifies structural constraints in block erase and program inhibition at array scale, and demonstrates page-level erase and low-voltage program-inhibition solutions (per Session 32 Co-Chair overview).

![32-5 LVP Oxide-Channel FeNAND Conceptual Schematic](/images/iedm2026-preview/iedm2026_paper_32-5.svg)

*Conceptual schematic based on the `[32-5]` official abstract (not an original paper figure).*

- **`[35-3]` SAIT:** *Endurance Failure Pathways in Oxide-Channel Ferroelectric NAND: Switching-Accelerated Breakdown and Trap-Mediated Memory Window Degradation* ([MapYourShow](https://iedm26.mapyourshow.com/8_0/sessions/session-details.cfm?ScheduleID=362) · [Program PDF p.109](https://ieee-iedm.org/wp-content/uploads/2026/11/2026_IEDM_Program_v3.pdf#page=109))
  - **Key Technical Summary:** Shows that although oxide-channel FeNAND can mitigate polarization-induced cycling degradation via a depolarized erase (ERS) state unlike conventional Si-channel FeNAND, it remains limited by two distinct endurance failure pathways: catastrophic dielectric breakdown and trap-mediated memory window (MW) degradation. Decouples both failure modes, investigates their underlying physical mechanisms, and proposes an operation-based strategy to recover degraded MW.

![35-3 Oxide-Channel FeNAND Endurance Failure Pathways Conceptual Schematic](/images/iedm2026-preview/iedm2026_paper_35-3.svg)

*Conceptual schematic based on the `[35-3]` official abstract (not an original paper figure).*

- **`[40-4]` National University of Singapore · University of Notre Dame:** *First Demonstration of Oxide-Semiconductor Dual-Gate Polarization-Boosted Charge-Trapping Flash: Comprehensive Modeling and Experimental Validation* ([MapYourShow](https://iedm26.mapyourshow.com/8_0/sessions/session-details.cfm?ScheduleID=397) · [Program PDF p.123](https://ieee-iedm.org/wp-content/uploads/2026/11/2026_IEDM_Program_v3.pdf#page=123))
  - **Key Technical Summary:** Reports the first oxide-semiconductor (OS) dual-gate polarization-boosted charge-trapping flash (PB-CTF) overcoming unipolar OS erase limitations through a channel-clamping mechanism. Establishes and validates a self-consistent dynamic model coupling multiphase $\text{ZrO}_2$ antiferroelectric (AFE) polarization switching, electron tunneling, and charge trapping/detrapping, demonstrating a 10.3 V clockwise MW at ±13 V operation, 6.9 V retention after $10^5$ cycles, and projected 10-year data retention.

![40-4 OS Dual-Gate PB-CTF Conceptual Schematic](/images/iedm2026-preview/iedm2026_paper_40-4.svg)

*Conceptual schematic based on the `[40-4]` official abstract (not an original paper figure).*

- **`[32-4]` SAIT · Yonsei University:** *First Demonstration of 2D-Channel Ferroelectric NAND Achieving >11 V Memory Window for Extreme 3D Scaling* ([MapYourShow](https://iedm26.mapyourshow.com/8_0/sessions/session-details.cfm?ScheduleID=336) · [Program PDF p.101](https://ieee-iedm.org/wp-content/uploads/2026/11/2026_IEDM_Program_v3.pdf#page=101))
  - **Key Technical Summary:** Reports the first experimental demonstration of 2D $\text{MoS}_2$-channel FeNAND operation. Single-crystal monolayer $\text{MoS}_2$ FeNAND operating in unipolar accumulation mode achieves a memory window exceeding 11 V, steep SS, low power, and disturb-free operation. Devices fabricated with 200 mm wafer-scale directly grown $\text{MoS}_2$ achieve an average MW > 10 V, accompanied by an analysis of direct-growth process challenges and reliability considerations for 2D-channel integration.

![32-4 2D MoS2-Channel FeNAND Conceptual Schematic](/images/iedm2026-preview/iedm2026_paper_32-4.svg)

*Conceptual schematic based on the `[32-4]` official abstract (not an original paper figure).*

#### (4) FeNAND Array-Based In-Storage Computing for MoE LLM (`[24-6]` Peking Univ. · Beihang Univ.)

- **Paper:** *Novel Mask-Routed Charge-Domain Δ-In-Storage-Computing on FeNAND Array with Sudoku-Like Expert-Mapping and Coprime-Factor Weight-Encoding for High-Throughput Mixture-of-Experts LLM Inference* ([MapYourShow](https://iedm26.mapyourshow.com/8_0/sessions/session-details.cfm?ScheduleID=292) · [Program PDF p.81](https://ieee-iedm.org/wp-content/uploads/2026/11/2026_IEDM_Program_v3.pdf#page=81))
- **Key Technical Summary:**
  - Experimentally demonstrates mask-routed charge-domain Δ-in-storage-computing (MR-ΔISC) on a 3D FeNAND array for edge MoE LLM inference.
  - Employs Sudoku-like expert mapping across 3D FeNAND WL layers, combining (1) Mask WL layers using series-connected multi-level $V_{\text{th}}$ cells for string-level expert-selection gating and (2) Weight WL layers integrating coprime-factor weight encoding, a ferroelectric Δ-DAC, and string-current-clamped temporal $V_{\text{th}}$ access—achieving 89.6× higher throughput and 4.6× higher energy efficiency for edge MoE LLM inference.

![24-6 3D FeNAND MR-Delta-ISC Architecture Conceptual Schematic](/images/iedm2026-preview/iedm2026_paper_24-6.svg)

*Conceptual schematic based on the `[24-6]` official abstract (not an original paper figure).*

#### Quantitative Benchmark Comparison of the 8 Ferroelectric NAND Papers

| Paper ID | Affiliation | Channel / Device Structure | Target Bottleneck | Abstract-Disclosed Metrics |
| :--- | :--- | :--- | :--- | :--- |
| `[2-1]` | SK Hynix | Poly-Si 176L 4D FeNAND | OSC hole-mobility erase limit, high-$V_{\text{PASS}}$ power | MW > 6 V, Erase $V_{\text{th}} < 1\text{ V}$, $V_{\text{PASS}}$ 6 V → 3 V (EpB -32% projected) |
| `[2-2]` | POSTECH · Samsung | FE-Ionic Hybrid FET | Series-string Pass-Disturb & retention | MW ~8.1 V (5-bit), $>10^7\text{ s}$ retention, Disturb 680 → 21 mV, $>10^7$ cyc (<3% loss) |
| `[2-3]` | KAIST | 3D FeFET NAND (pre-switching) | Pass-Disturb under high $V_{\text{PASS}}$ | Up to 87% Pass-Disturb reduction, TLC $>10^7$ $V_{\text{PASS}}$ cycles |
| `[32-4]` | SAIT · Yonsei Univ. | 2D monolayer $\text{MoS}_2$ FeNAND | Extreme 3D scaling, 200 mm direct growth | Single-crystal MW > 11 V, 200 mm direct-grown avg. MW > 10 V |
| `[32-5]` | SAIT · Samsung | Oxide (OS) LVP FeNAND | Array-level block erase & PGM-inhibit limits | Page-level erase & low-voltage PGM-inhibit demonstrated (per Co-Chair summary) |
| `[35-3]` | SAIT | Oxide (OS) FeNAND | Cycling endurance failure pathways | Decoupled catastrophic breakdown vs. trap-mediated MW degradation; operation-based MW recovery |
| `[40-4]` | NUS · Notre Dame | OS Dual-Gate PB-CTF ($\text{ZrO}_2$) | Unipolar OS channel erase limit | 10.3 V MW at ±13 V, 6.9 V after $10^5$ cyc, 10-yr projected retention |
| `[24-6]` | Peking Univ. · Beihang Univ. | 3D FeNAND Array MR-ΔISC | Edge MoE LLM sparse activation throughput | 89.6× throughput, 4.6× energy efficiency |

---

## Part 2. Bonding · Architecture · Operation (5 Categories · 5 Papers)

### 2-1. [CBA] Cell-Periphery Wafer Bonding Separation & Memory-Specific Periphery Platform (`[1-2]` SK Hynix Keynote)

- **Keynote:** *Driving AI Memory Innovation: From Device Technology to AI Memory Platform (Invited)* ([MapYourShow](https://iedm26.mapyourshow.com/8_0/sessions/session-details.cfm?ScheduleID=21) · [Program PDF p.18](https://ieee-iedm.org/wp-content/uploads/2026/11/2026_IEDM_Program_v3.pdf#page=18) · [Patent US12740140B2](https://patents.google.com/patent/US12740140B2/en))
- **Key Technical Summary:**
  - Addresses the architectural shift from 2D to 3D memory driven by cell scaling limits and the evolving role of peripheral transistors when cell and periphery wafers are fabricated separately and joined via wafer bonding.
  - Presents memory-specific HKMG, RMG, and FinFET development—rather than direct adoption of logic processes—to address cost, high-voltage operation, pitch-limited design rules, leakage control, reliability, and thermal constraints in HBM and 3D stacking.
  - Outlines an AI memory platform combining pre-layout modeling, a transition from full-custom to hybrid custom-digital design methodologies, and memory-specific DTCO and STCO frameworks.

![1-2 CBA Wafer Bonding and Memory-Specific Periphery Conceptual Schematic](/images/iedm2026-preview/iedm2026_paper_1-2.svg)

*Conceptual schematic based on the `[1-2]` official abstract (not an original paper figure).*

### 2-2. [CSL] Source-Line Shutter (SSA) + Xtacking 3-Tier Compute-in-3D NAND (`[24-4]` Peking Univ. · YMTC)

- **Paper:** *Compute-in-3D NAND with Source-Line Shutter and Xtacking Technology for Efficient Mixture-of-Experts Large Language Model Acceleration* ([MapYourShow](https://iedm26.mapyourshow.com/8_0/sessions/session-details.cfm?ScheduleID=290) · [Program PDF p.80](https://ieee-iedm.org/wp-content/uploads/2026/11/2026_IEDM_Program_v3.pdf#page=80) · [Patent US20260290452A1](https://patents.google.com/patent/US20260290452A1/en))
- **Key Technical Summary:**
  - Implements Compute-in-3D NAND on a 232-layer 3D NAND platform (per Session 24 Co-Chair overview) for parallel VMM execution using weight-encoded cells and bitline current accumulation to accelerate MoE LLM inference.
  - Introduces a source-line shutter array (SSA) that finely partitions the common source line (CSL) of a 3D NAND block, supporting both binary shutters (B-shutter) for dynamic expert selection and multi-level shutters (M-shutter) with 16 calibrated levels for weighted accumulation.
  - Uses Xtacking wafer bonding to integrate the NAND compute array, dedicated compute/readout circuits, and shutter-control CMOS across three tiers, achieving 47.9 TOPS@INT8 peak throughput with a 3.9%p accuracy drop relative to the FP16 software baseline at system-level evaluation.

![24-4 Xtacking 3-Tier Compute-in-3D NAND Conceptual Schematic](/images/iedm2026-preview/iedm2026_paper_24-4.svg)

*Conceptual schematic based on the `[24-4]` official abstract (not an original paper figure).*

### 2-3. [Reliability] Negative-Region (-5.2 V) $V_t$ Placement & $V_{\text{PASS}} = 1\text{ V}$ PGM-Inhibit (`[35-2]` Notre Dame · Univ. of Seoul · Samsung · Penn State)

- **Paper:** *Revisiting Threshold Voltage Placement in 3D NAND Storage: An Energy-Reliability Co-Optimization* ([MapYourShow](https://iedm26.mapyourshow.com/8_0/sessions/session-details.cfm?ScheduleID=361) · [Program PDF p.109](https://ieee-iedm.org/wp-content/uploads/2026/11/2026_IEDM_Program_v3.pdf#page=109))
- **Key Technical Summary:**
  - Investigates through modeling and experiment how memory window (MW) placement governs the trade-offs among energy consumption, READ/PASS disturb, and program inhibition (PGM-inhibit) in 3D NAND.
  - Develops (i) a 3D structure-based energy model, (ii) an analytical disturb model incorporating MW placement and gate-stack charge dynamics, and (iii) a PGM-inhibit scheme achieving $V_{\text{PASS}} = 1\text{ V}$ self-boosting across X/Y/XY modes.
  - Derives and experimentally implements an optimal TLC MW centered at `-5.2 V MW`, achieving 97% ISPP energy reduction and 96% READ energy reduction while restoring program inhibition with negligible worst-case PGM disturb at `V_PASS = 1 V PGM-inhibit`, where conventional global self-boosting fails.

![35-2 -5.2 V Negative Threshold Voltage Placement Conceptual Schematic](/images/iedm2026-preview/iedm2026_paper_35-2.svg)

*Conceptual schematic based on the `[35-2]` official abstract (not an original paper figure).*

### 2-4. [HBF] AI Memory Subsystems & High Bandwidth Flash (`[T3]` Intel Tutorial)

- **Tutorial:** *Memory Technologies and System Co-Optimization in the AI Era: Past, Present and Future* ([MapYourShow](https://iedm26.mapyourshow.com/8_0/sessions/session-details.cfm?ScheduleID=15) · [Program PDF p.12](https://ieee-iedm.org/wp-content/uploads/2026/11/2026_IEDM_Program_v3.pdf#page=12))
- **Key Technical Summary:**
  - Reviews past, present, and future evolution and system-level integration of low-latency, high-bandwidth, low-power, and low-cost memory subsystems impacting `Tokens/sec/$` optimization in AI training and inference workloads.
  - Covers how emerging memory candidates—including High Bandwidth Flash (HBF) beyond conventional SRAM and DRAM/HBM—connect to addressing the AI Memory Wall.

![T3 AI Memory Hierarchy and HBF Integration Conceptual Schematic](/images/iedm2026-preview/iedm2026_paper_T3.svg)

*Conceptual schematic based on the `[T3]` official abstract (not an original tutorial figure).*

### 2-5. [Design/Arch] NAND Technology-System Scaling & Memory-Storage Convergence (`[SC2-4]` Micron Short Course)

- **Short Course:** *The Evolving Role of NAND: Technology and System Scaling from Traditional Storage to Memory-Storage Convergence* ([MapYourShow](https://iedm26.mapyourshow.com/8_0/sessions/session-details.cfm?ScheduleID=100) · [Program PDF p.16](https://ieee-iedm.org/wp-content/uploads/2026/11/2026_IEDM_Program_v3.pdf#page=16) · [Micron Technical Blog](https://www.micron.com/about/blog/memory/dram/unlocking-the-token-economy-micron-powers-ais-kv-cache))
- **Key Technical Summary:**
  - Re-examines the mapping between traditional NAND architectural attributes and core storage system metrics (density, performance, power), analyzing the interplay between storage system scaling and NAND technology scaling.
  - Examines how AI workloads are reshaping AI server storage requirements and expanding NAND's role from a passive storage medium to an active participant in memory-storage convergence.

![SC2-4 NAND Technology Scaling and Storage System Mapping Conceptual Schematic](/images/iedm2026-preview/iedm2026_paper_SC2-4.svg)

*Conceptual schematic based on the `[SC2-4]` official abstract (not an original short-course figure).*

---

## Summary — Breakdown & Factual Recap of 18 IEDM 2026 NAND Presentations

- **Category Distribution:** Out of 18 presentations across 11 categories, **Part 1 (Cell · Device · Channel)** accounts for 13 papers (72.2%: `Ferro` 8, plus 1 each in `CTF/Cell`, `F/G`, `Segmented CT`, `MILC`, `IGZO`), while **Part 2 (Bonding · Architecture · Operation)** accounts for 5 papers (27.8%: 1 each in `CBA`, `CSL`, `Reliability`, `HBF`, `Design/Arch`).
- **Part 1 (13 papers):** Samsung 9th-Gen 2Tb QLC (fluorine-free Mo gate, ONO redesign, HARC optimization), Solidigm · SK Hynix 240-layer FG PLC (30.9 Gb/mm², Timed SSPC), imec 30 nm Z-pitch ASD CTL confinement + airgap + high-k liner, SK Hynix multi-seed MILC (176-WL demo, >500-WL extendability, 3× cell current, 30% SS improvement), imec vertically stacked IGZO GAA HV device (`BV > 27 V (OFF-state)`, 35 nm channel hole radius scaling & first array operation), and 8 FeNAND studies (SK Hynix 176L Poly-Si 4D FeNAND chip demo, KAIST hidden domain-state pre-switching, POSTECH · Samsung FE-ionic hybrid FET, SAIT · Samsung / Yonsei Univ. oxide- and 2D monolayer $\text{MoS}_2$-channel FeNAND, NUS · Notre Dame OS dual-gate PB-CTF, and Peking Univ. · Beihang Univ. FeNAND MR-ΔISC).
- **Part 2 (5 papers):** SK Hynix CBA / memory-specific Peri FinFET keynote, Peking Univ. · YMTC 232-layer Xtacking 3-tier SSA Compute-in-3D NAND (47.9 TOPS@INT8), Notre Dame · Univ. of Seoul · Samsung · Penn State `-5.2 V MW` TLC placement (ISPP -97%, READ -96%, `V_PASS = 1 V PGM-inhibit`), Intel HBF tutorial, and Micron memory-storage convergence short course.

---

## References

- **Official Conference Program & Portal:**
  - [IEEE IEDM 2026 Official Technical Program PDF (v3)](https://ieee-iedm.org/wp-content/uploads/2026/11/2026_IEDM_Program_v3.pdf) (72nd IEEE IEDM, Dec 12–16, 2026, San Francisco; Papers `[1-2]`, `[2-1]`, `[2-2]`, `[2-3]`, `[11-5]`, `[11-6]`, `[11-7]`, `[11-8]`, `[24-4]`, `[24-6]`, `[32-4]`, `[32-5]`, `[35-2]`, `[35-3]`, `[38-2]`, `[40-4]`, `[T3]`, `[SC2-4]`)
  - [IEEE IEDM 2026 MapYourShow Official Session Portal](https://iedm26.mapyourshow.com/8_0/sessions/index.cfm) (including Session 11, Session 24, and Session 32 Co-Chair summaries)
- **Corresponding Public Patent Disclosures:**
  - [`US12581658B2`](https://patents.google.com/patent/US12581658B2/en) — SK Hynix (corresponding to `[2-1]`)
  - [`US20250118547A1`](https://patents.google.com/patent/US20250118547A1/en) — imec (corresponding to `[11-5]`)
  - [`US12740140B2`](https://patents.google.com/patent/US12740140B2/en) — SK Hynix (corresponding to `[1-2]`)
  - [`US20260122907A1`](https://patents.google.com/patent/US20260122907A1/en) — Samsung Electronics (corresponding to `[32-5]`)
  - [`US20260290452A1`](https://patents.google.com/patent/US20260290452A1/en) — Peking University (corresponding to `[24-4]`)
- **Public Technical Reviews:**
  - [PC Watch Semiconductor Column (2026-11-24)](https://pc.watch.impress.co.jp/docs/column/semicon/2158572.html) — IEDM 2026 Solidigm / SK Hynix PLC NAND coverage
  - [Micron Technical Blog (2026-09)](https://www.micron.com/about/blog/memory/dram/unlocking-the-token-economy-micron-powers-ais-kv-cache) — AI KV-cache & memory-storage convergence context
