
# Plan: Property Tax Intelligence Platform — GMC Pitch Deck (.pptx)

Deliver a professionally designed PowerPoint deck positioning the platform as a **revenue assurance system** for Guwahati / Greater Municipal Corporation (GMC).

## Deliverable
- A single `.pptx` file in `/mnt/documents/GMC_Property_Tax_Intelligence_Platform.pptx`
- Built with `pptxgenjs` at 1920×1080 widescreen, government-friendly visual style (deep navy + emerald + gold accents — conveys trust + revenue)
- Mix of title slides, stat callouts, module breakdowns, architecture diagrams, workflow flows, tables, and roadmap timelines (no plain text-only slides)

## Deck Structure (~28–32 slides)

**Section 1 — Opening & Strategic Case (4)**
1. Cover — Property Tax Intelligence Platform for GMC
2. Executive Summary (3 stat callouts: leakage %, recoverable revenue, properties at risk)
3. Problem Statement — 7 pain points GMC faces today
4. Business Case — why revenue software gets fast-tracked

**Section 2 — Product Vision (3)**
5. Product Vision & Positioning (Revenue Assurance, not digitization)
6. Key Questions the Platform Answers
7. Value Proposition — Platform pays for itself

**Section 3 — Core Modules (7, one per module + intro)**
8. Six-Module Architecture Overview
9. Module 1 — GIS-Based Property Mapping
10. Module 2 — AI Duplicate & Mismatch Detection
11. Module 3 — Automated Tax Estimation Engine
12. Module 4 — Field Verification Mobile App
13. Module 5 — Digital Payment Integration
14. Module 6 — Revenue Intelligence Dashboard

**Section 4 — Users & Workflows (3)**
15. User Roles & Permissions (table)
16. End-to-End Workflow (Discover → Verify → Assess → Collect → Monitor)
17. Field Verification Workflow detail

**Section 5 — Technical Blueprint (5)**
18. System Architecture (layered diagram)
19. Data Architecture & Sources
20. AI/ML Logic — duplicate & anomaly detection
21. Tax Estimation Logic (inputs → engine → outputs)
22. Integrations & Security/Privacy

**Section 6 — Delivery & Impact (6)**
23. MVP Scope (3 months)
24. Implementation Roadmap (Phase 1–4 timeline)
25. Future Expansion
26. Revenue Impact Framework (formula + scenario table: conservative / base / aggressive)
27. Success Metrics & KPIs
28. Risks & Mitigation (table)

**Section 7 — Close (2–3)**
29. Recommended Technology Stack
30. Why GMC, Why Now
31. Next Steps / Call to Action

## Design System
- Palette: Navy `#0F1B3D`, Emerald `#0D7A5F`, Gold `#C9A84C`, Cream `#F5F0E0`, Slate `#1E3A5F`
- Typography: Calibri body, Georgia headings
- Recurring motif: gold rule + colored circle icons
- Sandwich structure: dark navy on opening/section dividers/closing, cream on content
- Every slide has a visual element (icon row, stat block, table, flow diagram, or chart) — no plain bullet slides

## Build Steps
1. Install pptxgenjs (`bun add -g pptxgenjs` or local)
2. Write `/tmp/build_deck.js` with all slide definitions
3. Render to `/mnt/documents/GMC_Property_Tax_Intelligence_Platform.pptx`
4. **QA**: Convert to PDF via LibreOffice → `pdftoppm` to JPGs → inspect every slide for overflow, overlap, contrast, and placeholder leftovers → iterate fixes until clean
5. Emit `<presentation-artifact>` tag for download

## Out of Scope (this deliverable)
- No interactive web prototype (user chose .pptx)
- No code in the GMC repo — pure artifact generation under `/mnt/documents/`
- No backend / Lovable Cloud changes
