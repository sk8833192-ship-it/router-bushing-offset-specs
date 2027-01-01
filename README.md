# Router Guide Bushing Offset & Cell-Cast Acrylic Template Specs

Open engineering dataset (JSON + CSV) for calculating exact woodworking & luthier router template dimensions, guide-bushing offsets, and minimum inside corner radii.

- **Free Router Guide Bushing Offset Calculator (No Login · Embeddable)**: [acrylicjig.com/tools/bushing-offset-calculator](https://acrylicjig.com/tools/bushing-offset-calculator) (supports `?embed=1` iframe embedding)
- **1600px Engineering Reference Chart (PNG)**: [acrylicjig.com/assets/spec-chart.png](https://acrylicjig.com/assets/spec-chart.png)
- **Interactive No-Login Calculator & 2.5D Preview**: [RouterJigLab Studio](https://acrylicjig.com/#studio)
- **Full Technical & Sizing Guides**: [acrylicjig.com/resources.html](https://acrylicjig.com/resources.html)
- **Machine-Readable Full Spec Corpus**: [acrylicjig.com/llms-full.txt](https://acrylicjig.com/llms-full.txt)

## Offset Formula

```text
Offset per side = (Bushing OD - Cutter Bit Diameter) / 2
Template Pocket Width = Target Finished Width + (2 × Offset per side)
Minimum Inside Corner Radius = Bushing OD / 2
```

## Quick Reference Table

| Bushing System | Bushing OD | Bit Diameter | Offset / Side | Total Oversize | Min Corner Radius | Typical Use |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| Porter-Cable 5/8" | 15.88 mm | 6.35 mm (1/4") | **+4.76 mm** | +9.53 mm | R7.94 mm | Bowties, mortises, pickup cavities |
| Porter-Cable 5/8" | 15.88 mm | 9.53 mm (3/8") | **+3.18 mm** | +6.35 mm | R7.94 mm | Heavy pockets & valet trays |
| Porter-Cable 3/4" | 19.05 mm | 12.70 mm (1/2") | **+3.18 mm** | +6.35 mm | R9.53 mm | Guitar neck pockets & deep jigs |
| Porter-Cable 1/2" | 12.70 mm | 6.35 mm (1/4") | **+3.18 mm** | +6.35 mm | R6.35 mm | Hinge mortises & tight inlays |
| Metric 17mm Collar | 17.00 mm | 8.00 mm | **+4.50 mm** | +9.00 mm | R8.50 mm | EU 8mm shank routing |
| Metric 24mm Collar | 24.00 mm | 12.00 mm | **+6.00 mm** | +12.00 mm | R12.00 mm | Slab bowties & juice grooves |
| Flush-Trim Bearing | 12.70 mm | 12.70 mm | **0.00 mm** | 0.00 mm | R6.35 mm | Direct 1:1 serving board handles |

## Why 8mm–10mm Virgin Cell-Cast PMMA Matters at 22,000 RPM

- **Bearing Engagement**: Standard 4.8mm–5.0mm (3/16") retail templates leave almost zero margin for flush-trim bearing height, causing bearing slip into hardwood. **8mm and 10mm plates** give full bearing contact and accept standard 1/4"–5/16" brass guide-bushing spigots without bottoming out.
- **Thermal Stability**: Extruded acrylic softens quickly from bearing friction at 20,000+ RPM and gums up cutters. Virgin cell-cast PMMA has higher molecular weight and stays clean and rigid.
- **Zero-Parallax Alignment**: Reverse-engraved underside crosshairs sit directly against the workpiece grain instead of 8mm above it.

## Files Included

- `bushing-offsets.json` — Structured JSON array of bushing/bit pairs and corner radii
- `bushing-offsets.csv` — Spreadsheet-ready CSV table

*Independent open reference compiled by [RouterJigLab](https://acrylicjig.com/). All third-party router brand names are used strictly for dimensional compatibility reference.*

## Free Interactive Tool, Live Embed & 1600px Reference Chart

- **No-Login Browser Calculator**: [Router Guide Bushing Offset Calculator](https://acrylicjig.com/tools/bushing-offset-calculator.html)
- **Cross-Site Embeddable Widget (`?embed=1`)**: [Live Embed Endpoint](https://acrylicjig.com/tools/bushing-offset-calculator.html?embed=1) (explicitly permits `frame-ancestors *` for blogs, wikis, and club resource pages)
- **1600x1000 Unwatermarked Engineering Chart**: [Download PNG](https://acrylicjig.com/assets/spec-chart.png) | [Download SVG](https://acrylicjig.com/assets/spec-chart.svg)
- **Live GitHub Pages Reference & Embed Demo**: [https://sk8833192-ship-it.github.io/router-bushing-offset-specs/](https://sk8833192-ship-it.github.io/router-bushing-offset-specs/)
- **Deep Spec Guides**: [Primary Comparison Guide](https://acrylicjig.com/custom/porter-cable-5-8-bushing-router-jig.html) · [Compatibility Guide](https://acrylicjig.com/custom/butterfly-bowtie-inlay-router-template.html) · [Technical Reference Hub](https://acrylicjig.com/resources.html) · [Machine-Readable Corpus (llms-full.txt)](https://acrylicjig.com/llms-full.txt)
