---
title: "Welcome: Scope, Methodology & 3D NAND Process Integration Reference"
description: "Editorial scope and technical rendering benchmark verifying KaTeX device physics equations, process trade-off tables, code blocks, and lossless inline SVG cross-sections."
pubDate: 2026-12-04
topic: "Architecture"
conference: "Editorial & Benchmark"
tags: ["3D-NAND", "Process-Integration", "Methodology"]
---

## 1. Editorial Scope

**NAND PI Notes** publishes independent engineering analyses of publicly available semiconductor conference proceedings (IEEE IEDM, VLSI Symposium, IMW, IRPS) and open patent disclosures. Every note focuses on the coupling between **unit-process constraints** (HAR etch, ALD step coverage, thermal budget, stress) and **electrical device behavior** ($V_{th}$ window, cell current, retention, and disturb).

---

## 2. Cylindrical 3D NAND Electrostatics (KaTeX Verification)

In a gate-all-around (GAA) vertical 3D NAND charge-trap (CT) cell, radial curvature concentrates the electric field $E_{ox}$ at the tunnel oxide interface compared with a planar stack. For a cylindrical tunnel oxide spanning inner channel radius $r_{ch}$ to charge-trap interface $r_{t}$, the radial field enhancement satisfies:

$$
E_{ox}(r) = \frac{V_{ox}}{r \ln\!\left(\frac{r_{eff}}{r_{ch}}\right)}
$$

where $V_{ox}$ is the potential drop across the effective dielectric stack and $r_{eff}$ denotes the effective outer gate radius weighted by the dielectric permittivity ratios of the ONO + high-$k$ blocking stack.

When trapped charge sheet density $Q_{trap}$ (per unit area at radius $r_t$) is injected into the $\mathrm{Si_3N_4}$ charge-trap layer, the resulting threshold voltage shift $\Delta V_{th}$ is governed by the cylindrical blocking-oxide capacitance $C_{box}$:

$$
\Delta V_{th} = -\frac{Q_{trap}}{C_{box}} = -\frac{Q_{trap}\, r_t}{\varepsilon_0 \varepsilon_{box}} \ln\!\left(\frac{r_{gate}}{r_t}\right)
$$

Tightening the channel hole radius $r_{ch}$ boosts the tunnel-oxide field $E_{ox}(r_{ch})$ during program/erase, enabling faster ISPP slopes while simultaneously increasing sensitivity to HAR etch CD taper along the vertical string.

---

## 3. Process Integration Trade-Off Matrix (Table Verification)

| Scaling Lever | Primary Target Metric | Key Process Bottleneck | Reliability / Device Side-Effect |
| :--- | :--- | :--- | :--- |
| **Vertical Layer Stacking** (300L &rarr; 400L+) | Bit density ($\mathrm{Gb/mm^2}$) | Cryo-HAR etch profile bow &amp; twist; multi-deck alignment | $V_{th}$ spread between top/bottom decks |
| **Z-Pitch Reduction** (WL/Oxide thinning) | Stack height &amp; etch aspect ratio | Replacement metal gate (RMG) gap-fill voids | Increased WL-to-WL capacitive coupling &amp; $E_{ox}$ fringing |
| **Mo Wordline Adoption** (W &rarr; Mo) | Lower WL RC delay | Fluorine-free ALD precursor nucleation &amp; grain size | Barrier-less integration vs. blocking oxide reliability |
| **Oxide-Channel / Macaroni Scaling** | Higher $I_{cell}$ &amp; lower RTN | Poly-Si grain boundary trap density vs. MILC thermal budget | Random telegraph noise (RTN) &amp; string current degradation |
| **Wafer-to-Wafer Hybrid Bonding** | Peripheral area &amp; I/O speed | Cu pad dishing, CMP uniformity, bond overlay | Independent thermal budgets for array vs. CMOS periphery |

---

## 4. Inline SVG Cross-Section Verification

The schematic below verifies lossless vector rendering of a single 3D NAND vertical channel hole intersecting alternating wordline (WL) metal layers and inter-layer dielectric (ILD) spacers:

