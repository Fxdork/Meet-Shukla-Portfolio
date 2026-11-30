# Meet Rajeshbhai Shukla — Swiss-Grid Portfolio Website

A Bar Council of India (Rule 36) and UPL-compliant portfolio website styled with an editorial Swiss-grid aesthetic (`Host Grotesk` + `IBM Plex Mono`, alternating `#0e0e0e` dark / `#e0e0e0` light bands, persistent 4-column grid rails, and `+` intersection crosshairs).

## Files
- `index.html` — Single-page portfolio featuring:
  - **BCI Rule 36 & UPL Regulatory Bar + Modal**
  - **Hero & Metadata Strip** with `+` corner crosshair badge and optional portrait slot (`assets/portrait.jpg`, falling back gracefully to an architectural `MS` frame)
  - **About, Metrics & Filterable/Expandable Experience & Education Timeline** (Geo Dynamics Ltd., Concept Culture, Chambers of Adv. S. H. Trivedi, SPAF NGO, Global Fellowships, AIBE 2025, and all 5 degrees)
  - **01/–05/ Numbered Practice Area Rows** (Panel Advocacy/Banking/IBC, Litigation & Drafting, Commercial Contracts & India-Entry, Non-Advisory Remote Contract Ops/LPO, and ESG/CSR)
  - **Interactive Capability Matrix** (51 searchable/filterable resume skills + Skill Context Inspector)
  - **01/–04/ Strategic Approach & Cross-Border Scope Finder**
  - **Research Cards & Interactive FAQ Accordion** (`+` / `×`)
  - **Contact, Calendly Booking & Live-Preview Scope Inquiry Drafter**
  - **Elevated Footer with Oversized `MEET SHUKLA` Wordmark**
- `styles.css` — Swiss-grid layout, 4-column structural grid overlay, sharp `0px` edges, and responsive breakpoints.
- `script.js` — Competency search/inspector, timeline filters & accordions, scope matcher, FAQ accordion, scrollspy, live email preview, and modal controls.

## Adding Your Portrait & YouTube Link
1. **Portrait Photo:** Place a portrait photo at `C:\Users\HP\.gemini\antigravity\scratch\meet-shukla-portfolio\assets\portrait.jpg` and it will appear automatically in grayscale architectural framing inside the hero card.
2. **YouTube Link:** Share your *"Adv. Meet Shukla"* YouTube URL to link the `#insights` card and footer directly.

## Preview Locally
```powershell
cd C:\Users\HP\.gemini\antigravity\scratch\meet-shukla-portfolio
python -m http.server 8080
```
Then visit `http://localhost:8080`.
