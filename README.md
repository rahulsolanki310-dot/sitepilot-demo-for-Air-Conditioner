# SitePilot demo (proof of work for Upwork job ~022126253093243793352)

Phone-first web app / PWA: job details -> site photo -> photo scan -> indoor-unit placement + pipe route overlay -> materials takeoff with stated assumptions -> branded quote PDF.

- `index.html` + `vendor/jspdf.umd.min.js` + `manifest.webmanifest` + `sw.js` + `icon.svg` + `sample-room.jpg`: PWA version (serve over HTTP/HTTPS; installable, works offline once loaded).
- `sitepilot-demo-standalone.html`: same app in one file (jsPDF + sample photo inlined) — open directly on a phone or desktop.
- Run locally: `python3 -m http.server 8765` in this folder, open http://localhost:8765/

## Honesty notes
- **No AI model is called.** Photo analysis is an on-device heuristic (brightness/blue-ratio scan for glazing, horizontal-edge scan for ceiling/floor lines) behind a `VisionProvider` interface (`analyse(canvas) -> {window, ceilingY, floorY, confidence, notes}`). A production vision model plugs into the same interface through a server endpoint (`/api/analyse`) so API keys never ship in the app.
- Placement is a scored rule engine: 150 mm below ceiling, 300 mm side clearance, penalties for over-window and marked obstructions, preference for central throw, shortest pipe run.
- Sizing is a W/m² rule of thumb x insulation x solar factors -> next standard size (2.0/2.5/3.5/5.0/7.1 kW). Screening only.
- Pipe sizes, 7.5 m pre-charge, 20 g/m top-up are typical R32 values; replace per model.
- Photo scale assumes the photo frames the full wall width the engineer types in.
- Prices are illustrative placeholders.
- `sample-room.jpg` is a procedurally drawn test image (Python/PIL), not a real site photo.