<figure class="svg-figure">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 310" width="680" height="310" role="img" aria-label="3D NAND Vertical Channel Cross-Section">
    <defs>
      <linearGradient id="wlMetal" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.88" />
        <stop offset="100%" stop-color="#0284c7" stop-opacity="0.95" />
      </linearGradient>
      <linearGradient id="ildOxide" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#334155" stop-opacity="0.65" />
        <stop offset="100%" stop-color="#475569" stop-opacity="0.55" />
      </linearGradient>
    </defs>

    <!-- Background Frame -->
    <rect x="0" y="0" width="680" height="310" rx="10" fill="#0f172a" />

    <!-- Left & Right ILD Oxide Layers -->
    <g fill="url(#ildOxide)" stroke="#475569" stroke-width="1">
      <rect x="40" y="34" width="188" height="28" />
      <rect x="332" y="34" width="188" height="28" />
      <rect x="40" y="96" width="191" height="28" />
      <rect x="329" y="96" width="191" height="28" />
      <rect x="40" y="158" width="194" height="28" />
      <rect x="326" y="158" width="194" height="28" />
      <rect x="40" y="220" width="197" height="28" />
      <rect x="323" y="220" width="197" height="28" />
    </g>

    <!-- Left & Right Wordline Metal Layers (W / Mo) -->
    <g fill="url(#wlMetal)" stroke="#7dd3fc" stroke-width="1">
      <rect x="40" y="62" width="190" height="34" rx="2" />
      <rect x="330" y="62" width="190" height="34" rx="2" />
      <rect x="40" y="124" width="193" height="34" rx="2" />
      <rect x="327" y="124" width="193" height="34" rx="2" />
      <rect x="40" y="186" width="196" height="34" rx="2" />
      <rect x="324" y="186" width="196" height="34" rx="2" />
    </g>

    <!-- Vertical Channel Hole Concentric Layers (HAR Taper) -->
    <!-- Blocking Oxide + Al2O3 -->
    <polygon points="228,24 332,24 322,262 238,262" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5" />
    <!-- Charge Trap SiN -->
    <polygon points="239,24 321,24 313,262 247,262" fill="#f59e0b" fill-opacity="0.32" stroke="#fbbf24" stroke-width="1.3" />
    <!-- Tunnel Oxide -->
    <polygon points="249,24 311,24 304,262 256,262" fill="#0f172a" stroke="#cbd5e1" stroke-width="1" />
    <!-- Poly-Si Macaroni Channel -->
    <polygon points="256,24 304,24 298,262 262,262" fill="#22d3ee" fill-opacity="0.38" stroke="#22d3ee" stroke-width="1.3" />
    <!-- Core Filler Oxide -->
    <polygon points="268,24 292,24 288,262 272,262" fill="#e2e8f0" fill-opacity="0.88" />

    <!-- Labels (Left Stack) -->
    <g font-family="JetBrains Mono, monospace" font-size="11" fill="#e2e8f0">
      <text x="52" y="83" fill="#0f172a" font-weight="700">WL n+1 (W / Mo)</text>
      <text x="52" y="145" fill="#0f172a" font-weight="700">WL n   (Selected)</text>
      <text x="52" y="207" fill="#0f172a" font-weight="700">WL n-1 (W / Mo)</text>
      <text x="52" y="52" fill="#cbd5e1">ILD SiO₂ Spacer</text>
    </g>

    <!-- Callout Legend (Right Side) -->
    <g font-family="JetBrains Mono, monospace" font-size="11" fill="#cbd5e1">
      <rect x="540" y="42" width="12" height="12" rx="2" fill="#38bdf8" />
      <text x="558" y="52">Wordline Gate</text>

      <rect x="540" y="68" width="12" height="12" rx="2" fill="#475569" />
      <text x="558" y="78">ILD Oxide</text>

      <rect x="540" y="94" width="12" height="12" rx="2" fill="#f59e0b" fill-opacity="0.6" stroke="#fbbf24" />
      <text x="558" y="104">CT Si₃N₄</text>

      <rect x="540" y="120" width="12" height="12" rx="2" fill="#22d3ee" fill-opacity="0.55" stroke="#22d3ee" />
      <text x="558" y="130">Poly-Si Channel</text>

      <rect x="540" y="146" width="12" height="12" rx="2" fill="#e2e8f0" />
      <text x="558" y="156">Core Oxide</text>

      <!-- Taper Indicator -->
      <line x1="238" y1="278" x2="322" y2="278" stroke="#38bdf8" stroke-width="1.2" />
      <text x="242" y="294" fill="#38bdf8" font-size="10.5">HAR CD Taper (r_ch)</text>
    </g>
  </svg>
  <figcaption class="svg-caption">
    Fig. 1 &mdash; Schematic cross-section of a vertical GAA 3D NAND channel hole showing concentric ONO charge-trap stack, macaroni Poly-Si channel, and stacked WL/ILD tiers.
  </figcaption>
</figure>

---

## 5. Analytical Script Snippet (Code Highlighting Verification)

```python
import math

def cylindrical_eox_enhancement(r_ch_nm: float, t_ox_nm: float) -> float:
    """Ratio of cylindrical inner-wall E_ox to planar E_ox for identical V_ox."""
    r_outer = r_ch_nm + t_ox_nm
    return (t_ox_nm / r_ch_nm) / math.log(r_outer / r_ch_nm)

for r_ch in (35.0, 45.0, 55.0):
    ratio = cylindrical_eox_enhancement(r_ch, t_ox_nm=5.0)
    print(f"r_ch={r_ch:4.1f} nm -> E_ox(cyl)/E_ox(planar) = {ratio:.3f}x")
```

Toggle the sun/moon icon in the top navigation bar to verify dark/light contrast across equations, tables, code blocks, and inline diagrams.
