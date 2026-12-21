# Computer Center Website

A liquid-glass promotional & information website for **Computer Center**, led by
**Debalina Mondal (Sneha di)** in Ahiritola, Kolkata. Built strictly on the
frontend with **HTML, CSS, JavaScript, React, Redux Toolkit, Lucide Icons, and
Vite** (`vite-plugin-singlefile`). There is no backend: everything runs locally
in the browser.

Made with ❤️ by Abhishek · Promoted & Upgraded by Anubhav (`https://github.com/Anubhav2321`).

## Features

- **Liquid Glass UI & Custom Favicon**: Multi-layered frosted obsidian surfaces,
  specular highlights, custom inline SVG code-emblem favicon, kinetic highlight
  ticker, and smooth scroll-reveal motion
- **2026 Class Toppers Showcase**: Interactive merit filters (`All 16`,
  `95%+ Distinction`, `90%+ Merit`) highlighting real 2026 results (`98.3%` top
  score) plus one-click poster view in the lightbox
- **Interactive Student Concept Lab & Batch Matcher**: Live 8-bit Binary
  Switchboard, Live SQL Query Lab against 2026 toppers, Commerce Spreadsheet
  Formula preview, and a 10-second batch recommendation tool
- **Mentor Profile & Photo Gallery**: Teacher spotlight for Debalina Mondal
  (Sneha di), classroom & celebration gallery, and enhanced lightbox with
  thumbnail strip and keyboard navigation (`Esc`, `←`, `→`)
- **Quick Admission Inquiry & Live Map**: Frontend-only WhatsApp message
  composer, one-click clipboard copy for inquiry text, phone, and address, FAQ
  accordion, mobile quick dock, and live embedded Google Map with Street /
  Satellite toggle

## Redux state

| Slice     | What it holds                                                      |
|-----------|--------------------------------------------------------------------|
| `quotes`  | current quote index, auto-rotate pause flag                        |
| `gallery` | active photo index open in the lightbox                            |
| `ui`      | mobile menu state, active course track, topper filter, FAQ state   |

## Requirements

- Node.js 18 or newer (https://nodejs.org)

## Run locally or build single-file HTML

```bash
npm install
npm run dev      # Local dev server
npm run build    # Single-file bundle at dist/index.html
```

After `npm run build`, the entire site (code, styles, icons, and photos) is
bundled into **`dist/index.html`**.
