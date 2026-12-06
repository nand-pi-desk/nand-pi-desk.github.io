---
title: "[2026 Multi-Conf Review] 15 Key NAND & Emerging Memory Papers Across ISSCC, IRPS, ESSERC & SISC 2026"
description: "Factual technical review of 15 key NAND Flash, high-voltage periphery, ferroelectric (FeNAND/FeFET), and oxide-semiconductor channel presentations across IEEE ISSCC (3), IRPS (7), ESSERC (4), and SISC (1, Preview) 2026."
pubDate: 2026-12-06T11:20:00+09:00
category: "Conferences"
source: "IEEE ISSCC · IRPS · ESSERC · SISC 2026"
tags: ["ISSCC2026", "IRPS2026", "ESSERC2026", "SISC2026", "3D-NAND", "CBA", "FeNAND", "FeFET", "IGZO", "Reliability"]
---

> **2026 Multi-Conference Review / Preview — Source & Schematic Notice**  
> This review summarizes strictly objective technical facts disclosed in official programs, public abstracts, DOI indices, and official institutional announcements from four 2026 IEEE conferences: **ISSCC 2026** (February), **IRPS 2026** (March), **ESSERC 2026** (September), and **SISC 2026** (December 9–12, Preview).  
> All SVG diagrams in this article are **conceptual schematics** created to aid comprehension of the published source text and are **not** original figures from the papers.

---

## Intro — Overview of 15 Key NAND Presentations Across ISSCC, IRPS, ESSERC & SISC 2026

Across four specialized 2026 IEEE conferences spanning circuits, reliability, devices, and interfaces, **15 key presentations (8 technical categories)** covering 3D NAND Flash arrays, high-voltage periphery, ferroelectric memories (FeNAND/FeFET), oxide-semiconductor (IGZO / $\text{In}_2\text{O}_3$) channels, and AI systems are organized into four conference-based parts:

- **Part 1. IEEE ISSCC 2026 — Circuits · Chips · Interfaces (3 papers · 20.0%):** `CBA` (1), `Ferro` (1), `Design/Arch` (1).
- **Part 2. IEEE IRPS 2026 — Reliability · High-Voltage Periphery · FeNAND Physics (7 papers · 46.7%):** `Periphery` (1), `CTF/Cell` (1), `Ferro` (3), `Reliability` (1), `AI System` (1).
- **Part 3. IEEE ESSERC 2026 — Vertical Single-Crystal FeFET & Oxide-Channel Devices (4 papers · 26.7%):** `Ferro` (2), `IGZO` (2).
- **Part 4. IEEE SISC 2026 — Interface Charge-Trapping Invited Talk Preview (1 talk · 6.7%):** `Ferro` (1).

![2026 ISSCC IRPS ESSERC SISC 15 Key NAND Presentations by Conference and Category](/images/2026-multi-conf/conf2026_4confs_overview.svg)

*Fig. 1 — Distribution of 15 key NAND presentations across 4 conferences (Parts 1–4) and 8 technical categories from IEEE ISSCC, IRPS, ESSERC, and SISC 2026.*

### Summary Table of All 15 Presentations

