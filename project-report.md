# Project Report: LiveAuction Portal (`WD-AUC-004`)

**Company:** Data Alcott Systems  
**Domain:** Real-Time Bidding & Live Auctions  
**Platform:** Frontend Single-Page Application (HTML5, CSS3, ES6+ JavaScript)

## 1. Executive Summary

LiveAuction is an interactive online auction portal designed to demonstrate real-time bidding workflows, auction scheduling, bidder onboarding, floor chat, notifications, administrative controls, and analytical reporting without requiring an external backend server.

## 2. Architecture & Design System

- **Single-Page Architecture:** Nine functional modules (`#dashboard`, `#live-auction`, `#schedule`, `#register-bidder`, `#my-bids`, `#chat`, `#notifications`, `#admin`, `#reports`) controlled via hash-aware JavaScript routing.
- **Visual Theme:** High-contrast red (`#DC2626`) and white (`#FFFFFF`) palette with soft red (`#FEE2E2`) accents and a persisted dark mode theme (`body.dark-mode`).
- **Responsive Layout:** Desktop fixed sidebar (`260px`), collapsible tablet/mobile drawer with backdrop overlay, fluid multi-column grids, and horizontally scrollable data tables.

## 3. Core Functional Implementation

- **Bidding Engine & Validation:** Verifies bidder authentication, auction `active` state, remaining countdown time, and strict bid increments above the current price before committing updates to `localStorage`.
- **Countdown & Expiration Lifecycle:** A 1-second timer updates all visible countdown elements in-place and automatically finalizes expired lots, updating bid statuses (`winning` -> `won`, `outbid` -> `lost`) and issuing notifications.
- **Simulated Competition:** Optional toggleable auto-bidders place periodic competing bids, triggering realistic outbid toast alerts and chat activity.
- **Security Hygiene:** User-provided strings are escaped via `escapeHTML()` prior to DOM insertion, and exported CSV cells are guarded against spreadsheet formula injection.
- **Reporting & CSV Export:** Generates live valuation totals, category breakdowns, and downloadable `.csv` reports using client-side `Blob` URLs.

## 4. Verification Summary

All nine navigation views, bidder registration/login validation, quick/custom bidding, countdown expiration, dark mode persistence, admin controls, mobile drawer responsiveness, and CSV download were verified in-browser against a local static server.
