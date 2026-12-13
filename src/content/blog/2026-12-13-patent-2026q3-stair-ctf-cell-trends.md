---
title: "[NAND Patent Trends] 2026-Q3 Global 5-Camp NAND Patent Anomalies: Dominant #1 Stair and Consecutive All-Time Highs in CTF/Cell"
description: "Quantitative breakdown of 194 first-published 2026-Q3 3D NAND patent families across 5 camps (4,157 cumulative over 19 quarters), highlighting #1 Stair, record-high CTF/Cell (12.9%), and schematic analyses of Kioxia ONO thickness control, SK hynix split cells, and Samsung nanodot CTL."
pubDate: 2026-12-13T18:20:00+09:00
category: "Patents"
source: "EPO OPS 19-Quarter Patent Census (2022-Q1 – 2026-Q3)"
tags: ["3D-NAND", "Patents", "2026-Q3", "Stair", "CTF-Cell", "ONO", "Split-Cell", "Nanoparticle-CTL", "Samsung", "SK-hynix", "Kioxia", "Micron", "YMTC"]
---

> **Data Source, Methodology & Classification Notice**  
> This report is based on **4,157 INPADOC first-published 3D NAND patent families** (including **194 families in `2026-Q3`**) across the five global NAND camps (`Samsung Electronics`, `SK hynix · Solidigm`, `Micron`, `Kioxia · SanDisk`, and `YMTC`) over **19 quarters (2022-Q1 – 2026-Q3)**, collected via the official EPO OPS API across the KR, US, JP, and CN patent offices after 25-category PI classification and non-NAND noise filtering.  
> **Classification Notice:** Because assigning patents to 25 PI technical categories involves subjective judgment when multiple technologies appear within a single filing, absolute counts in any single quarter or category should not be treated as definitive; instead, these figures should be interpreted by comparing relative share shifts across quarters and camps under a consistent classification baseline.  
> All patent dates in the body and References reflect the actual publication date (`pubDate`) and earliest priority date (`earliestPriorityDate`) of each cited publication number. The structural SVGs embedded in Section 3 are conceptual schematics created from published abstracts and claims (not original patent figures). No unverified mass-production timelines or subjective projections are included.

---

## 1. 2026-Q3 Patent Landscape Overview — Two Quantitative Anomalies

In `2026-Q3` (2026-07-01 – 2026-09-30), the five global NAND camps recorded **194 first-published 3D NAND patent families** (`Kioxia · SanDisk` 68, `Samsung Electronics` 48, `YMTC` 35, `SK hynix · Solidigm` 27, and `Micron` 16). Compared against the 19-quarter time series (`2022-Q1` – `2026-Q3`, 4,157 families total), two primary quantitative anomalies stand out in `2026-Q3`:

