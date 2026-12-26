---
title: "[NAND Patent Trends] 5 Key Device & Process Challenges in Solidigm Floating-Gate 3D NAND: Analysis of 30 Patents (2024–2026) with Official Drawings"
description: "Technical breakdown of 30 SK hynix · Solidigm Floating-Gate 3D NAND device and unit-process patents (2024–2026 cohort, alongside IEDM 2026 240L FG PLC at 30.9 Gb/mm²), grouped into 5 engineering axes with 20 official patent drawings."
pubDate: 2026-12-26T09:30:00+09:00
category: "Patents"
source: "EPO / USPTO / CNIPA Patent Cohort (2024–2026) & IEDM 2026 Paper 11-8"
tags: ["3D-NAND", "Patents", "Floating-Gate", "PLC", "Solidigm", "SK-hynix", "OPOP", "NPNP", "Airgap", "Staircase", "HARC", "IGZO", "CuA", "Bonding"]
---

> **Data Source, Scope & Classification Notice**  
> This analysis examines **30 Floating-Gate 3D NAND device and unit-process patents** from **`SK hynix · Solidigm`** (including legacy Intel NAND assignments) that were **published, granted, or republished in 2024–2026**—consisting of 16 first-published in 2024–2026 and 14 earlier A1 filings with 2024–2026 B2 grants or family republications *(controller, firmware, and circuit operation algorithm patents excluded; archive: `sources/patents/solidigm_fg_plc/solidigm-intel-fg-2024-2026.json` and `sources/iedm2026_18papers_primary_sources.json`)*.  
> **Classification Notice:** Because assigning patents to technical axes involves subjective judgment when multiple techniques appear in a single filing, absolute counts in any single category should not be treated as definitive; instead, interpret these figures by comparing relative focus across axes under a consistent baseline.  
> All patent dates in the body and References cite the actual publication date (`pubDate`) and earliest priority date (`earliestPriorityDate`) of each listed A1/A publication number. All cross-section and structural illustrations in Section 2 are **official published drawings** from the respective patent publications. No unverified figures, mass-production timelines, or subjective projections are included.

---

## 1. Overview: IEDM 2026 240L Floating-Gate PLC & Recent Device/Process Patent Landscape

At **IEEE IEDM 2026 Paper 11-8 (*Innovations in Floating-Gate PLC NAND Flash*, Solidigm & SK hynix)**, Solidigm disclosed scaling its Floating-Gate (FG) 5-bit PLC (Penta-Level Cell) NAND platform from **192 layers to 240 layers**, achieving **30.9 Gb/mm²** areal bit density through a **3.7% vertical-pitch reduction** and **5.1% pillar-pitch reduction**. To recover reliability and performance margins narrowed by increasing bits per cell, the paper also introduced **Timed SSPC (Selective Slow Programming Convergence)**, replacing analog bias tuning with digital timing ratios.

Across the 30 Floating-Gate 3D NAND **device and unit-process patents** in the 2024–2026 cohort, key integration challenges fall into **five technical axes**:

![Distribution of 30 Solidigm Floating-Gate 3D NAND Device & Process Patents Across 5 Technical Axes](/images/2026-12-26-solidigm-fg/patent2026_solidigm_fg_5axes_bar.svg)
*Fig 1. Count and share (%) of the 30 `SK hynix · Solidigm` Floating-Gate 3D NAND device and unit-process patents (2024–2026 cohort) across five engineering axes.*

