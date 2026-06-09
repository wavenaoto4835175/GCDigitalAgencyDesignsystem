# Dashboard UI Kit — デジタル庁

## Overview
This UI kit replicates the デジタル庁 (Digital Agency of Japan) **ダッシュボードデザイン** style.
Based on the Dashboard Design Practitioner Guide (March 2026).

## Design Decisions
- **Palette**: Blue (default) — `#0017C1` highlight, `#F8F8FB` background
- **Font**: Noto Sans JP + Noto Sans Mono for data values
- **Grid**: 16px gutter, flexible 2–4 column card grid
- **Cards**: white surface, 1px `#E0E0E4` border, `border-radius: 8px`
- **Chart colors**: Blue scale + Yellow accent for comparison

## Components
| File | Description |
|------|-------------|
| `index.html` | Full interactive dashboard prototype |
| `Header.jsx` | Top navigation bar with logo, nav links, user avatar |
| `Sidebar.jsx` | Left nav panel with active states |
| `KPICard.jsx` | Metric card with value, label, delta indicator |
| `Chart.jsx` | Bar chart + line chart (CSS/SVG based) |
| `FilterBar.jsx` | Date range + filter chips bar |

## Usage
Open `index.html` directly in a browser. The dashboard is a static prototype
with toggle-able sidebar, interactive filter chips, and simulated chart data.