1. **`Stair` Holds #1 Across All 19 Quarters:** `Stair` ranked **#1 in all 19 out of 19 quarters (100%)** from `2022-Q1` through `2026-Q3`, maintaining the top position in `2026-Q3` with **33 families (17.0%)**.
2. **`CTF/Cell` Rises for 3 Straight Quarters to Record Share (12.9%):** `CTF/Cell` share climbed from **6.0% (`2025-Q4`, 12 families, #6)** → **8.1% (`2026-Q1`, 20 families, #3)** → **11.9% (`2026-Q2`, 25 families, #2)** → **12.9% (`2026-Q3`, 25 families, #2)**. Across two consecutive quarters (`2026-Q2` and `2026-Q3`), `CTF/Cell` exceeded its previous 19-quarter peak (`2024-Q1` at 11.4%, 31 families) to solidify the #2 rank.

![Stair vs CTF/Cell 19-Quarter Patent Share Trend](/images/2026-12-13-patent-q3-trends/patent2026_q3_stair_ctf_trend.svg)
*Fig 1. Quarterly share (%) of `Stair` (#1 in 19/19 quarters) and `CTF/Cell` (consecutive all-time highs in 2026-Q2 and 2026-Q3) across all 4,157 first-published families from 2022-Q1 to 2026-Q3.*

![2026-Q3 Top 10 PI Technical Categories](/images/2026-12-13-patent-q3-trends/patent2026_q3_top10_bar.svg)
*Fig 2. Top 10 PI technical categories among the 194 first-published `2026-Q3` families. The top 10 categories account for 173 families (89.2%).*

---

## 2. Anomaly 1 — `Stair`, Undisputed #1 Across All 19 Quarters

- **Long-Term Share Range:** Across all 19 quarters from `2022-Q1` through `2026-Q3`, `Stair`'s quarterly share ranged from a low of **12.6% (`2022-Q1`, 40 families)** to a high of **25.9% (`2025-Q4`, 52 families)**, never relinquishing the #1 rank in any quarter.
- **`2026-Q3` Camp Distribution (33 Families · 17.0%):** Activity remained distributed across all five camps: `Kioxia · SanDisk` **11 (33.3%)**, `Samsung Electronics` **10 (30.3%)**, `YMTC` **5 (15.2%)**, `SK hynix · Solidigm` **4 (12.1%)**, and `Micron` **3 (9.1%)**.

---

## 3. Anomaly 2 — `CTF/Cell` Consecutive Surge & Core Technical Focus Across 3 Camps

![CTF/Cell Recent 8-Quarter Share by Camp](/images/2026-12-13-patent-q3-trends/patent2026_q3_ctf_by_company.svg)
*Fig 3. Quarterly share (%) and camp-level family counts for `CTF/Cell` over the recent 8 quarters (`2024-Q4` – `2026-Q3`).*

### Recent 4-Quarter Trajectory & `2026-Q3` Camp Breakdown (25 Families)
- **Recent 4-Quarter Trajectory:** Quarterly share expanded continuously from `2025-Q4` **12 (6.0%)** → `2026-Q1` **20 (8.1%)** (`SK hynix · Solidigm` 9, `Kioxia · SanDisk` 5) → `2026-Q2` **25 (11.9%)** (`SK hynix · Solidigm` 10, `Samsung Electronics` 9) → `2026-Q3` **25 (12.9%)**.
- **`2026-Q3` 5-Camp Composition:** `Kioxia · SanDisk` **10 (40.0%)**, `Samsung Electronics` **6 (24.0%)**, `SK hynix · Solidigm` **5 (20.0%)**, `YMTC` **3 (12.0%)**, and `Micron` **1 (4.0%)**.

| Camp | `2026-Q3` Count (Share) | Core Technical Highlights & Other Included Areas (Per Specifications) |
| :--- | :---: | :--- |
| **`Kioxia · SanDisk`** | **10 (40.0%)** | **Differential ONO / blocking-dielectric thickness control** (2 + 2 IMC ONO design), multi-conductive-pillar cells (3), channel crystallinity control (2), pillar-top structure (1) |
| **`Samsung Electronics`** | **6 (24.0%)** | **Nanoparticle / dot-type charge-storage layer (3)**, multi-stack blocking-layer variation & air-gap cell (2), ion-storage / electrolyte vertical cell (1) |
| **`SK hynix · Solidigm`** | **5 (20.0%)** | **Single-channel-hole split / dual cell structures (3)**, body-contact floating charge discharge (1), gate-interface dual barrier (1) |
| **`YMTC`** | **3 (12.0%)** | Single-crystal semiconductor channel (`CN122421362A`), crystallization-temperature-differential channel (`CN122579613A`), dual-core insulating layer (`CN122438338A`) |
| **`Micron`** | **1 (4.0%)** | Split-pillar cell placing separated semiconductor layers on both sides of a dielectric pillar (`US20260231421A1`) |

### 3-1. `Kioxia · SanDisk` Focus — Differential ONO & Blocking-Dielectric Thickness Control
- **ONO Thickness Inversely Linked to Continuous Hole-ID Variation (`US20260231419A1`, pub. 2026-08-06 / priority 2025-02-05):** Claims a memory hole penetrating a stack of wiring and insulating layers whose inner diameter varies continuously in the stacking direction, where at least one of the blocking, charge-storage, or tunnel insulating films is formed thinner at larger hole-ID positions and thicker at smaller hole-ID positions.
- **Differential First-Insulator Thickness Across WL Center vs. End (`US20260282368A1`, pub. 2026-09-17 / priority 2025-03-17):** Discloses first, second, and third insulating layers and a semiconductor layer sequentially arranged laterally from the end face of a word line having center and end portions in cross section; the first insulating (blocking) layer has different thicknesses at the WL end vs. center portion, while the second/third insulating layers and semiconductor layer maintain straight vertical sidewalls.
- **In-Memory Computing (IMC) ONO Thickness Designs (`US20260221208A1` · `US20260229301A1`):** Two additional cell patents published in `2026-Q3` design the insulating core diameter and total ONO thickness within a memory hole to achieve steep subthreshold swing and reduced $I_{\text{cell}}$ variation.

![Kioxia SanDisk Differential ONO and Blocking-Dielectric Thickness Schematic](/images/2026-12-13-patent-q3-trends/patent2026_q3_kioxia_ono_thickness.svg)
*Fig 4. Conceptual schematic of `Kioxia · SanDisk`'s differential ONO and blocking-dielectric thickness control (based on `US20260231419A1` and `US20260282368A1` published abstracts/claims; not an original patent figure).*

### 3-2. `SK hynix · Solidigm` Focus — Single-Channel-Hole Split / Dual Cell Structures
- **Minor-Axis Protruding Insulating Core Dual Cell (`CN122555159A`, pub. 2026-08-11 / priority 2025-02-11):** An insulating core inside a stacked gate line has a major axis and minor axis with protruding portions extending from both sides of the minor axis to bisect a single hole, separating a first memory cell (first channel + first memory pattern) from a second memory cell (second channel + second memory pattern).
- **Channel Etch Split Between Dual Barrier Patterns (`US20260239647A1`, pub. 2026-08-13 / priority 2025-02-13):** Discloses sequentially forming horizontally spaced first and second data-storage patterns, an inner channel layer, and spaced first and second barrier patterns inside a channel opening, then removing a portion of the channel layer between the two barrier patterns to physically separate first and second channel patterns.
- **Multi-Directional Convex Memory-Layer Split Cell (`US20260206222A1`, pub. 2026-07-16 / priority 2025-01-15):** Places an insulating core inside a memory layer containing multi-directional first convex portions linked by a connecting portion, with a channel pattern, first protection pattern, and second protection pattern formed sequentially between each convex portion and the insulating core. *(In the same quarter, `Micron` also published `Split Pillar` patent `US20260231421A1` placing separated first and second semiconductor materials on opposite sides of a third dielectric pillar.)*

![SK hynix Solidigm Single-Hole Split Cell Conceptual Schematic](/images/2026-12-13-patent-q3-trends/patent2026_q3_skhynix_split_cell.svg)
*Fig 5. Conceptual schematic of `SK hynix · Solidigm`'s single-channel-hole split/dual cell structures (based on `CN122555159A`, `US20260239647A1`, and `US20260206222A1` published abstracts/claims; not an original patent figure).*

### 3-3. `Samsung Electronics` Focus — Nanoparticle & Dot-Type Charge-Storage Layers (CTL)
- **Core-Shell Dielectric Nanostructures in High-Bandgap Amorphous Matrix (`US20260214911A1`, pub. 2026-07-23 / priority 2025-01-23):** Configures the charge-storage layer between an alternating gate-electrode/spacer stack and a channel layer as a matrix containing discontinuously distributed nanostructures. Each nanostructure comprises a first-dielectric core and a different second-dielectric shell, while the matrix is an amorphous third dielectric having a larger bandgap than the first dielectric.
- **Dispersed Nanoparticles in Supporting Matrix (`US20260255607A1`, pub. 2026-08-27 / priority 2025-02-24):** Discloses a channel hole penetrating a gate stack with a charge-trapping layer, charge-tunneling layer, and channel layer sequentially disposed, where the charge-trapping layer comprises nanoparticles and a supporting matrix.
- **Mutually Spaced Charge-Storage Particles (`CN122421356A`, pub. 2026-07-17 / priority 2025-01-17):** Places a plurality of mutually spaced charge-storage particles between the charge-blocking layer and charge-tunneling layer inside a channel hole, implementing particle/dot-level charge storage distinct from physical cell-to-cell trap-cut structures.

![Samsung Electronics Nanoparticle and Dot-Type CTL Conceptual Schematic](/images/2026-12-13-patent-q3-trends/patent2026_q3_samsung_nanodot_ctl.svg)
*Fig 6. Conceptual schematic of `Samsung Electronics`'s nanoparticle and dot-type charge-storage layer structures (based on `US20260214911A1`, `US20260255607A1`, and `CN122421356A` published abstracts/claims; not an original patent figure).*

---

## 4. Summary (Fact Recap)

1. **Undisputed #1 `Stair`:** `Stair` ranked #1 in all 19 quarters (19/19) from `2022-Q1` through `2026-Q3`, leading `2026-Q3` with 33 families (17.0%).
2. **Consecutive Record Share in `CTF/Cell`:** `CTF/Cell` rose from `2025-Q4` 6.0% (12) → `2026-Q1` 8.1% (20) → `2026-Q2` 11.9% (25) → `2026-Q3` 12.9% (25), holding #2 and setting consecutive 19-quarter highs.
3. **`2026-Q3` `CTF/Cell` Camp Focuses:** `Kioxia · SanDisk` concentrated on **differential ONO and blocking-dielectric thickness control** by hole ID and WL cross-section; `SK hynix · Solidigm` focused on **single-channel-hole split/dual cells** using protruding cores and dual-barrier etching; and `Samsung Electronics` disclosed **nanoparticle and dot-type charge-storage layers** using core-shell nanostructures and particles dispersed in high-bandgap matrices.

---

## References (Key `2026-Q3` `CTF/Cell` Patent Filings)

- **Primary Statistical Archive:** `sources/patents/2022-Q1-patent-full.json` – `sources/patents/2026-Q3-patent-full.json` (19 quarters, 4,157 families; `2026-Q3` 194 families)
- **`Kioxia · SanDisk` (Differential ONO Thickness & IMC ONO Design):**
  - `US20260231419A1` (2026-08-06) — [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20260231419) · [Google Patents](https://patents.google.com/patent/US20260231419A1/en)
  - `US20260282368A1` (2026-09-17) — [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20260282368) · [Google Patents](https://patents.google.com/patent/US20260282368A1/en)
  - `US20260221208A1` (2026-07-30) — [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20260221208) · [Google Patents](https://patents.google.com/patent/US20260221208A1/en)
  - `US20260229301A1` (2026-08-06) — [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20260229301) · [Google Patents](https://patents.google.com/patent/US20260229301A1/en)
- **`SK hynix · Solidigm` (Single-Hole Split / Dual Cells):**
  - `CN122555159A` (2026-08-11) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DCN122555159A) · [Google Patents](https://patents.google.com/patent/CN122555159A/en)
  - `US20260239647A1` (2026-08-13) — [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20260239647) · [Google Patents](https://patents.google.com/patent/US20260239647A1/en)
  - `US20260206222A1` (2026-07-16) — [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20260206222) · [Google Patents](https://patents.google.com/patent/US20260206222A1/en)
- **`Samsung Electronics` (Nanoparticle & Dot-Type CTL):**
  - `US20260214911A1` (2026-07-23) — [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20260214911) · [Google Patents](https://patents.google.com/patent/US20260214911A1/en)
  - `US20260255607A1` (2026-08-27) — [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20260255607) · [Google Patents](https://patents.google.com/patent/US20260255607A1/en)
  - `CN122421356A` (2026-07-17) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DCN122421356A) · [Google Patents](https://patents.google.com/patent/CN122421356A/en)
- **`Micron` · `YMTC` (Additional Cited Filings):**
  - `US20260231421A1` (Micron, 2026-08-06) — [USPTO PDF](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20260231421) · [Google Patents](https://patents.google.com/patent/US20260231421A1/en)
  - `CN122421362A` (YMTC, 2026-07-17) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DCN122421362A) · [Google Patents](https://patents.google.com/patent/CN122421362A/en)
  - `CN122579613A` (YMTC, 2026-08-14) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DCN122579613A) · [Google Patents](https://patents.google.com/patent/CN122579613A/en)
  - `CN122438338A` (YMTC, 2026-07-21) — [Espacenet](https://worldwide.espacenet.com/patent/search?q=pn%3DCN122438338A) · [Google Patents](https://patents.google.com/patent/CN122438338A/en)