| Technical Challenge Axis | Count (Share) | Core Technical Challenges & Solutions Disclosed | Cited Patents |
| :--- | :---: | :--- | :--- |
| [**1. FG Cell Scaling, Airgap, Channel & Residuals**](#2-1-fg-cell-scaling--inter-wl-airgap--plc-hybrid--channel--residuals-7--233) | **7 (23.3%)** | `NPNP` inter-WL airgap & backside replacement, **Poly-Si + TiN metal hybrid PLC FG**, halogen-free large-grain channel, thick HAR-bottom tunnel dielectric, Super-Deck inter-deck FG residual blocking, inline FG-FG short detection | `US20220406646A1`, `US20240008270A1`, `US20220415908A1`, `US20230422506A1`, `US20230282578A1`, `US20240013836A1`, `CN119725127A` |
| [**2. Stair Bending, WL Punch-Through & Stair-less**](#2-2-stair-bending--wl-contact-punch-through--stair-less-10--333) | **10 (33.3%)** | Staircase Poly-Si WL contact punch-through prevention (`WSi_x` punch stop, sidewall-removed ESL, differential upper/lower ESL, 2-step selective etch, self-aligned liner), parallel multi-deck stairs (`SW1–3`), simultaneous stair + CMOS chop, buried 2nd dummy pillars, stair-less through-stack contacts & comingled TAVs | `US20230139346A1`, `US20230164986A1`, `US20230232629A1`, `US20230200063A1`, `US20250220902A1`, `CN121908557A`, `CN121218596A`, `CN120730736A`, `CN120282452A`, `US20260101510A1` |
| [**3. `OPOP` Multi-Deck HAR Slit, Block & Inter-Deck**](#2-3-opop-multi-deck-har-slit--block-separation--inter-deck-alignment-6--200) | **6 (20.0%)** | Multi-deck (e.g., 4-deck) `OPOP` HAR slit bow/wedge/tilt/liner damage (split fill, hole-array wet connection, TMAH block isolation, micro-stepped boundary sidewall), gradient-doped nitride inter-deck self-alignment, upper/lower tile split blocks | `CN120835553A`, `CN121240449A`, `CN121463447A`, `CN120435001A`, `US20230130525A1`, `US20220399057A1` |
| [**4. `OPOP` Saddle Bow, Dummy Pillar, I/O & RC**](#2-4-opop-wafer-saddle-bow--dummy-pillars--io--sgd-rc-delay-3--100) | **3 (10.0%)** | Peripheral `OPOP` removal + single trench contact (etch balance, bond-pad pin capacitance reduction, wafer saddle bow mitigation), non-functional peripheral dummy pillars for alignment, 3-tier via above top Poly-Si SGD for RC reduction | `CN121510585A`, `US20180307412A1`, `CN120825944A` |
| [**5. CuA Periphery (IGZO Driver, Bonding & STI)**](#2-5-cua-periphery--vertical-gaa-igzo-wl-driver--w2w-dual-bonding--sti-leakage-4--133) | **4 (13.3%)** | Area reduction for ≥10 V high-voltage WL drivers in tiled 3D NAND (vertical GAA/double-gate amorphous IGZO TFT + ALD/PVD IGZO & `AlOx` passivation), CuA + 2nd CMOS wafer vertical W2W bonding, CuA STI dummy-gate leakage reduction | `US20240121964A1`, `US20230232633A1`, `US20220359441A1`, `CN120640780A` |
| **Total** | **30 (100.0%)** | — | — |

---

## 2. Detailed Analysis Across Five Technical Axes (Official Patent Drawings)

### 2-1. FG Cell Scaling · Inter-WL Airgap · PLC Hybrid · Channel · Residuals (7 · 23.3%)

Floating-Gate (FG) 3D NAND forms discrete conductive polysilicon storage nodes at each cell tier. The 7 filings in this axis address: (1) parasitic capacitance and crosstalk between adjacent word lines, (2) narrowed $V_t$ margins under multi-bit PLC (32 voltage states), (3) grain-boundary defects in vertical channels and dielectric thinning at the HAR hole bottom, and (4) inter-deck corner FG residuals and FG-FG shorts.

#### (1) `NPNP` Mold Inter-WL Airgap & Backside Replacement (`US20220406646A1` · `US20240008270A1`)

| `US20220406646A1` Fig. 5A–5B (pub. 2022-12-22) | `US20240008270A1` Fig. 15 (pub. 2024-01-04) |
| :---: | :---: |
| ![US20220406646A1 Fig. 5A-5B](/images/2026-12-26-solidigm-fg/US20220406646A1.png) | ![US20240008270A1 Fig. 15](/images/2026-12-26-solidigm-fg/US20240008270A1.png) |

- **Drawing Notes & Technical Summary:**
  - **`US20220406646A1` (pub. 2022-12-22 / priority 2021-06-18):** Notes that substituting low-k dielectrics to reduce RC delay can increase WL-to-WL leakage and crosstalk, degrading program/erase cycle reliability. As illustrated in `Fig. 5A→5B`, silicon nitride layers (`N`, `42`) in an alternating polysilicon (`P`, `41`) / nitride (`N`, `42`) `NPNP` stack are selectively removed to form **airgaps** between adjacent word lines alongside multi-layer IPD (`43–46`), floating gate (`47`), tunnel oxide (`48`), and channel (`49`).
  - **`US20240008270A1` (pub. 2024-01-04 / priority 2023-09-15):** After forming FG cells by linearly depositing oxide, nitride, and polysilicon inside memory holes of an `NPNP` stack, etchant is introduced through **backside replacement holes** to remove the silicon nitride spacers. `Fig. 15` shows the resulting **`Inter-WL Airgap (1502, 1504, 1506)`** between upper and lower word lines alongside `Control Gate (1514, 1524)`, `IPD (1516, 1526)`, `Storage Node (1512, 1522)`, `Tunnel Dielectric (1530)`, and `Poly-Si Channel (1532)`.

#### (2) Poly-Si + Metal Hybrid Floating Gate for 5-bit PLC (`US20220415908A1`)

![US20220415908A1 Fig. 1 — Metal Hybrid Charge Storage Structure](/images/2026-12-26-solidigm-fg/US20220415908A1.png)
*Fig 2. `US20220415908A1` Fig. 1 — Cross-sectional comparison of conventional polysilicon FG cell (10) vs. polysilicon (26a/36a) + metal (26b/36b) hybrid charge-storage structures (20, 30).*

- **Drawing Notes & Technical Summary (`US20220415908A1`, pub. 2022-12-29 / priority 2021-06-25):**
  - Highlights the voltage-state scaling challenge from TLC (8 states) to QLC (16 states) and PLC (5-bit, 32 states).
  - In `Fig. 1`, whereas conventional cell (`10`) places a 4-layer IPD (`12a–12d`) and single polysilicon charge-storage layer (`14`) between control gate (`16`) and channel (`18`), proposed structures (`20`, `30`) combine **polysilicon layers (`26a`, `36a`) with high-effective-work-function metal layers such as TiN (`26b`, `36b`)**. Claims 5–7 explicitly cover a 2-layer IPD (`38a`, `38b`) pairing and **PLC (penta-level cell)** operation.

#### (3) Halogen-Free Large-Grain Si Channel (`US20230422506A1`) & Thick HAR-Bottom Tunnel Dielectric (`US20230282578A1`)

| `US20230422506A1` Fig. 2C (pub. 2023-12-28) | `US20230282578A1` Fig. 6a–6b (pub. 2023-09-07) |
| :---: | :---: |
| ![US20230422506A1 Fig. 2C](/images/2026-12-26-solidigm-fg/US20230422506A1.png) | ![US20230282578A1 Fig. 6a-6b](/images/2026-12-26-solidigm-fg/US20230282578A1.png) |

- **Drawing Notes & Technical Summary:**
  - **`US20230422506A1` (pub. 2023-12-28 / priority 2023-09-12):** For vertical polysilicon cell channel layers (`230`, `240`) inside a 3D NAND array (`210`, cell `C`) shown in `Fig. 2C`, claims **halogen concentration below $10^{17}\text{ atoms/cm}^3$** (claim 2: below $10^{16}\text{ atoms/cm}^3$), **thickness ≤ 25 nm**, and **area-weighted average grain height (AWGHM) > 30 nm** (claim 4: > 40 nm).
  - **`US20230282578A1` (pub. 2023-09-07 / priority 2023-05-12):** Addresses degraded bottom-cell reliability caused by insufficient tunnel/blocking dielectric deposition at the bottom of high-aspect-ratio (HAR) memory holes. Comparing `Fig. 6a` (baseline bottom thinning) and `Fig. 6b` (improved profile), discloses forming dielectric (`606`) on sidewalls of memory holes (`602`) with **aspect ratio ≥ 25:1** such that **lower-WL adjacent dielectric thickness is greater than or equal to upper-region thickness**.

#### (4) Super-Deck Inter-Deck FG Residual Blocking (`US20240013836A1`) & FG-FG Short Detection (`CN119725127A`)

![US20240013836A1 Fig. 11 — Super-Deck Hybrid Plug](/images/2026-12-26-solidigm-fg/US20240013836A1.png)
*Fig 3. `US20240013836A1` Fig. 11 — `AlOx` (612) + `WL00-oxide` (616) hybrid plug (1100) blocking FG residual formation at the Super-Deck inter-deck SiN (608) corner.*

- **Drawing Notes & Technical Summary:**
  - **`US20240013836A1` (pub. 2024-01-11 / priority 2023-07-28):** Describes how `Nitride-Pull-Back (NPB)` on a Super-Deck inter-deck silicon nitride layer (`608`) for pillar CD opening creates unintended pockets along a hidden sidewall (*"hiding side"*), leaving FG residuals that degrade adjacent dummy WL reliability. `Fig. 11` shows a dual-oxide **hybrid plug (`1100`)** of `AlOx (612)` and `WL00-oxide (616)` to prevent inter-deck corner FG residuals.
  - **`CN119725127A` (pub. 2025-03-28 / priority 2023-09-28):** Discloses forming a chessboard pattern of alternating conductive and insulating segments in a lower peripheral region beneath the array to simultaneously detect **incomplete cell-via etching** and **short circuits between adjacent floating gates** on a single wafer.

---

### 2-2. Stair Bending · WL Contact Punch-Through · Stair-less (10 · 33.3%)

Accounting for **10 of the 30 patents (33.3%)**, the staircase region represents the largest share among all five axes. As polysilicon WL stack height increases, filings concentrate on: (1) upper overetch (punch-through shorts) and lower underetch across contact depths of `200 nm – 13 µm`, (2) growing staircase footprint and chop-step count, and (3) physical bending and displacement of active arrays induced by staircase gap-fill stress.

#### (1) Staircase WL Contact Punch-Through & Depth Variation (`US20230139346A1` · `US20230164986A1` · `US20230232629A1` · `CN120730736A` · `CN121218596A`)

| `US20230139346A1` Fig. 1 (pub. 2023-05-04) | `US20230164986A1` Fig. 1A–1C (pub. 2023-05-25) |
| :---: | :---: |
| ![US20230139346A1 Fig. 1](/images/2026-12-26-solidigm-fg/US20230139346A1.png) | ![US20230164986A1 Fig. 1A-1C](/images/2026-12-26-solidigm-fg/US20230164986A1.png) |

![US20230232629A1 Fig. 7D — Sandwich and Precut Staircase Etch Stop](/images/2026-12-26-solidigm-fg/US20230232629A1.png)
*Fig 4. `US20230232629A1` Fig. 7D — Differential application of a 3-layer sandwich etch-stop stack (730) at the upper staircase (N) and a 2-layer precut etch-stop stack (736, 738) at the lower staircase (M).*

- **Drawing Notes & Technical Summary:**
  - **`US20230139346A1` (pub. 2023-05-04 / priority 2021-10-28):** As shown in `Fig. 1`, places a **silicide (claim 3: tungsten silicide) punch-stop layer (`Punch Stop`)** between each `Poly WL` upper surface and vertical `WL Contact` in an alternating polysilicon/insulator staircase stack to prevent contact etch punch-through.
  - **`US20230164986A1` (pub. 2023-05-25 / priority 2021-11-24):** `Fig. 1A→1C` shows depositing anisotropic silicon nitride etch-stop material (`12`, `13`) and **selectively removing it from staircase step sidewalls (`11s`) while retaining it on horizontal surfaces (`11t`, `11b`)**, creating undercuts at outer corners.
  - **`US20230232629A1` (pub. 2023-07-20 / priority 2020-07-23):** Notes staircase contact via depths spanning **~200 nm to 13 µm**, causing overetch on upper tiers and underetch on lower tiers. `Fig. 7D` applies a 3-layer **sandwich etch-stop stack (`730`)** at the upper region (`N`) and a 2-layer **precut etch-stop stack (`736`, `738`)** (first layer removed) at the lower region (`M`) to mitigate etch disparity.
  - **`CN120730736A` (pub. 2025-09-30 / priority 2024-03-29) & `CN121218596A` (pub. 2025-12-26 / priority 2024-06-24):** Disclose two-step selective etching using dedicated etch-stop layers atop each conductive step (`CN120730736A`), and self-aligned contact etching via lateral recesses and liner deposition forming narrowed grooves after exposing the staircase stop layer (`CN121218596A`).

#### (2) Parallel Stairs · Simultaneous CMOS Chop · Buried Dummy Pillars · Stair-less Transition (`US20230200063A1` · `US20250220902A1` · `CN121908557A` · `CN120282452A` · `US20260101510A1`)

| `US20230200063A1` Fig. 6 (pub. 2023-06-22) | `US20250220902A1` Fig. 6 (pub. 2025-07-03) |
| :---: | :---: |
| ![US20230200063A1 Fig. 6](/images/2026-12-26-solidigm-fg/US20230200063A1.png) | ![US20250220902A1 Fig. 6](/images/2026-12-26-solidigm-fg/US20250220902A1.png) |

![CN121908557A Fig. 2 — Buried Second Dummy Pillars in Staircase Gap-Fill](/images/2026-12-26-solidigm-fg/CN121908557A.png)
*Fig 5. `CN121908557A` Fig. 2 — Cross-section of buried second dummy pillars (12, 22) inside staircase fill material adjacent to stack-edge first dummy pillars (11, 21) between memory arrays A and B.*

- **Drawing Notes & Technical Summary:**
  - **`US20230200063A1` (pub. 2023-06-22 / priority 2021-12-22):** Addresses growing CMOS string-driver routing lengths as WL counts rise by placing three adjacent **parallel staircase wells (`SW1 410`, `SW2 412`, `SW3 414`)** dedicated to `Bottom`, `Top`, and `Middle` decks within a single staircase region (`408`) (`Fig. 6`).
  - **`US20250220902A1` (pub. 2025-07-03 / priority 2022-04-27):** `Fig. 6` illustrates integrating sequential photoresist (`PR 606`) staircase chops in the right-side staircase region (`306`) **simultaneously** with sequential chops in the left-side underlying CMOS contact region (`304`, `504`).
  - **`CN121908557A` (pub. 2026-04-21 / priority 2024-10-18):** `Fig. 2` places **buried second dummy pillars (`12`, `22`) covered by staircase fill material** directly beside stack-edge first dummy pillars (`11`, `21`) in the staircase region between active memory arrays `A` and `B`, reducing stress-induced physical bending and displacement of active arrays without adding chip area.
  - **`CN120282452A` (pub. 2025-07-08 / priority 2024-01-08) & `US20260101510A1` (pub. 2026-04-09 / priority 2022-10-27):** Disclose a **stair-less through-stack WL contact** etched vertically to just above the target WL in an `OPOP` stack, laterally recessing and insulating non-target WLs before opening only the bottom for metal fill (`CN120282452A`), and **comingling multi-deck WL contacts with Through Array Vias (TAVs)** within a shared region (`US20260101510A1`).

---

### 2-3. `OPOP` Multi-Deck HAR Slit · Block Separation · Inter-Deck Alignment (6 · 20.0%)

Six filings (**20.0%**) address high-aspect-ratio (HAR) block-isolating slit etching and inter-deck pillar alignment in multi-deck (example: 4-deck) `OPOP` (alternating SiO₂/Poly-Si) stacks.

| `CN120835553A` Fig. 1 (pub. 2025-10-24) | `CN121240449A` Fig. 1 (pub. 2025-12-30) |
| :---: | :---: |
| ![CN120835553A Fig. 1](/images/2026-12-26-solidigm-fg/CN120835553A.png) | ![CN121240449A Fig. 1](/images/2026-12-26-solidigm-fg/CN121240449A.png) |

| `US20230130525A1` Fig. 1D–1E (pub. 2023-04-27) | `US20220399057A1` Fig. 4 (pub. 2022-12-15) |
| :---: | :---: |
| ![US20230130525A1 Fig. 1D-1E](/images/2026-12-26-solidigm-fg/US20230130525A1.png) | ![US20220399057A1 Fig. 4](/images/2026-12-26-solidigm-fg/US20220399057A1.png) |

- **Drawing Notes & Technical Summary:**
  - **`CN120835553A` (pub. 2025-10-24 / priority 2024-04-24):** `Fig. 1` presents actual cross-sections of four classic HAR slit defect modes: `(a)` underetch, `(b)` bottom bowing, `(c)` slanting, and `(d)` slit-liner damage. As a solution, replaces continuous deep trenches with tight-pitch rows of second contact holes, opens cap layers, and performs **wet etching to laterally connect conductive layers between adjacent holes**.
  - **`CN121463447A` (pub. 2026-02-03 / priority 2024-08-01):** Opens selected rows of pillar-like through-holes using a carbon cover film, then applies **TMAH wet etching** to laterally remove and connect polysilicon layers before dielectric fill to isolate small blocks.
  - **`CN121240449A` (pub. 2025-12-30 / priority 2024-06-28):** Highlights `bow, wedge, depth, tilt`, and CD non-uniformity when etching a 4-deck `OPOP` stack in a single pass. Across lower deck (`101`), inter-deck (`107`), and upper deck (`103`) in `Fig. 1`, splits slit (`109`, `111`) and contact etching/filling into multiple steps (e.g., two), removing lower-deck slit metal and refilling with polysilicon to form a recess.
  - **`CN120435001A` (pub. 2025-08-05 / priority 2024-02-04):** Segments the boundary sidewall between the pillar region and staircase gap-fill into height-wise micro-steps to prevent push-through shorts caused by abrupt slit etch-rate transitions.
  - **`US20230130525A1` (pub. 2023-04-27 / priority 2022-12-22):** Applies mirrored gradient-doped sublayers (higher doping at deck interfaces, lower at center) in **nitride inter-deck layers (`NITRIDE 134, 136`)** between multi-deck (`122`) stacks in `Fig. 1D→1E` to enable self-aligned pillar connection.
  - **`US20220399057A1` (pub. 2022-12-15 / priority 2021-06-09):** `Fig. 4` pairs full blocks (`42`, `41`) and **split blocks (`43`, `44`)** across upper/lower tiles flanking `Staircase Structure (47)` with first/second portions of string-driver circuitry for address-decoded full- or split-block access.

---

### 2-4. `OPOP` Wafer Saddle Bow · Dummy Pillars · I/O · SGD RC Delay (3 · 10.0%)

| `CN121510585A` Fig. 1–2 (pub. 2026-02-10) | `US20180307412A1` Fig. 6–7 (pub. 2018-10-25) |
| :---: | :---: |
| ![CN121510585A Fig. 1-2](/images/2026-12-26-solidigm-fg/CN121510585A.png) | ![US20180307412A1 Fig. 6-7](/images/2026-12-26-solidigm-fg/US20180307412A1.png) |

- **Drawing Notes & Technical Summary:**
  - **`CN121510585A` (pub. 2026-02-10 / priority 2024-08-08):** Identifies three issues when routing circular contacts through peripheral `OPOP` (polysilicon + oxide layers) and dummy pillars to underlying `CMOS W` (`Fig. 1`): (1) etch-rate imbalance between pure oxide and dummy pillars, (2) elevated bond-pad pin capacitance, and (3) **wafer saddle bow** across wafer axes. Removing peripheral `OPOP`, filling with oxide, and connecting to `CMOS W` via a **single trench contact** (`Fig. 2`) improves all three metrics simultaneously.
  - **`US20180307412A1` (pub. 2018-10-25 / priority 2016-10-01):** Comparing `Fig. 6` (empty periphery `453`) and `Fig. 7`, places **non-functional dummy pillars (`510'`)** electrically isolated from bit lines and source lines in peripheral region (`553`) outside memory array (`551`) to minimize pillar misalignment.
  - **`CN120825944A` (pub. 2025-10-21 / priority 2024-04-15):** Stacks a 2-tier `Poly-Si/Ti/TiN/W` via and an overlying smaller-diameter 3rd via atop the polysilicon **drain select gate (`SGD`)** above the top `OPOP` memory cell layer to reduce 3D NAND RC delay.

---

### 2-5. CuA Periphery — Vertical GAA IGZO WL Driver · W2W Dual Bonding · STI Leakage (4 · 13.3%)

| `US20240121964A1` Fig. 3a (pub. 2024-04-11) | `US20220359441A1` Fig. 3 (pub. 2022-11-10) |
| :---: | :---: |
| ![US20240121964A1 Fig. 3a](/images/2026-12-26-solidigm-fg/US20240121964A1.png) | ![US20220359441A1 Fig. 3](/images/2026-12-26-solidigm-fg/US20220359441A1.png) |

- **Drawing Notes & Technical Summary:**
  - **`US20230232633A1` (pub. 2023-07-20 / priority 2023-03-22) & `US20240121964A1` (pub. 2024-04-11 / priority 2023-12-15):** Note that WL driver transistors withstanding high voltages (≥10 V) and breakdown conditions occupy large die area in tiled 3D NAND. `US20230232633A1` proposes vertical GAA or double-gate TFT drivers using gate oxide, amorphous IGZO channel, liner, and dielectric fill; `US20240121964A1` (`Fig. 3a`) details a vertical WL driver compatible with BEOL thermal budgets using `VSD Gate (310)`, `Gate Oxide (324)`, `ALD/PVD IGZO Channel (326)`, `High-k AlOx Channel Passivation (328)`, and planar GAA cross-section (`339`).
  - **`US20220359441A1` (pub. 2022-11-10 / priority 2021-05-07):** `Fig. 3` vertically wafer-to-wafer (W2W) bonds a second wafer (`WAFER 302`) containing second CMOS control circuits (e.g., string drivers, `308`) onto a first wafer (`WAFER 304`) containing the 3D NAND array (`310`) and first CMOS control circuits (e.g., page buffers, `306`) via **`BONDING INTERFACE (312)`** and vias (`318`, `320`), expanding available periphery area.
  - **`CN120640780A` (pub. 2025-09-12 / priority 2024-03-08):** Reports placing a length-optimized dummy gate electrode over the STI isolation region of peripheral MOS devices, improving on-state current by **3%** while maintaining off-state leakage (`1000 pA/μm`) and reducing total chip-level circuit leakage by **~30%** versus control.

---

## 3. Summary (Fact Recap)

1. **Five-Axis Distribution (30 Patents):** Across the 2024–2026 cohort of `SK hynix · Solidigm` Floating-Gate 3D NAND device and unit-process patents, filings distribute as **Staircase (10, 33.3%)**, **FG Cell / Airgap / Channel / Residuals (7, 23.3%)**, **`OPOP` Multi-Deck HAR Slit / Block / Inter-Deck (6, 20.0%)**, **CuA Periphery (4, 13.3%)**, and **`OPOP` Saddle Bow / Dummy Pillar / I/O / RC (3, 10.0%)**.
2. **FG Cell Scaling & PLC Enablement:** Key disclosures include `NPNP` backside-replacement inter-WL airgaps (`US20220406646A1`, `US20240008270A1`), Poly-Si + TiN metal hybrid PLC FG (`US20220415908A1`), `<10¹⁷/cm³` halogen-free large-grain channels (`US20230422506A1`), bottom-compensated HAR tunnel dielectrics (`US20230282578A1`), Super-Deck hybrid plugs (`US20240013836A1`), and chessboard FG-FG short detection (`CN119725127A`).
3. **Staircase, `OPOP` HAR Slit & Periphery Integration:** Dominant unit-process themes span staircase WL punch-stop / differential ESL / parallel wells / buried dummy pillars / stair-less transition (10), split-fill slits and TMAH hole-array wet separation (6), peripheral trench contacts for saddle bow mitigation (3), and vertical GAA IGZO drivers / W2W dual bonding / STI leakage reduction (4).

---

## References

- **Conference Primary Source:**
  - `IEDM 2026 Paper 11-8` — Amol Joshi et al. (Solidigm, SK hynix), *"Innovations in Floating-Gate PLC NAND Flash"*, IEEE IEDM 2026 Program p. 46 — [IEDM Session](https://iedm26.mapyourshow.com/8_0/sessions/session-details.cfm?ScheduleID=212) · [Program PDF](https://ieee-iedm.org/wp-content/uploads/2026/11/2026_IEDM_Program_v3.pdf#page=46)
- **Primary Patent Archive:** `sources/patents/solidigm_fg_plc/solidigm-intel-fg-2024-2026.json` (30 filings)
- **1. FG Cell Scaling, Airgap, Channel & Residuals (7):**
  - `US20240008270A1` (pub. 2024-01-04 / priority 2023-09-15) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DUS20240008270A1) · [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20240008270) · [Google Patents](https://patents.google.com/patent/US20240008270A1/en)
  - `US20240013836A1` (pub. 2024-01-11 / priority 2023-07-28) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DUS20240013836A1) · [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20240013836) · [Google Patents](https://patents.google.com/patent/US20240013836A1/en)
  - `CN119725127A` (pub. 2025-03-28 / priority 2023-09-28) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DCN119725127A) · [Google Patents](https://patents.google.com/patent/CN119725127A/en)
  - `US20220406646A1` (pub. 2022-12-22 / priority 2021-06-18) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DUS20220406646A1) · [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20220406646) · [Google Patents](https://patents.google.com/patent/US20220406646A1/en)
  - `US20220415908A1` (pub. 2022-12-29 / priority 2021-06-25) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DUS20220415908A1) · [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20220415908) · [Google Patents](https://patents.google.com/patent/US20220415908A1/en)
  - `US20230422506A1` (pub. 2023-12-28 / priority 2023-09-12) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DUS20230422506A1) · [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20230422506) · [Google Patents](https://patents.google.com/patent/US20230422506A1/en)
  - `US20230282578A1` (pub. 2023-09-07 / priority 2023-05-12) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DUS20230282578A1) · [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20230282578) · [Google Patents](https://patents.google.com/patent/US20230282578A1/en)
- **2. Stair Bending, WL Punch-Through & Stair-less (10):**
  - `CN121908557A` (pub. 2026-04-21 / priority 2024-10-18) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DCN121908557A) · [Google Patents](https://patents.google.com/patent/CN121908557A/en)
  - `CN121218596A` (pub. 2025-12-26 / priority 2024-06-24) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DCN121218596A) · [Google Patents](https://patents.google.com/patent/CN121218596A/en)
  - `CN120730736A` (pub. 2025-09-30 / priority 2024-03-29) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DCN120730736A) · [Google Patents](https://patents.google.com/patent/CN120730736A/en)
  - `CN120282452A` (pub. 2025-07-08 / priority 2024-01-08) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DCN120282452A) · [Google Patents](https://patents.google.com/patent/CN120282452A/en)
  - `US20260101510A1` (pub. 2026-04-09 / priority 2022-10-27) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DUS20260101510A1) · [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20260101510) · [Google Patents](https://patents.google.com/patent/US20260101510A1/en)
  - `US20250220902A1` (pub. 2025-07-03 / priority 2022-04-27) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DUS20250220902A1) · [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20250220902) · [Google Patents](https://patents.google.com/patent/US20250220902A1/en)
  - `US20230200063A1` (pub. 2023-06-22 / priority 2021-12-22) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DUS20230200063A1) · [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20230200063) · [Google Patents](https://patents.google.com/patent/US20230200063A1/en)
  - `US20230164986A1` (pub. 2023-05-25 / priority 2021-11-24) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DUS20230164986A1) · [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20230164986) · [Google Patents](https://patents.google.com/patent/US20230164986A1/en)
  - `US20230139346A1` (pub. 2023-05-04 / priority 2021-10-28) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DUS20230139346A1) · [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20230139346) · [Google Patents](https://patents.google.com/patent/US20230139346A1/en)
  - `US20230232629A1` (pub. 2023-07-20 / priority 2020-07-23) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DUS20230232629A1) · [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20230232629) · [Google Patents](https://patents.google.com/patent/US20230232629A1/en)
- **3. `OPOP` Multi-Deck HAR Slit, Block & Inter-Deck (6):**
  - `CN121463447A` (pub. 2026-02-03 / priority 2024-08-01) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DCN121463447A) · [Google Patents](https://patents.google.com/patent/CN121463447A/en)
  - `CN121240449A` (pub. 2025-12-30 / priority 2024-06-28) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DCN121240449A) · [Google Patents](https://patents.google.com/patent/CN121240449A/en)
  - `CN120835553A` (pub. 2025-10-24 / priority 2024-04-24) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DCN120835553A) · [Google Patents](https://patents.google.com/patent/CN120835553A/en)
  - `CN120435001A` (pub. 2025-08-05 / priority 2024-02-04) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DCN120435001A) · [Google Patents](https://patents.google.com/patent/CN120435001A/en)
  - `US20230130525A1` (pub. 2023-04-27 / priority 2022-12-22) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DUS20230130525A1) · [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20230130525) · [Google Patents](https://patents.google.com/patent/US20230130525A1/en)
  - `US20220399057A1` (pub. 2022-12-15 / priority 2021-06-09) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DUS20220399057A1) · [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20220399057) · [Google Patents](https://patents.google.com/patent/US20220399057A1/en)
- **4. `OPOP` Saddle Bow, Dummy Pillar, I/O & RC (3):**
  - `CN121510585A` (pub. 2026-02-10 / priority 2024-08-08) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DCN121510585A) · [Google Patents](https://patents.google.com/patent/CN121510585A/en)
  - `CN120825944A` (pub. 2025-10-21 / priority 2024-04-15) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DCN120825944A) · [Google Patents](https://patents.google.com/patent/CN120825944A/en)
  - `US20180307412A1` (pub. 2018-10-25 / priority 2016-10-01) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DUS20180307412A1) · [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20180307412) · [Google Patents](https://patents.google.com/patent/US20180307412A1/en)
- **5. CuA Periphery (IGZO Driver, Bonding & STI) (4):**
  - `US20240121964A1` (pub. 2024-04-11 / priority 2023-12-15) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DUS20240121964A1) · [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20240121964) · [Google Patents](https://patents.google.com/patent/US20240121964A1/en)
  - `CN120640780A` (pub. 2025-09-12 / priority 2024-03-08) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DCN120640780A) · [Google Patents](https://patents.google.com/patent/CN120640780A/en)
  - `US20230232633A1` (pub. 2023-07-20 / priority 2023-03-22) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DUS20230232633A1) · [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20230232633) · [Google Patents](https://patents.google.com/patent/US20230232633A1/en)
  - `US20220359441A1` (pub. 2022-11-10 / priority 2021-05-07) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DUS20220359441A1) · [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20220359441) · [Google Patents](https://patents.google.com/patent/US20220359441A1/en)
