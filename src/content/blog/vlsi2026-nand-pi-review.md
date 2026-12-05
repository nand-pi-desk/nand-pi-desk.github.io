---
title: "[VLSI 2026 Review] 13 Key NAND Flash Papers Across 6 Categories — Cell & Device, Wafer Bonding, and Architecture & Block"
description: "Factual technical review of 13 key NAND Flash presentations from the 2026 IEEE/JSAP Symposium on VLSI Technology & Circuits Official Program (Final v2), organized across Part 1 (Cell, Device & Channel — 7 papers, including 5 Ferroelectric studies), Part 2 (Bonding — 2 papers), and Part 3 (Architecture & Block — 4 papers)."
pubDate: 2026-12-05T20:35:00+09:00
category: "Conferences"
source: "IEEE/JSAP VLSI 2026 (Program Final v2)"
tags: ["VLSI2026", "3D-NAND", "Bonding", "MSA-CBA", "CMB", "FeFET", "MILC", "Segmented-CT", "Block"]
---

> **VLSI 2026 Review — Source & Schematic Notice**  
> This review summarizes strictly objective technical facts disclosed in the [2026 IEEE/JSAP Symposium on VLSI Technology & Circuits Official Technical Program PDF (Final v2)](https://archive.vlsisymposium.org/26web/wp-content/uploads/2026/05/VLSI26_Program_Finalv2.pdf) (June 14–18, 2026, Honolulu, HI).  
> All SVG diagrams in this article are **conceptual schematics** created to aid comprehension of the published abstract text and are **not** original figures from the papers.

---

## Intro — Overview of 13 Key NAND Presentations at IEEE VLSI 2026

Excluding `NOR` and `ETC` entries, **13 key NAND presentations** selected across 6 core technical categories from the 2026 IEEE/JSAP Symposium on VLSI Technology & Circuits official program are organized into **three parts**:

- **Part 1. Cell · Device · Channel (3 categories · 7 papers · 53.8%):** `Segmented CT` (1), `MILC` (1), and `Ferro` (5 — 38.5% of the total).
- **Part 2. Bonding (1 category · 2 papers · 15.4%):** `Bonding` (2) — multi-wafer cell array bonding (`MSA-CBA`, `CMB`).
- **Part 3. Architecture · Block (2 categories · 4 papers · 30.8%):** `Block` (1), `Design/Arch` (3).

![IEEE VLSI 2026 13 Key NAND Presentations — 3-Part and 6-Category Distribution](/images/vlsi2026-review/vlsi2026_taxonomy_overview.svg)

*Fig. 1 — Distribution of 13 key NAND presentations across 3 parts and 6 technical categories based on the IEEE VLSI 2026 Official Technical Program PDF (Final v2).*

### Summary Table of All 13 Presentations

| Part | Category | Count | Paper ID | Affiliation | Abstract-Disclosed Highlights |
| :--- | :--- | :---: | :--- | :--- | :--- |
| **Part 1** | `Segmented CT` | 1 | [`[T12.1]`](#1-1-segmented-ct-deposition-based-pseudo-segmented-ctl-t121-kioxia--sandisk) | Kioxia · SanDisk | Deposition-based pseudo-segmented CTL, C2C −29% · LCL −44%, WL pitch 8/10 nm estimated |
| **Part 1** | `MILC` | 1 | [`[T12.3]`](#1-2-milc-nisi2111-oriented-seed-layer-transfer-direction-controllable-milc-t123-postech--samsung-electronics) | POSTECH · Samsung | $\text{NiSi}_2(111)$-oriented seed-layer transfer direction-controllable MILC, 155-layer 3D NAND verified |
| **Part 1** | **`Ferro`** | **5** | [`[T9.2]`](#1-t92-kioxia--gate--channel-interfacial-layer-strain-and-trap-control-in-3d-fefets),[`[T11.1]`](#2-t111-peking-univ--ymtc--40-nm-vertical-pitch--1012-endurance-3d-vertical-fefet-array),[`[T11.3]`](#3-t113-sait-samsung--normally-off-igzo-fefet-with-thermally-stable-ru-sd),[`[T13.2]`](#4-t132-sait-samsung--si-vs-oxide-semiconductor-os-channel-fenand--high-k-chil),[`[T18.5]`](#5-t185-imec--ku-leuven--vertically-stacked-5-wl-3d-dual-gate-igzo-fefet-string) | Kioxia · Peking Univ./YMTC · SAIT · imec/KU Leuven | 3D-FeFET IL engineering (7.8 V MW), $>10^{12}$ array, Ru S/D, OS Ch.IL, 5-WL DG IGZO |
| **Part 2** | **`Bonding`** | **2** | [`[T1.4]`](#2-1-bonding-w2w-cu-direct-bonding-msa-cba-world-first-qlc-operation-t14-kioxia--sandisk) | Kioxia · SanDisk | W2W Cu direct-bonding MSA-CBA world-first QLC operation (>1,000 WL target) |
| **Part 2** | **`Bonding`** | — | [`[TFS1.3]`](#2-2-bonding-two-450-layer-cell-wafers-bonded-cmb-for-world-first-900-layer-class-vnand-tfs13-samsung-electronics) | Samsung Electronics | Two 450-layer cell wafers bonded (CMB) for world-first 900-layer-class VNAND |
| **Part 3** | `Block` | 1 | [`[TFS1.4]`](#3-1-block-lateral-sub-block-mode-overcoming-1000-layer-block-size-constraint-tfs14-sandisk) | SanDisk | Lateral Sub-Block mode overcoming >1,000-layer block size constraint (80%–90% density loss recovery) |
| **Part 3** | `Design/Arch` | 3 | [`[TFS1.5]`](#3-2-designarch-msa--up-down-crossed-bit-line-ud-cbl-architecture-tfs15-kioxia),[`[TFS1.1]`](#3-3-designarch-3d-flash-memory-technology-for-the-ai-era-tfs11-kioxia),[`[P2.1]`](#3-4-designarch-memory-innovations-to-power-the-ai-era-plenary-p21-micron-technology) | Kioxia · Micron | MSA + Ud-CBL (400L $t_R$ +11% · power efficiency +7%), AI-era 3D Flash, AI memory plenary |

---

## Part 1. Cell · Device · Channel (3 Categories · 7 Papers · 53.8%)

### 1-1. [Segmented CT] Deposition-Based Pseudo-Segmented CTL (`[T12.1]` Kioxia · SanDisk)

- **Paper:** *Deposition Process-Based Charge Trap Layer Segmentation for 3D Flash Memory Achieving Improved Cell Reliability While Maintaining Program/Erase Characteristics* ([Program PDF p.71](https://archive.vlsisymposium.org/26web/wp-content/uploads/2026/05/VLSI26_Program_Finalv2.pdf#page=71))
- **Key Technical Summary:**
  - Proposes a pseudo-segmented charge-trap layer (CTL) 3D Flash memory structure formed by a deposition-based CTL segmentation process that keeps a portion of the CTL continuous.
  - Maintaining partial CTL continuity suppresses program slope degradation, and simulations show a wider CTL thickness margin than fully segmented CTL cells for simultaneously preserving program slope and reducing cell-to-cell interference (C2C).
  - The demonstrated pseudo-segmented CTL cell achieves a 29% reduction in C2C and a 44% reduction in lateral charge loss (LCL), with unstressed-cell WL pitch scalability estimated at 8 nm for TLC and 10 nm for QLC.

![T12.1 Kioxia SanDisk Continuous vs Fully Segmented vs Pseudo-Segmented CTL Cross-Section](/images/vlsi2026-review/vlsi2026_paper_T12_1.svg)

*Conceptual schematic based on the `[T12.1]` official abstract (PDF p.71; not an original paper figure).*

### 1-2. [MILC] $\text{NiSi}_2(111)$-Oriented Seed-Layer Transfer Direction-Controllable MILC (`[T12.3]` POSTECH · Samsung Electronics)

- **Paper:** *Uniform and Direction-Controllable Metal-Induced Lateral Crystallization for 3D NAND Flash Memory via NiSi2(111)-Oriented Seed Layer Transfer* ([Program PDF p.72](https://archive.vlsisymposium.org/26web/wp-content/uploads/2026/05/VLSI26_Program_Finalv2.pdf#page=72))
- **Key Technical Summary:**
  - Reports a direction-controllable metal-induced lateral crystallization (MILC) method to overcome self-blocking caused by stochastic collisions of randomly oriented whiskers inside high-aspect-ratio (HAR) channels.
  - Applies a $\text{NiSi}_2(111)$-oriented seed-layer transfer process to suppress random nucleation and guide MILC whiskers along a predefined direction, minimizing whisker collisions for stable, continuous crystallization.
  - Verifies the technique in a 155-layer 3D NAND structure, confirming significant improvement in crystallinity.

![T12.3 POSTECH Samsung Random MILC vs NiSi2(111) Seed Transfer Direction-Controllable MILC](/images/vlsi2026-review/vlsi2026_paper_T12_3.svg)

*Conceptual schematic based on the `[T12.3]` official abstract (PDF p.72; not an original paper figure).*

### 1-3. [Ferro — Deep-Dive] Detailed Summaries & Benchmark Comparison of 5 Ferroelectric Memory Papers

Five of the 13 selected papers (38.5%) focus on ferroelectric memory (`Ferro`), covering interfacial layer (IL) strain and trap control, ultra-high-endurance 3D arrays, Ru S/D oxide-channel stabilization, Si vs. OS channel comparisons, and 5-WL vertically stacked Dual-Gate IGZO FeFET strings.

#### (1) `[T9.2]` Kioxia — Gate & Channel Interfacial Layer Strain and Trap Control in 3D-FeFETs
- **Paper:** *Improved disturb-free memory window, retention and endurance in low-voltage 3D-FeFETs by controlling strain and trap properties in interfacial layers* ([Program PDF p.57](https://archive.vlsisymposium.org/26web/wp-content/uploads/2026/05/VLSI26_Program_Finalv2.pdf#page=57))
- **Key Technical Summary:** Charge analysis reveals that read disturbance—a major bottleneck for QLC and low-latency operation—occurs when depolarization follows discharging. Controlling charge detrapping rates in the gate-side and channel-side interfacial layers (ILs) substantially suppresses depolarization, while controlling gate-IL thickness induces strain in the ferroelectric layer to enhance remnant polarization. This achieves a 7.8 V memory window (MW) after $10^5$ P/E cycles and a disturb-free MW exceeding 6 V without retention loss after $10^7$ disturb cycles.

![T9.2 Kioxia 3D-FeFET Gate IL Strain and Dual-Side Trap Control Cross-Section](/images/vlsi2026-review/vlsi2026_paper_T9_2.svg)

*Conceptual schematic based on the `[T9.2]` official abstract (PDF p.57; not an original paper figure).*

#### (2) `[T11.1]` Peking Univ. · YMTC — 40 nm Vertical Pitch & $>10^{12}$ Endurance 3D Vertical FeFET Array
- **Paper:** *3D Vertical FeFET Array with Record Endurance (>1012), Fast Writing (±2V, 20 ns), Disturb Immunity, and Kb-scale Verification for High Density 1T RAM* ([Program PDF p.66](https://archive.vlsisymposium.org/26web/wp-content/uploads/2026/05/VLSI26_Program_Finalv2.pdf#page=66))
- **Key Technical Summary:** Reports a 3D vertical FeFET array utilizing systematic process optimization of ferroelectric grain engineering and channel oxygen engineering. Demonstrates $>10^{12}$ cycling endurance in 3D cells, fast ±2 V / 20 ns writing, <100 ns read-after-write latency, disturb immunity at 40 nm vertical pitch, and the first error-free Kb-scale readout verification.

![T11.1 Peking Univ YMTC 40 nm Vertical Pitch 3D Vertical FeFET Array Cross-Section](/images/vlsi2026-review/vlsi2026_paper_T11_1.svg)

*Conceptual schematic based on the `[T11.1]` official abstract (PDF p.66; not an original paper figure).*

#### (3) `[T11.3]` SAIT (Samsung) — Normally-off IGZO FeFET with Thermally Stable Ru S/D
- **Paper:** *High-Performance Normally-off IGZO FeFETs with Thermally Stable Ru S/D for Power-Efficient Memory Arrays* ([Program PDF p.66](https://archive.vlsisymposium.org/26web/wp-content/uploads/2026/05/VLSI26_Program_Finalv2.pdf#page=66))
- **Key Technical Summary:** Proposes ruthenium (Ru) source/drain (S/D) engineering to realize normally-off IGZO FeFETs with positive threshold voltage ($V_{\text{th}}$). The high oxide-formation energy of Ru suppresses oxygen scavenging from the IGZO channel, ensuring stable $V_{\text{th}}$ control under high-temperature annealing. The device maintains positive $V_{\text{th}}$ up to $10^9$ P/E cycles and achieves a 60% reduction in 3D array read energy compared to conventional S/D devices.

![T11.3 SAIT Ru S/D IGZO FeFET Cross-Section and Oxygen Scavenging Suppression](/images/vlsi2026-review/vlsi2026_paper_T11_3.svg)

*Conceptual schematic based on the `[T11.3]` official abstract (PDF p.66; not an original paper figure).*

#### (4) `[T13.2]` SAIT (Samsung) — Si vs. Oxide-Semiconductor (OS) Channel FeNAND & High-k Ch.IL
- **Paper:** *Elucidating the Role of Channel Materials and Interlayers in Ferroelectric NAND* ([Program PDF p.73](https://archive.vlsisymposium.org/26web/wp-content/uploads/2026/05/VLSI26_Program_Finalv2.pdf#page=73))
- **Key Technical Summary:** Systematically compares Si-channel and oxide-semiconductor (OS) channel FeNAND under identical top-gate structures and fabrication processes to isolate channel-originated effects. Demonstrates that the OS channel exhibits strong asymmetric switching—reducing the memory window by more than half and confining it entirely to the negative-$V_{\text{th}}$ region—and shows that introducing a high-k channel interfacial layer (Ch.IL) recovers the degraded MW and restores stable OS-FeNAND operation.

![T13.2 SAIT Identical Top-Gate Si vs OS Channel FeNAND and High-k Ch.IL Comparison](/images/vlsi2026-review/vlsi2026_paper_T13_2.svg)

*Conceptual schematic based on the `[T13.2]` official abstract (PDF p.73; not an original paper figure).*

#### (5) `[T18.5]` imec · KU Leuven — Vertically Stacked 5-WL 3D Dual-Gate IGZO FeFET String
- **Paper:** *Vertically stacked Five-Word-Line IGZO FeFETs with Dual-Gate-Enabled Stable Erase Toward High-Bandwidth Storage* ([Program PDF p.91](https://archive.vlsisymposium.org/26web/wp-content/uploads/2026/05/VLSI26_Program_Finalv2.pdf#page=91))
- **Key Technical Summary:** Proposes a Dual-Gate (DG) architecture to overcome the incompatibility of conventional fringing-field erase with $\mu\text{m}$-scale long channels in hole-deficient 3D vertical IGZO FeFET cells. DG IGZO FeFETs exhibit stable erase across channel lengths from $0.1\ \mu\text{m}$ to $10\ \mu\text{m}$ with $10^8$ cycle endurance, and the first vertically stacked 5-word-line (5-WL) 3D DG IGZO FeFET string is demonstrated with 100 ns program and $10\ \mu\text{s}$ erase operation.

![T18.5 imec KU Leuven 5-WL Vertically Stacked 3D Dual-Gate IGZO FeFET String Cross-Section](/images/vlsi2026-review/vlsi2026_paper_T18_5.svg)

*Conceptual schematic based on the `[T18.5]` official abstract (PDF p.91; not an original paper figure).*

#### Quantitative Benchmark Comparison of the 5 Ferroelectric Papers

| Paper ID | Affiliation | Channel / Device Structure | Target Bottleneck | Abstract-Disclosed Metrics |
| :--- | :--- | :--- | :--- | :--- |
| `[T9.2]` | Kioxia | Low-voltage 3D-FeFET (IL engineering) | Depolarization-induced read disturb after discharging | 7.8 V MW after $10^5$ P/E, >6 V disturb-free MW after $10^7$ disturbs (no retention loss) |
| `[T11.1]` | Peking Univ. · YMTC | 3D Vertical FeFET Array | High-density 1T RAM endurance & vertical pitch | $>10^{12}$ endurance, ±2 V / 20 ns write, <100 ns latency, 40 nm pitch, error-free Kb-scale |
| `[T11.3]` | SAIT (Samsung) | Ru S/D IGZO FeFET | High-temp oxygen scavenging & negative $V_{\text{th}}$ | Positive $V_{\text{th}}$ maintained up to $10^9$ P/E cycles, 3D array read energy −60% |
| `[T13.2]` | SAIT (Samsung) | Si vs. OS Channel FeNAND | OS asymmetric switching & MW shrinkage | OS MW reduced >50% & confined to negative $V_{\text{th}}$ → recovered via high-k Ch.IL |
| `[T18.5]` | imec · KU Leuven | 5-WL Vertically Stacked DG IGZO FeFET | Long-channel ($\mu\text{m}$-scale) IGZO erase limit | Stable erase ($0.1$–$10\ \mu\text{m}$), $10^8$ cyc, 5-WL string, 100 ns PGM / $10\ \mu\text{s}$ ERS |

---

## Part 2. Bonding (1 Category · 2 Papers · 15.4%)

Targeting ultra-high-stack 3D NAND beyond 1,000 layers, two `Bonding` papers at VLSI 2026—from Kioxia · SanDisk and Samsung Electronics—demonstrate vertical direct bonding of multiple 3D NAND cell array wafers.

### 2-1. [Bonding] W2W Cu Direct-Bonding MSA-CBA World-First QLC Operation (`[T1.4]` Kioxia · SanDisk)

- **Paper:** *A Multi-Stacked Cell Array Architecture with Wafer-to-Wafer Cu Direct Bonding for Ultra-High-Density 3D Flash Memory beyond 1,000 Word Lines* ([Program PDF p.20](https://archive.vlsisymposium.org/26web/wp-content/uploads/2026/05/VLSI26_Program_Finalv2.pdf#page=20))
- **Key Technical Summary:**
  - Demonstrates the world's first Quad-Level Cell (QLC) operation in a Multi-Stacked Cell Array CMOS Directly Bonded to Array (MSA-CBA) architecture using wafer-to-wafer (W2W) Cu direct bonding.
  - Presents an architecture overcoming key bottlenecks in ultra-high-stack 3D Flash memory targeting >1,000 word lines: cell current degradation, wafer warpage, and large block size.

![T1.4 Kioxia SanDisk MSA-CBA W2W Cu Direct Bonding Multi-Stacked Architecture](/images/vlsi2026-review/vlsi2026_paper_T1_4.svg)

*Conceptual schematic based on the `[T1.4]` official abstract (PDF p.20; not an original paper figure).*

### 2-2. [Bonding] Two 450-Layer Cell Wafers Bonded (CMB) for World-First 900-Layer-Class VNAND (`[TFS1.3]` Samsung Electronics)

- **Paper:** *Demonstration of Cell Multi-Bonding (CMB) Technology for Future Vertical NAND over 1k-Layer* ([Program PDF p.36](https://archive.vlsisymposium.org/26web/wp-content/uploads/2026/05/VLSI26_Program_Finalv2.pdf#page=36))
- **Key Technical Summary:**
  - Achieves the world's first 900-layer-class Vertical NAND (VNAND) integration by bonding two 450-layer cell wafers via Cell Multi-Bonding (CMB) technology toward >1k-layer scaling.
  - Applies warpage design to stably support high-warpage cell wafers on the upper chuck during bonding, and resolves alignment deterioration between high-warpage cell wafers using a new overlay correction technology.
  - Introduces new bitline (BL) and wordline (WL) structures that substantially improve power consumption and chip size, verifying normal cell operation characteristics on the bonded stack.

![TFS1.3 Samsung 900-Layer-Class CMB V-NAND Cross-Section and New BL WL Structure](/images/vlsi2026-review/vlsi2026_paper_TFS1_3.svg)

*Conceptual schematic based on the `[TFS1.3]` official abstract (PDF p.36; not an original paper figure).*

#### Side-by-Side Comparison of the 2 Bonding Papers

| Attribute | `[T1.4]` Kioxia · SanDisk | `[TFS1.3]` Samsung Electronics |
| :--- | :--- | :--- |
| **Proposed Bonding Architecture** | MSA-CBA (W2W Cu Direct Bonding) | Cell Multi-Bonding (CMB) |
| **Abstract-Disclosed Stack / Demo Scale** | Targeting >1,000 WL · World-first QLC operation on MSA-CBA | Two 450-layer cell wafers → World-first 900-layer-class VNAND |
| **Key Physical / Process Challenges Addressed** | Cell current degradation, wafer warpage, large BLK size | Upper-chuck support of high-warpage wafers, alignment deterioration (new overlay correction) |
| **Interconnect / Cell Verification** | QLC cell operation demonstrated | Normal cell operation verified with new BL/WL structures (power & chip-size improvements) |

---

## Part 3. Architecture · Block (2 Categories · 4 Papers · 30.8%)

### 3-1. [Block] Lateral Sub-Block Mode Overcoming >1,000-Layer Block Size Constraint (`[TFS1.4]` SanDisk)

- **Paper:** *Toward Thousands-Layer 3D NAND: Unleashing the Block Size Constraint by Enabling Lateral Sub-Block Mode* ([Program PDF p.36](https://archive.vlsisymposium.org/26web/wp-content/uploads/2026/05/VLSI26_Program_Finalv2.pdf#page=36))
- **Key Technical Summary:**
  - Identifies growing block size as a primary obstacle to sustaining bit-density growth as 3D NAND stacking scales beyond 1,000 layers.
  - Demonstrates a new lateral sub-block mode on an advanced 3D NAND platform, recovering 80%–90% of the bit-density loss caused by large block sizes.

![TFS1.4 SanDisk Conventional Large Block vs Lateral Sub-Block Mode Comparison](/images/vlsi2026-review/vlsi2026_paper_TFS1_4.svg)

*Conceptual schematic based on the `[TFS1.4]` official abstract (PDF p.36; not an original paper figure).*

### 3-2. [Design/Arch] MSA + Up-Down Crossed Bit Line (Ud-CBL) Architecture (`[TFS1.5]` Kioxia)

- **Paper:** *A Multi Stacked Cell Array (MSA) Structure with an Up-down Crossed Bit Line Architecture (Ud-CBL) in 3D Flash Memory* ([Program PDF p.36](https://archive.vlsisymposium.org/26web/wp-content/uploads/2026/05/VLSI26_Program_Finalv2.pdf#page=36))
- **Key Technical Summary:**
  - Proposes a Multi-Stacked Cell Array (MSA) structure combined with an Up-down Crossed Bit Line (Ud-CBL) architecture to mitigate cell current degradation and block (BLK) size growth under increasing WL stacking.
  - Reduces both WL length and BLK size by half with minimal area overhead via the Ud-CBL layout.
  - Estimates an 11% improvement in read time ($t_R$) over conventional structures for a 1Tb TLC 4-plane design assuming 400 WLs, and achieves a 7% improvement in power efficiency for 4KB read operations using Ud-CBL.

![TFS1.5 Kioxia Conventional 400L 3D NAND vs MSA and Ud-CBL Architecture Comparison](/images/vlsi2026-review/vlsi2026_paper_TFS1_5.svg)

*Conceptual schematic based on the `[TFS1.5]` official abstract (PDF p.36; not an original paper figure).*

### 3-3. [Design/Arch] 3D Flash Memory Technology for the AI Era (`[TFS1.1]` Kioxia)

- **Paper:** *3D Flash Memory Technology for the AI Era* ([Program PDF p.35](https://archive.vlsisymposium.org/26web/wp-content/uploads/2026/05/VLSI26_Program_Finalv2.pdf#page=35))
- **Key Technical Summary:**
  - Reviews technologies balancing latency, parallelism, and bandwidth to address generative AI LLM and high-capacity SSD storage demands.
  - Presents molybdenum (Mo) wordlines and airgap tungsten (W) bitlines for latency reduction, alongside vertical wire bonding, redistribution layers (RDL), and through-silicon via (TSV) packaging technologies for higher interface speed and power delivery.

![TFS1.1 Kioxia Mo Wordline and Air-Gap W Bitline Low-Latency 3D Flash Cross-Section](/images/vlsi2026-review/vlsi2026_paper_TFS1_1.svg)

*Conceptual schematic based on the `[TFS1.1]` official abstract (PDF p.35; not an original paper figure).*

### 3-4. [Design/Arch] Memory Innovations to Power the AI Era Plenary (`[P2.1]` Micron Technology)

- **Plenary:** *Intelligence Accelerated: Memory Innovations to Power the AI Era (Plenary)* ([Program PDF p.37](https://archive.vlsisymposium.org/26web/wp-content/uploads/2026/05/VLSI26_Program_Finalv2.pdf#page=37))
- **Key Technical Summary:**
  - Highlights that with AI models exceeding one trillion parameters and growing inference workloads, memory rather than compute is becoming the primary bottleneck in AI systems.
  - Covers innovations across DRAM, NAND, HBM, hybrid bonding, fine-pitch die-to-die (D2D) interconnects, vertically stacked memory, materials, physical modeling, wafer bonding, metrology, emerging non-volatile memories, and CXL-enabled heterogeneous composable memory systems.

![P2.1 Micron Heterogeneous Composable CXL Memory Architecture for AI Inference](/images/vlsi2026-review/vlsi2026_paper_P2_1.svg)

*Conceptual schematic based on the `[P2.1]` official abstract (PDF p.37; not an original plenary figure).*

---

## Summary — Breakdown & Factual Recap of 13 VLSI 2026 NAND Presentations

- **Category Distribution:** Out of 13 presentations across 6 categories, **Part 1 (Cell · Device · Channel)** accounts for 7 papers (53.8%: `Ferro` 5, `Segmented CT` 1, `MILC` 1), **Part 2 (`Bonding`)** accounts for 2 papers (15.4%), and **Part 3 (Architecture · Block)** accounts for 4 papers (30.8%: `Block` 1, `Design/Arch` 3).
- **Part 1 (7 papers):** Kioxia · SanDisk deposition-based pseudo-segmented CTL (C2C −29%, LCL −44%, WL pitch 8/10 nm estimated), POSTECH · Samsung $\text{NiSi}_2(111)$ direction-controllable MILC (155-layer verified), and 5 Ferroelectric papers (Kioxia 3D-FeFET 7.8 V MW, Peking Univ. · YMTC $>10^{12}$ endurance / 40 nm pitch 3D array, SAIT Ru S/D IGZO FeFET $10^9$ cycles / −60% read energy, SAIT Si vs. OS channel & high-k Ch.IL study, and imec · KU Leuven 5-WL DG IGZO FeFET string).
- **Part 2 (2 papers):** Kioxia · SanDisk W2W Cu direct-bonding MSA-CBA world-first QLC demonstration (targeting >1,000 WL) and Samsung Electronics Cell Multi-Bonding (CMB) bonding two 450-layer cell wafers for the world's first 900-layer-class VNAND.
- **Part 3 (4 papers):** SanDisk Lateral Sub-Block mode (80%–90% density loss recovery), Kioxia MSA + Ud-CBL (400-WL estimated $t_R$ +11% & 4KB read power efficiency +7%), Kioxia AI-era 3D Flash (Mo WL, airgap W BL, TSV/RDL), and Micron's AI memory plenary.

---

## References

- **Official Conference Program:**
  - [2026 IEEE/JSAP Symposium on VLSI Technology & Circuits — Official Technical Program PDF (Final v2)](https://archive.vlsisymposium.org/26web/wp-content/uploads/2026/05/VLSI26_Program_Finalv2.pdf) (June 14–18, 2026, Honolulu, HI; Papers `[T1.4]` p.20, `[TFS1.1]` p.35, `[TFS1.3]` p.36, `[TFS1.4]` p.36, `[TFS1.5]` p.36, `[P2.1]` p.37, `[T9.2]` p.57, `[T11.1]` p.66, `[T11.3]` p.66, `[T12.1]` p.71, `[T12.3]` p.72, `[T13.2]` p.73, `[T18.5]` p.91)