| Part (Conference) | Category | Paper ID | Affiliation | Source-Disclosed Highlights |
| :--- | :--- | :--- | :--- | :--- |
| **Part 1 (ISSCC)** | `CBA` | [`[15.1]`](#1-1-cba-332-layer-3-deck-cba-2tb-qlc-3d-flash-151-kioxia--sandisk) | Kioxia · SanDisk | 332-layer (3-Deck) CBA 2Tb QLC, 37.6 Gb/mm², >85 MB/s, 4.8 Gb/s |
| **Part 1 (ISSCC)** | `Ferro` | [`[30.6]`](#1-2-ferro-16mb-phase-domain-fenand-near-memory-ann-search-306-imecas--ucas--columbia-univ) | IMECAS · UCAS · Columbia | 16Mb Phase-Domain FeNAND ANN search, 166.8 TOPS/W, >12.8× latency reduction |
| **Part 1 (ISSCC)** | `Design/Arch` | [`[37.8]`](#1-3-designarch-17-gbspin-local-dqs-recovery-nand-parallel-receiver-378-postech--samsung-electronics) | POSTECH · Samsung | 17 Gb/s/pin, 0.87 pJ/b Local DQS Recovery NAND parallel receiver |
| **Part 2 (IRPS)** | `Periphery` | [`[N1]`](#2-1-periphery-evaluation-of-20-v-high-voltage-pass-transistor-alternatives-for-1000-layer-3d-nand-n1-knu--samsung--applied-materials) | KNU · Samsung · AMAT | 20 V+ HV pass-transistor alternatives (FinFET · Rec. S/D · BCAT) TCAD for 1,000-layer 3D NAND |
| **Part 2 (IRPS)** | `CTF/Cell` | [`[N2]`](#2-2-ctfcell-poly-si-channel-induced-3d-nand-vt-time-instability-from-rt-to-42-k-n2-d-g-refaldi-et-al) | D. G. Refaldi et al. | Poly-Si channel $V_T$ time instability RT → 4.2 K analysis, ~150 K turnaround peak |
| **Part 2 (IRPS)** | `Ferro` | [`[F1]`](#2-3-ferro-high-field-ahi-breakdown-mechanism-limiting-3d-fenand-write-endurance-f1-kaist--highlighted) | KAIST *(Highlighted)* | AHI-induced gate-stack BD during PRG limiting 3D FeNAND write endurance |
| **Part 2 (IRPS)** | `Ferro` | [`[F2]`](#2-4-ferro-gate-metal-workfunction-engineered-switching-dynamics-in-gsi-fefets-f2-penn-state--notre-dame--samsung--globalfoundries) | Penn State · ND · Samsung · GF | HZO GSI FeFET $\Phi_M$ engineering, −9 V/+10 V, BD −11.5 V, $V_{\text{PASS}}=7\text{ V}$ $\Delta V_{\text{TH}}\approx 0$ |
| **Part 2 (IRPS)** | `Ferro` | [`[F3]`](#2-5-ferro--reliability--ai-system-additional-key-irps-2026-papers--workshops-3-entries) | KU Leuven · imec · Hiroshima | Unified domain pinning physical model for wake-up and fatigue in $\text{HfO}_2$ ferroelectrics |
| **Part 2 (IRPS)** | `Reliability` | [`[WS1]`](#2-5-ferro--reliability--ai-system-additional-key-irps-2026-papers--workshops-3-entries) | IRPS Workshop (Samsung Chair) | Workshop on reliability challenges of vertical-channel, CFET, 2D materials & HZO ferroelectrics |
| **Part 2 (IRPS)** | `AI System` | [`[WS4]`](#2-5-ferro--reliability--ai-system-additional-key-irps-2026-papers--workshops-3-entries) | IRPS Workshop | Workshop on resilient edge AI computing with emerging memory, logic & interconnects |
| **Part 3 (ESSERC)** | `Ferro` | [`[8102]`](#3-1-ferro-dual-layer-stacked-vertical-single-crystal-si-channel-3d-fefet-with-10-ns-immediate-read-8102-imecas) | IMECAS | Dual-layer stacked vertical single-crystal Si-channel FeFET ($L_g$=40 nm), 10 ns immediate read |
| **Part 3 (ESSERC)** | `Ferro` | [`[8383]`](#3-2-ferro-revealing-thermal-budget-limits-in-oxide-channel-fefets-igo-vs-iwo-8383-l-fernandes-et-al) | L. Fernandes et al. | Thermal budget limits on 8nm HZO/3nm $\text{Al}_2\text{O}_3$/8nm HZO: IGO (650 °C 30 min) vs. IWO (10 min) |
| **Part 3 (ESSERC)** | `IGZO` | [`[8531]`](#3-3-igzo-20-nm-contact-length-vertical-caa-igzo-fet-with-ru-sd-8531-q-tong-et-al) | Q. Tong et al. | Ru S/D 20 nm contact-length vertical CAA IGZO FET with 450 °C thermal stability |
| **Part 3 (ESSERC)** | `IGZO` | [`[8375]`](#3-4-igzo-channel-capped-igzo--in2o3-transistors-8375-ibm-research-et-al) | IBM Research et al. | Reliability and performance improvement of IGZO & $\text{In}_2\text{O}_3$ transistors via channel capping |
| **Part 4 (SISC)** | `Ferro` | [`[INV1]`](#4-1-ferro-role-of-charge-trapping-in-hzo-fecap--fefet-reliability-inv1-university-of-tokyo) | Univ. of Tokyo *(Preview)* | Role of charge trapping in endurance, TDDB & retention of HZO FeCAPs and FeFETs (Invited) |

---

## Part 1. IEEE ISSCC 2026 — Circuits · Chips · Interfaces (3 Papers · 20.0%)

Held in San Francisco in February 2026, ISSCC 2026 featured one pure 3D NAND Flash memory die (`15.1`), one near-memory computing FeNAND macro (`30.6`), and one high-speed NAND interface receiver (`37.8`).

### 1-1. [CBA] 332-Layer 3-Deck CBA 2Tb QLC 3D Flash (`[15.1]` Kioxia · SanDisk)

- **Paper:** *A 2Tb 4b/Cell 6-Plane 3D-Flash Memory with 37.6Gb/mm² Bit Density and >85MB/s Write Throughput* ([Kioxia Technology Release](https://www.kioxia.com/en-jp/rd/technology.html))
- **Key Technical Summary:**
  - Presents a 10th-generation BiCS FLASH 2Tb QLC (4b/cell) 3D Flash memory built on a 332-layer (3-Deck) CMOS directly Bonded to Array (CBA) architecture.
  - Adopts a 1×6 plane layout instead of a conventional 2×3 arrangement to reduce bonding-pad overhead, achieving an areal QLC bit density of **37.6 Gb/mm²**.
  - Demonstrates **>85 MB/s** write throughput using LBUS Coupling Sense, **4.8 Gb/s** I/O speed via Toggle DDR6.0 / PI-LTT, a top-metal CBA power distribution grid, and a Bus Idle Sleep feature reducing unselected-chip standby current to the $\mu\text{A}$ range.

![ISSCC 15.1 Kioxia SanDisk 332-Layer CBA 2Tb QLC 1x6 Plane Architecture](/images/2026-multi-conf/conf2026_isscc_15_1.svg)

*Conceptual schematic based on Kioxia · SanDisk public disclosures and ISSCC 2026 presentation `[15.1]` (not an original paper figure).*

### 1-2. [Ferro] 16Mb Phase-Domain FeNAND Near-Memory ANN Search (`[30.6]` IMECAS · UCAS · Columbia Univ.)

- **Paper:** *A 16Mb 166.8TOPS/W Near-Memory Phase-Domain-Computing Ferroelectric NAND Flash for Approximate Nearest Neighbor Search on Edge Devices* ([ISSCC 2026 Portal](https://www.isscc.org/))
- **Key Technical Summary:**
  - Demonstrates a 16Mb near-memory Phase-Domain-Computing ferroelectric NAND (FeNAND) macro targeting approximate nearest neighbor (ANN) vector search for edge AI.
  - Executes 512 256-dimensional cosine similarity searches in a single operation, achieving **166.8 TOPS/W** energy efficiency and **>12.8×** latency reduction over the baseline.

### 1-3. [Design/Arch] 17 Gb/s/pin Local DQS Recovery NAND Parallel Receiver (`[37.8]` POSTECH · Samsung Electronics)

- **Paper:** *A 0.87pJ/b 17Gb/s/pin Parallel Receiver with a Local DQS Recovery for Supply-Noise-Tolerant DQS Distribution in High-Performance NAND Flash Interfaces* ([ISSCC 2026 Portal](https://www.isscc.org/))
- **Key Technical Summary:**
  - Reports a **17 Gb/s/pin**, **0.87 pJ/b** parallel receiver combining dual DQS trees with Local DQS Recovery for high-speed NAND Flash interfaces.
  - Implements a supply-noise-induced jitter (PSIJ)-tolerant DQS distribution scheme, improving power efficiency and signal integrity for high-bandwidth NAND interfaces.

---

## Part 2. IEEE IRPS 2026 — Reliability · High-Voltage Periphery · FeNAND Physics (7 Papers · 46.7%)

At IRPS 2026 (March 2026), key papers and workshops examined high-voltage pass-transistor alternatives for 1,000-layer 3D NAND, cryogenic (4.2 K) reliability of Poly-Si channels, and high-field breakdown and gate-side-injection switching dynamics in 3D FeNAND.

### 2-1. [Periphery] Evaluation of 20 V+ High-Voltage Pass-Transistor Alternatives for 1,000-Layer 3D NAND (`[N1]` KNU · Samsung · Applied Materials)

- **Paper:** *Scalable High-Voltage Pass Transistor Structures: Physics-based and Variation-Aware Evaluation Toward 1000 Layer 3D NAND Flash* ([IRPS 2026 Portal](https://irps.org/))
- **Key Technical Summary:**
  - Evaluates scalable pass-transistor alternatives—**FinFET**, **Recessed S/D**, and **Buried Gate (BCAT-class)**—against conventional planar high-voltage (HV) pass transistors using physics-based, variation-aware TCAD to address area bottlenecks when delivering 20 V+ program/erase biases in 1,000-layer-class 3D NAND.

![IRPS N1 KNU Samsung AMAT 3 High-Voltage Pass-Transistor Alternatives for 1000-Layer 3D NAND](/images/2026-multi-conf/conf2026_irps_N1.svg)

*Conceptual schematic based on KNU · Samsung · Applied Materials public summary `[IRPS N1]` (not an original paper figure).*

### 2-2. [CTF/Cell] Poly-Si Channel-Induced 3D NAND $V_T$ Time Instability from RT to 4.2 K (`[N2]` D. G. Refaldi et al.)

- **Paper:** *Poly-Si Channel-Induced Time Instability of 3D NAND Flash Cell Threshold-Voltage: A Comprehensive Temperature Analysis* ([IRPS 2026 Portal](https://irps.org/))
- **Key Technical Summary:**
  - Investigates threshold-voltage ($V_T$) time instability induced by grain-boundary (GB) traps in vertical Poly-Si 3D NAND channels from room temperature (RT, ~300 K) down to cryogenic temperatures (**4.2 K**) via experiments and TCAD simulations.
  - Identifies a non-monotonic turnaround behavior in which $V_T$ time instability increases from RT up to **~150 K** and decreases below 150 K down to 4.2 K, demonstrating that channel-induced $V_T$ instability at 4.2 K does not worsen relative to RT.

![IRPS N2 Poly-Si Channel 3D NAND Temperature-Dependent VT Time Instability Turnaround Curve](/images/2026-multi-conf/conf2026_irps_N2.svg)

*Conceptual curve based on D. G. Refaldi et al. public abstract `[IRPS N2]` (not to experimental scale; not an original paper figure).*

### 2-3. [Ferro] High-Field AHI Breakdown Mechanism Limiting 3D FeNAND Write Endurance (`[F1]` KAIST · *Highlighted*)

- **Paper:** *High-Field Breakdown Mechanism Limiting Write Endurance in Ferroelectric FET for 3D NAND* ([IEEE Xplore DOI: 10.1109/irps61424.2026.11499295](https://doi.org/10.1109/irps61424.2026.11499295))
- **Key Technical Summary:**
  - Selected as an IRPS 2026 Highlighted Paper, this study demonstrates that most cell failures in 3D ferroelectric NAND (FeNAND) under high-field stress arise from gate-stack dielectric breakdown (BD) during program (PRG) operation, dominated by **top-dielectric damage from anode hole injection (AHI) hot holes**.
  - Identifies the fundamental trade-off in which gate-side hole injection required for a wide memory window (MW) simultaneously drives AHI-induced gate-stack breakdown.

![IRPS F1 KAIST 3D FeNAND AHI Gate-Stack Breakdown Pathway During Program](/images/2026-multi-conf/conf2026_irps_F1.svg)

*Conceptual schematic based on KAIST official abstract (DOI) `[IRPS F1]` (not an original paper figure).*

### 2-4. [Ferro] Gate-Metal Workfunction-Engineered Switching Dynamics in GSI FeFETs (`[F2]` Penn State · Notre Dame · Samsung · GlobalFoundries)

- **Paper:** *Unraveling Intricate Switching Dynamics of FeFETs with Gate Side Injection Toward Reliable Disturb-Immune 3D NAND Storage* ([IRPS 2026 Portal](https://irps.org/))
- **Key Technical Summary:**
  - Uses gate-metal workfunction ($\Phi_M$) engineering as a probe in HZO-based n-type gate-side-injection (GSI) FeFETs to decouple the interplay of charge trapping during P/E, post-pulse detrapping, and ferroelectric polarization switching.
  - Optimized devices with an evaporated Al gate achieve switching onset at **$V_{\text{ERS}} = -9\text{ V}$ / $V_{\text{PGM}} = +10\text{ V}$**, DC breakdown up to **−11.5 V**, and disturb immunity with **$\Delta V_{\text{TH}} \approx 0$ after $10^5$ cycles at $V_{\text{PASS}} = 7\text{ V}$**.

![IRPS F2 Penn State Notre Dame Samsung GF GSI FeFET Workfunction Engineering](/images/2026-multi-conf/conf2026_irps_F2.svg)

*Conceptual schematic based on Sizhe Ma, Kai Ni et al. public abstract `[IRPS F2]` (not an original paper figure).*

### 2-5. [Ferro / Reliability / AI System] Additional Key IRPS 2026 Papers & Workshops (3 Entries)

- **`[F3]` KU Leuven · imec · Hiroshima Univ.** (`Ferro`): *Pinning Model of Wake-Up and Fatigue in Hf-Based Ferroelectrics* — Presents a unified domain-pinning physical model explaining both early-cycle wake-up and long-term fatigue in $\text{HfO}_2$-based ferroelectric devices.
- **`[WS1]` IRPS 2026 Workshop (Chair: Taiki Uemura, Samsung)** (`Reliability`): *Reliability Challenges of Emerging Transistor Architectures and Materials Beyond Traditional Logic Scaling* — Covers reliability challenges across vertical-channel FETs, CFETs, 3D-stacked transistors, 2D channel materials, and $\text{HfZrO}_2$ ferroelectrics.
- **`[WS4]` IRPS 2026 Workshop** (`AI System`): *Resilient, Efficient, and Accurate Edge AI Computing with Emerging Memory, Logic, and Interconnect Devices* — Addresses resilience-oriented design to preserve accuracy and energy efficiency under device variability and degradation in emerging-memory/logic/interconnect edge AI systems.

---

## Part 3. IEEE ESSERC 2026 — Vertical Single-Crystal FeFET & Oxide-Channel Devices (4 Papers · 26.7%)

At ESSERC 2026 (September 2026, Palma de Mallorca, Spain), four papers addressed 3D-stackable vertical single-crystal Si-channel FeFETs and thermal-budget, contact, and capping engineering for oxide-semiconductor (IGO, IWO, IGZO, $\text{In}_2\text{O}_3$) channels.

### 3-1. [Ferro] Dual-Layer Stacked Vertical Single-Crystal Si-Channel 3D FeFET with 10 ns Immediate Read (`[8102]` IMECAS)

- **Paper:** *First Demonstration of 3D-Stackable Vertical Single-Crystal Si Channel FeFET with 10ns Immediate Read-After-Write* ([ESSERC 2026 Portal](https://www.esserc2026.org/))
- **Key Technical Summary:**
  - Reports the first demonstration of a CMOS-compatible, dual-layer stacked vertical single-crystal Si-channel 3D FeFET with a **40 nm** gate length.
  - Achieves **$I_{\text{on}}/I_{\text{off}} = 5.7 \times 10^9$**, a **0.45 V** memory window (MW) under low-voltage fast pulsing (±3 V, 50 ns), and **10 ns immediate read-after-write latency**.
  - Demonstrates $10^5$-cycle endurance, retention-loss-free stability for $10^3\text{ s}$ at 85 °C, and 4-layer vertical stacking scalability via TCAD simulations.

![ESSERC 8102 IMECAS 3D-Stackable Vertical Single-Crystal Si-Channel FeFET](/images/2026-multi-conf/conf2026_esserc_8102.svg)

*Conceptual schematic based on IMECAS official program & abstract `[ESSERC 8102]` (not an original paper figure).*

### 3-2. [Ferro] Revealing Thermal Budget Limits in Oxide-Channel FeFETs: IGO vs. IWO (`[8383]` L. Fernandes et al.)

- **Paper:** *Revealing the True Thermal Limits of Oxide-Channel FeFETs: Gate Stack Versus Channel* ([ESSERC 2026 Portal](https://www.esserc2026.org/))
- **Key Technical Summary:**
  - Compares post-channel-anneal (PCA) thermal budget limits of 10% IGO and 4% IWO oxide channels on an identical multi-layer ferroelectric gate stack (**8 nm HZO / 3 nm $\text{Al}_2\text{O}_3$ / 8 nm HZO**) with hybrid capping (**3 nm $\text{HfO}_2$ + 3 nm $\text{Al}_2\text{O}_3$**).
  - Finds that **10% IGO operates up to 650 °C for 30 min**, whereas **4% IWO operates up to 650 °C for 10 min**. Approaching the thermal limit reduces oxygen vacancies ($V_O$), shifting $V_{\text{th,ERS}}$ positively to widen MW at the expense of lower $I_{\text{ON}}$; exceeding the limit induces structural channel changes and irreversible loss of conductivity.

![ESSERC 8383 Oxide-Channel FeFET Gate Stack and 650C Thermal Budget Limits](/images/2026-multi-conf/conf2026_esserc_8383.svg)

*Conceptual schematic based on ESSERC 2026 and companion papers `[ESSERC 8383]` (not an original paper figure).*

### 3-3. [IGZO] 20 nm Contact-Length Vertical CAA IGZO FET with Ru S/D (`[8531]` Q. Tong et al.)

- **Paper:** *High Performance and 450℃ Thermal Stability with Ultra-Scaled 20nm Contact Length Enabled by Ru S/D in Vertical Channel-All-Around IGZO FET* ([ESSERC 2026 Portal](https://www.esserc2026.org/))
- **Key Technical Summary:**
  - Applies ruthenium (Ru) source/drain (S/D) contacts to vertical Channel-All-Around (CAA) IGZO FETs, simultaneously achieving **450 °C thermal stability** and high electrical performance at an ultra-scaled **20 nm** contact length.

### 3-4. [IGZO] Channel-Capped IGZO & $\text{In}_2\text{O}_3$ Transistors (`[8375]` IBM Research et al.)

- **Paper:** *Reliable and High Performance IGZO and In2O3 Transistors via Channel Capping* ([ESSERC 2026 Portal](https://www.esserc2026.org/))
- **Key Technical Summary:**
  - Applies an optimized channel-capping process to IGZO and $\text{In}_2\text{O}_3$ oxide-semiconductor transistors, simultaneously improving electrical performance and device reliability.

---

## Part 4. IEEE SISC 2026 — Interface Charge-Trapping Invited Talk Preview (1 Talk · 6.7%)

Scheduled for December 9–12, 2026 in San Diego, CA, SISC 2026 features an invited talk examining the role of charge trapping in the reliability of ferroelectric capacitors and FeFETs.

### 4-1. [Ferro] Role of Charge Trapping in HZO FeCAP & FeFET Reliability (`[INV1]` University of Tokyo)

- **Invited Talk:** *Reliability Challenges in HZO-based Ferroelectric Capacitors and Ferroelectric FETs: Role of Charge Trapping (Invited)* — Prof. Kasidit Toprasertpong ([SISC 2026 Portal](https://www.ieeesisc.org/))
- **Key Technical Summary:**
  - Examines how bulk and interfacial charge trapping govern polarization screening and $V_T$ shifts across key reliability bottlenecks—endurance fatigue, wake-up, TDDB, and retention loss—in HZO-based FeCAPs and FeFETs.

---

## Summary — Breakdown & Factual Recap of 15 Multi-Conference Presentations

- **Category Distribution:** Across 15 presentations (8 categories), **`Ferro`** accounts for the largest share at 7 papers (46.7%), followed by `IGZO` at 2 papers (13.3%), and 1 paper (6.7%) each in `CBA`, `CTF/Cell`, `Periphery`, `Design/Arch`, `AI System`, and `Reliability`.
- **ISSCC 2026 (3 papers):** Kioxia · SanDisk 332-layer 3-Deck CBA 2Tb QLC (37.6 Gb/mm², >85 MB/s, 4.8 Gb/s), IMECAS 16Mb Phase-Domain FeNAND ANN search (166.8 TOPS/W), and POSTECH · Samsung 17 Gb/s/pin 0.87 pJ/b NAND receiver.
- **IRPS 2026 (7 papers):** KNU · Samsung · AMAT 1,000-layer 3D NAND 20 V+ HV pass-transistor evaluation, Poly-Si channel $V_T$ instability from RT to 4.2 K (~150 K peak), KAIST 3D FeNAND AHI breakdown (*Highlighted*), Penn State · Notre Dame · Samsung · GF GSI FeFET $\Phi_M$ engineering (−9 V/+10 V, $V_{\text{PASS}}=7\text{ V}$ disturb-immune), domain-pinning modeling, and reliability / Edge AI workshops.
- **ESSERC 2026 (4 papers):** IMECAS dual-layer stacked vertical single-crystal Si-channel FeFET (40 nm $L_g$, 10 ns immediate read), IGO (650 °C 30 min) vs. IWO (650 °C 10 min) oxide-channel FeFET thermal limits, Ru S/D 20 nm vertical CAA IGZO FET (450 °C), and IBM channel-capped IGZO/$\text{In}_2\text{O}_3$ transistors.
- **SISC 2026 (1 talk · Preview):** University of Tokyo Prof. Kasidit Toprasertpong's invited talk on charge trapping in HZO FeCAP and FeFET reliability.

---

## References

- **Official Conference Portals & Technical Disclosures:**
  - [IEEE ISSCC 2026 Official Portal](https://www.isscc.org/) / [Kioxia Technology Release](https://www.kioxia.com/en-jp/rd/technology.html) (Papers `[15.1]`, `[30.6]`, `[37.8]`)
  - [IEEE IRPS 2026 Official Portal](https://irps.org/) / [KAIST IRPS 2026 Highlighted Paper DOI: 10.1109/irps61424.2026.11499295](https://doi.org/10.1109/irps61424.2026.11499295) (Papers `[N1]`, `[N2]`, `[F1]`, `[F2]`, `[F3]`, `[WS1]`, `[WS4]`)
  - [IEEE ESSERC 2026 Official Portal](https://www.esserc2026.org/) (Papers `[8102]`, `[8383]`, `[8531]`, `[8375]`)
  - [IEEE SISC 2026 Official Portal](https://www.ieeesisc.org/) (Invited Talk `[INV1]`)
