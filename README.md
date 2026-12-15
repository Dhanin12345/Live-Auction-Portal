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
│       ├── antique-vase.jpg
│       ├── classic-car.jpg
│       ├── diamond-ring.jpg
│       ├── luxury-watch.jpg
│       ├── original-artwork.jpg
│       ├── vintage-camera.jpg
│       ├── vintage-guitar.jpg
│       └── vintage-turntable.jpg
└── screenshots/
```

## Implemented Modules (10 Pages)

1. **Live Dashboard** (`#dashboard`) — Live KPI counters, featured active auctions, and real-time bidding activity feed.
2. **Live Auction Room** (`#live-auction`) — Search, category/status/watchlist filtering, smart sorting (`Ending Soonest`, `Price`, `Most Bids`), live countdown timers, quick-bid increments (`+₹500`, `+₹1,000`, `+₹5,000`), Watchlist heart toggle, custom bid validation, bid history modal, and toggleable simulated auto-bidders.
3. **Auction Schedule** (`#schedule`) — Status tabs (`All`, `Live Now`, `Upcoming`, `Completed`), search filtering, and reminder notifications.
4. **Bidder Registration** (`#register-bidder`) — New bidder registration with form validation (name, email, 10-digit phone) and registered bidder directory.
5. **Bidder Dashboard** (`#bidder-dashboard`) — Personal KPIs (`My Total Bids`, `Won Auctions`, `Active Leading`, `Notifications`), winning/leading cards, saved Watchlist, recent alerts, and filterable bid history table.
6. **Live Chat** (`#chat`) — Multi-room chat selector (General Lounge, per-lot rooms, and AI Auction Assistant), quick message chips, and floating AI Chat widget.
7. **Live Notifications** (`#notifications`) — Unread badge sync, category filters (`Outbid`, `Winning`, `System`), per-item read toggle, mark all read, and clear all.
8. **Admin Panel** (`#admin`) — Create and edit auction lots with custom image upload/URL, lot search filter, Start/Stop/Restart auctions, Extend countdowns (`+5m`), Announce winners, Delete lots, and Reset demo data.
9. **Reports** (`#reports`) — Valuation metrics, visual bar chart, category breakdown, performance table, RFC 4180 CSV export, and JSON backup export.
10. **Login / Register** (`#login`) — Dedicated account login, demo quick-switch accounts, registration form, and logout.

## Bonus Features

- **Saved Watchlist:** Bookmark any auction card (`♥`), filter Live Auction Room by Watchlist, and manage saved lots in Bidder Dashboard.
- **Smart Auction Sorting:** Sort by Featured, Ending Soonest, Price (Low–High / High–Low), or Most Bids.
- **AI Auction Assistant:** Conversational assistant inside Live Chat and floating bottom-right drawer with one-click bid confirmation (`₹`/`$`).
- **JSON & CSV Exports + Admin Search:** Quick lot filtering in Admin Panel and dual CSV/JSON report downloads.

## Running Locally

1. Open the project folder in VS Code.
2. Launch `index.html` with **Live Server**, or start the built-in zero-dependency local server (recommended — avoids `npx serve` update/clipboard errors):
   ```powershell
   npm start
   ```
   *(Or run `node server.js` directly, or `npx serve . --no-clipboard`.)*
3. Open `http://127.0.0.1:4173` in your browser (or deploy directly as a static site to Netlify / GitHub Pages).

## Limitations (Frontend-Only Simulation)

This application runs entirely in the browser using `localStorage` and JavaScript timers. It does not synchronize bids across separate devices or users; a production auction platform requires a backend server and WebSocket/database validation.
