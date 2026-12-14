# LiveAuction — Online Bidding & Live Auction Portal

**Task ID:** `WD-AUC-004`  
**Organization:** Data Alcott Systems  
**Stack:** HTML5, CSS3, Vanilla JavaScript (ES6+), Font Awesome 6.5, LocalStorage  

## Overview

LiveAuction is a single-page frontend web application simulating real-time online bidding and auction management with a red-and-white design system, dark mode support, responsive navigation, and browser LocalStorage persistence.

## Project Structure

```text
Live Auction Portal/
├── index.html
├── style.css
├── script.js
├── README.md
├── project-report.md
├── assets/
│   ├── icons/
│   │   └── favicon.svg
│   └── images/
│       ├── antique-vase.svg
│       ├── classic-car.svg
│       ├── diamond-ring.svg
│       ├── luxury-watch.svg
│       ├── original-artwork.svg
│       └── vintage-camera.svg
└── screenshots/
```

## Implemented Modules (9 Views)

1. **Dashboard** — Live KPI counters, featured active auctions, and real-time bidding activity feed.
2. **Live Auction Room** — Search and category/status filtering, live countdown timers, quick-bid increments (`+₹500`, `+₹1,000`, `+₹5,000`), custom bid validation, bid history modal, and toggleable simulated auto-bidders.
3. **Auction Schedule** — Status tabs (`All`, `Live Now`, `Upcoming`, `Completed`), search filtering, and reminder notifications.
4. **Bidder Registration & Account** — Full form validation (name, email, 10-digit phone), simulated login by email, one-click demo account switching, and sign-out.
5. **My Bids** — Personal bid KPIs, status filters (`Winning`, `Outbid`, `Won`, `Lost`), and quick re-bid links.
6. **Live Chat** — Multi-room chat selector (General Lounge + per-lot rooms), quick message chips, and simulated participant activity.
7. **Notifications** — Unread badge sync, category filters (`Outbid`, `Winning`, `System`), per-item read toggle, mark all read, and clear all.
8. **Admin Panel** — Create new auction lots, Start/Stop auctions, Extend countdowns (`+5m`), Announce winners, Delete lots with confirmation dialog, and Reset demo data.
9. **Reports & Analytics** — Valuation metrics, visual bar chart, category breakdown, performance table, and RFC 4180 CSV export.

## Running Locally

1. Open the project folder in VS Code.
2. Launch `index.html` with **Live Server** or serve the folder locally:
   ```powershell
   npx serve .
   ```
3. Open the served URL in your browser (or deploy directly as a static site to Netlify / GitHub Pages).

## Limitations (Frontend-Only Simulation)

This application runs entirely in the browser using `localStorage` and JavaScript timers. It does not synchronize bids across separate devices or users; a production auction platform requires a backend server and WebSocket/database validation.
