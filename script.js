(() => {
  "use strict";

  const STORAGE_KEYS = {
    AUCTIONS: "liveAuction_auctions_v3",
    BIDS: "liveAuction_bids_v3",
    BIDDERS: "liveAuction_bidders_v3",
    CURRENT_USER: "liveAuction_currentUser_v3",
    NOTIFICATIONS: "liveAuction_notifications_v3",
    CHAT: "liveAuction_chat_v3",
    AI_CHAT: "liveAuction_aiChat_v3",
    WATCHLIST: "liveAuction_watchlist_v3",
    THEME: "liveAuction_darkMode_v3",
    AUTOBID: "liveAuction_autoBid_v3"
  };

  const SIMULATED_BOTS = [
    { name: "Rohan Verma", email: "rohan.verma@demo.local" },
    { name: "Meera Nair", email: "meera.nair@demo.local" },
    { name: "Vikram Singh", email: "vikram.singh@demo.local" },
    { name: "Ananya Rao", email: "ananya.rao@demo.local" }
  ];

  const PAGE_META = {
    dashboard: {
      title: "Live Auction Portal",
      subtitle: "Real-Time Bidding & Auction Management"
    },
    "live-auction": {
      title: "Live Auction Room",
      subtitle: "Place bids and monitor countdown timers in real time"
    },
    schedule: {
      title: "Auction Schedule",
      subtitle: "Upcoming, active, and completed auction events"
    },
    "register-bidder": {
      title: "Bidder Registration",
      subtitle: "Register a new bidder account or switch active profiles"
    },
    "bidder-dashboard": {
      title: "Bidder Dashboard",
      subtitle: "My live bids, won auctions, bid history, and alerts"
    },
    chat: {
      title: "Live Auction Chat",
      subtitle: "Interact with bidders, auctioneers, and LiveAuction AI"
    },
    notifications: {
      title: "Live Notifications",
      subtitle: "Outbid alerts, confirmations, and winner announcements"
    },
    admin: {
      title: "Admin Panel",
      subtitle: "Manage lots, countdowns, and winner announcements"
    },
    reports: {
      title: "Reports & Analytics",
      subtitle: "Bidding statistics, valuation breakdown, and CSV export"
    },
    login: {
      title: "Login / Register",
      subtitle: "Access or create your LiveAuction bidder account"
    }
  };

  function createSeedAuctions() {
    const now = Date.now();
    return [
      {
        id: 101,
        title: "Vintage Luxury Chronograph Watch",
        category: "Watches",
        description: "1974 Swiss automatic chronograph with 18k gold bezel and original box.",
        startPrice: 18000,
        currentPrice: 40500,
        endTime: now + (6 * 60 + 58) * 1000,
        startTime: now - 15 * 60 * 1000,
        status: "active",
        bidsCount: 8,
        participants: 9,
        highestBidder: "Vikram Singh",
        highestBidderEmail: "vikram.singh@demo.local",
        winner: null,
        image: "assets/images/luxury-watch.jpg"
      },
      {
        id: 102,
        title: "Crimson Horizon Original Canvas",
        category: "Art",
        description: "Signed contemporary abstract oil painting on gallery-stretched Belgian linen.",
        startPrice: 30000,
        currentPrice: 57500,
        endTime: now + (16 * 60 + 58) * 1000,
        startTime: now - 10 * 60 * 1000,
        status: "active",
        bidsCount: 9,
        participants: 6,
        highestBidder: "Meera Nair",
        highestBidderEmail: "meera.nair@demo.local",
        winner: null,
        image: "assets/images/original-artwork.jpg"
      },
      {
        id: 103,
        title: "Classic Rangefinder Film Camera",
        category: "Cameras",
        description: "Collector-grade 35mm mechanical rangefinder with 50mm f/1.4 prime lens.",
        startPrice: 22000,
        currentPrice: 40500,
        endTime: now + (4 * 60 + 30) * 1000,
        startTime: now - 20 * 60 * 1000,
        status: "active",
        bidsCount: 8,
        participants: 7,
        highestBidder: "Meera Nair",
        highestBidderEmail: "meera.nair@demo.local",
        winner: null,
        image: "assets/images/vintage-camera.jpg"
      },
      {
        id: 107,
        title: "Audiophile Vacuum Tube Turntable",
        category: "Audio",
        description: "Hand-finished walnut & brushed brass belt-drive turntable with Class-A tube preamp.",
        startPrice: 28000,
        currentPrice: 34500,
        endTime: now + 19 * 60 * 1000,
        startTime: now - 8 * 60 * 1000,
        status: "active",
        bidsCount: 3,
        participants: 8,
        highestBidder: "Rohan Verma",
        highestBidderEmail: "rohan.verma@demo.local",
        winner: null,
        image: "assets/images/vintage-turntable.jpg"
      },
      {
        id: 108,
        title: "1959 Heritage Sunburst Collector Guitar",
        category: "Instruments",
        description: "Custom-shop flamed maple cherry sunburst electric guitar with original hardshell case.",
        startPrice: 85000,
        currentPrice: 85000,
        endTime: now + 150 * 60 * 1000,
        startTime: now + 45 * 60 * 1000,
        status: "upcoming",
        bidsCount: 0,
        participants: 12,
        highestBidder: null,
        highestBidderEmail: null,
        winner: null,
        image: "assets/images/vintage-guitar.jpg"
      },
      {
        id: 104,
        title: "1968 Heritage Grand Tourer Coupe",
        category: "Automobiles",
        description: "Concours-restored crimson coupe with matching-numbers V8 powertrain.",
        startPrice: 450000,
        currentPrice: 450000,
        endTime: now + 90 * 60 * 1000,
        startTime: now + 35 * 60 * 1000,
        status: "upcoming",
        bidsCount: 0,
        participants: 14,
        highestBidder: null,
        highestBidderEmail: null,
        winner: null,
        image: "assets/images/classic-car.jpg"
      },
      {
        id: 105,
        title: "Solitaire Diamond Halo Ring",
        category: "Jewelry",
        description: "GIA-certified 1.8ct brilliant-cut diamond set in handcrafted 18k yellow gold.",
        startPrice: 65000,
        currentPrice: 65000,
        endTime: now + 120 * 60 * 1000,
        startTime: now + 50 * 60 * 1000,
        status: "upcoming",
        bidsCount: 0,
        participants: 11,
        highestBidder: null,
        highestBidderEmail: null,
        winner: null,
        image: "assets/images/diamond-ring.jpg"
      },
      {
        id: 106,
        title: "Imperial Crimson Porcelain Vase",
        category: "Antiques",
        description: "19th-century hand-glazed ceremonial vase with authenticated provenance certificate.",
        startPrice: 15000,
        currentPrice: 34000,
        endTime: now - 15 * 60 * 1000,
        startTime: now - 75 * 60 * 1000,
        status: "ended",
        bidsCount: 4,
        participants: 10,
        highestBidder: "Ananya Rao",
        highestBidderEmail: "ananya.rao@demo.local",
        winner: "Ananya Rao",
        image: "assets/images/antique-vase.jpg"
      }
    ];
  }

  function createSeedBidders() {
    return [
      {
        id: 1,
        name: "Aarav Sharma",
        email: "aarav@liveauction.in",
        phone: "9876543210",
        city: "Bengaluru",
        joinedAt: new Date(Date.now() - 86400000).toLocaleString()
      },
      {
        id: 2,
        name: "Priya Kapoor",
        email: "priya@liveauction.in",
        phone: "9123456780",
        city: "Mumbai",
        joinedAt: new Date(Date.now() - 43200000).toLocaleString()
      }
    ];
  }

  function createSeedBids() {
    const now = Date.now();
    return [
      {
        id: now - 25000,
        auctionId: 101,
        auctionTitle: "Vintage Luxury Chronograph Watch",
        bidderName: "Vikram Singh",
        bidderEmail: "vikram.singh@demo.local",
        amount: 40500,
        timestamp: new Date(now - 25000).toLocaleString(),
        status: "winning"
      },
      {
        id: now - 35000,
        auctionId: 107,
        auctionTitle: "Audiophile Vacuum Tube Turntable",
        bidderName: "Rohan Verma",
        bidderEmail: "rohan.verma@demo.local",
        amount: 34500,
        timestamp: new Date(now - 35000).toLocaleString(),
        status: "winning"
      },
      {
        id: now - 45000,
        auctionId: 101,
        auctionTitle: "Vintage Luxury Chronograph Watch",
        bidderName: "Ananya Rao",
        bidderEmail: "ananya.rao@demo.local",
        amount: 38500,
        timestamp: new Date(now - 45000).toLocaleString(),
        status: "outbid"
      },
      {
        id: now - 75000,
        auctionId: 102,
        auctionTitle: "Crimson Horizon Original Canvas",
        bidderName: "Meera Nair",
        bidderEmail: "meera.nair@demo.local",
        amount: 57500,
        timestamp: new Date(now - 75000).toLocaleString(),
        status: "winning"
      },
      {
        id: now - 95000,
        auctionId: 103,
        auctionTitle: "Classic Rangefinder Film Camera",
        bidderName: "Meera Nair",
        bidderEmail: "meera.nair@demo.local",
        amount: 40500,
        timestamp: new Date(now - 95000).toLocaleString(),
        status: "winning"
      },
      {
        id: now - 140000,
        auctionId: 101,
        auctionTitle: "Vintage Luxury Chronograph Watch",
        bidderName: "Rohan Verma",
        bidderEmail: "rohan.verma@demo.local",
        amount: 35000,
        timestamp: new Date(now - 140000).toLocaleString(),
        status: "outbid"
      },
      {
        id: now - 165000,
        auctionId: 107,
        auctionTitle: "Audiophile Vacuum Tube Turntable",
        bidderName: "Aarav Sharma",
        bidderEmail: "aarav@liveauction.in",
        amount: 32000,
        timestamp: new Date(now - 165000).toLocaleString(),
        status: "outbid"
      },
      {
        id: now - 190000,
        auctionId: 103,
        auctionTitle: "Classic Rangefinder Film Camera",
        bidderName: "Vikram Singh",
        bidderEmail: "vikram.singh@demo.local",
        amount: 36500,
        timestamp: new Date(now - 190000).toLocaleString(),
        status: "outbid"
      },
      {
        id: now - 230000,
        auctionId: 102,
        auctionTitle: "Crimson Horizon Original Canvas",
        bidderName: "Aarav Sharma",
        bidderEmail: "aarav@liveauction.in",
        amount: 52000,
        timestamp: new Date(now - 230000).toLocaleString(),
        status: "outbid"
      },
      {
        id: now - 900000,
        auctionId: 106,
        auctionTitle: "Imperial Crimson Porcelain Vase",
        bidderName: "Ananya Rao",
        bidderEmail: "ananya.rao@demo.local",
        amount: 34000,
        timestamp: new Date(now - 960000).toLocaleString(),
        status: "won"
      }
    ];
  }

  function createSeedNotifications() {
    return [
      {
        id: Date.now() - 40000,
        type: "outbid",
        message: "Ananya Rao leads Vintage Luxury Chronograph Watch at ₹38,500.",
        timestamp: new Date(Date.now() - 40000).toLocaleString(),
        read: false
      },
      {
        id: Date.now() - 75000,
        type: "outbid",
        message: "Meera Nair leads Crimson Horizon Original Canvas at ₹57,500.",
        timestamp: new Date(Date.now() - 75000).toLocaleString(),
        read: false
      },
      {
        id: Date.now() - 100000,
        type: "system",
        message: "Welcome to LiveAuction Portal! Register or sign in as a bidder to place bids or edit lot images in Admin.",
        timestamp: new Date().toLocaleString(),
        read: false
      }
    ];
  }

  function createSeedChat() {
    return [
      {
        id: 1,
        room: "general",
        author: "System",
        email: "system",
        text: "Welcome to the LiveAuction Floor Chat! Be respectful and enjoy live bidding.",
        timestamp: new Date(Date.now() - 300000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        isSystem: true
      },
      {
        id: 2,
        room: "general",
        author: "Rohan Verma",
        email: "rohan.verma@demo.local",
        text: "That 1974 Chronograph is in amazing condition!",
        timestamp: new Date(Date.now() - 180000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        isSystem: false
      },
      {
        id: 3,
        room: "general",
        author: "Meera Nair",
        email: "meera.nair@demo.local",
        text: "Watching the Crimson Horizon canvas closely—good luck all.",
        timestamp: new Date(Date.now() - 90000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        isSystem: false
      }
    ];
  }

  function createSeedAiChat() {
    return [
      {
        id: 1,
        role: "assistant",
        text: "Hi! I'm the LiveAuction AI Assistant. Ask me about live lots, countdown timers, bidding recommendations, your winning/outbid status, or revenue reports.",
        bullets: [
          "Try: \"What auctions are live right now?\"",
          "Try: \"Which auction is ending soonest?\"",
          "Try: \"Bid 42000 on watch\""
        ],
        actions: [
          { type: "goto", label: "View Live Room", target: "live-auction" },
          { type: "goto", label: "Register / Sign In", target: "register-bidder" }
        ],
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      }
    ];
  }

  // Safe Storage Helpers
  function loadJSON(key, fallbackFactory) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallbackFactory();
      const parsed = JSON.parse(raw);
      return parsed ?? fallbackFactory();
    } catch {
      return fallbackFactory();
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }

  // Application State
  const state = {
    auctions: loadJSON(STORAGE_KEYS.AUCTIONS, createSeedAuctions),
    bids: loadJSON(STORAGE_KEYS.BIDS, createSeedBids),
    bidders: loadJSON(STORAGE_KEYS.BIDDERS, createSeedBidders),
    currentUser: loadJSON(STORAGE_KEYS.CURRENT_USER, () => null),
    notifications: loadJSON(STORAGE_KEYS.NOTIFICATIONS, createSeedNotifications),
    chatMessages: loadJSON(STORAGE_KEYS.CHAT, createSeedChat),
    aiMessages: loadJSON(STORAGE_KEYS.AI_CHAT, createSeedAiChat),
    watchlist: loadJSON(STORAGE_KEYS.WATCHLIST, () => []),
    darkMode: loadJSON(STORAGE_KEYS.THEME, () => false),
    autoBiddersEnabled: loadJSON(STORAGE_KEYS.AUTOBID, () => true),
    aiTyping: false,
    activePage: "dashboard",
    filters: {
      auctionSearch: "",
      auctionCategory: "all",
      auctionStatus: "all",
      auctionSort: "default",
      watchlistOnly: false,
      scheduleStatus: "all",
      scheduleSearch: "",
      myBidsStatus: "all",
      notificationFilter: "all",
      adminSearch: "",
      chatRoom: "general"
    }
  };

  function persistAll() {
    saveJSON(STORAGE_KEYS.AUCTIONS, state.auctions);
    saveJSON(STORAGE_KEYS.BIDS, state.bids);
    saveJSON(STORAGE_KEYS.BIDDERS, state.bidders);
    saveJSON(STORAGE_KEYS.CURRENT_USER, state.currentUser);
    saveJSON(STORAGE_KEYS.NOTIFICATIONS, state.notifications);
    saveJSON(STORAGE_KEYS.CHAT, state.chatMessages);
    saveJSON(STORAGE_KEYS.AI_CHAT, state.aiMessages);
    saveJSON(STORAGE_KEYS.WATCHLIST, state.watchlist);
  }

  // Formatting & Sanitization Helpers
  function escapeHTML(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isSafeImageSource(src) {
    const val = String(src ?? "").trim();
    return (
      val.startsWith("assets/") ||
      val.startsWith("https://") ||
      val.startsWith("http://") ||
      val.startsWith("data:image/")
    );
  }

  function resolveSafeImage(src) {
    return isSafeImageSource(src) ? src : "assets/images/luxury-watch.jpg";
  }

  let pendingCreateImageDataUrl = "";
  let pendingEditImageDataUrl = "";

  function formatINR(amount) {
    return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
  }

  function formatCountdown(ms) {
    if (ms <= 0) return "00:00";
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    if (hours > 0) {
      return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  function getStatusBadgeClass(status) {
    switch (status) {
      case "active": return "badge-active";
      case "upcoming": return "badge-upcoming";
      case "ended": return "badge-ended";
      case "winning": return "badge-winning";
      case "won": return "badge-won";
      case "outbid": return "badge-outbid";
      case "lost": return "badge-lost";
      default: return "badge-system";
    }
  }

  // Toast Notifications
  function showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    const icon = type === "success"
      ? "fa-check-circle"
      : type === "warning"
        ? "fa-exclamation-triangle"
        : type === "error"
          ? "fa-times-circle"
          : "fa-bell";
    toast.innerHTML = `<i class="fas ${icon}" aria-hidden="true"></i><span>${escapeHTML(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 4000);
  }

  function addNotification(type, message) {
    state.notifications.unshift({
      id: Date.now() + Math.floor(Math.random() * 1000),
      type,
      message,
      timestamp: new Date().toLocaleString(),
      read: false
    });
    if (state.notifications.length > 60) {
      state.notifications.length = 60;
    }
    saveJSON(STORAGE_KEYS.NOTIFICATIONS, state.notifications);
    updateNotificationBadges();
    if (state.activePage === "notifications") {
      renderNotifications();
    }
  }

  // Navigation
  function navigateTo(pageId) {
    const targetPage = PAGE_META[pageId] ? pageId : "dashboard";
    state.activePage = targetPage;

    document.querySelectorAll(".page").forEach((section) => {
      section.classList.toggle("active", section.id === targetPage);
    });

    document.querySelectorAll("#sidebarNav .nav-link").forEach((link) => {
      const isCurrent = link.dataset.page === targetPage;
      link.classList.toggle("active", isCurrent);
      if (isCurrent) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    const meta = PAGE_META[targetPage];
    const topTitle = document.getElementById("topbarTitle");
    const topSub = document.getElementById("topbarSubtitle");
    if (topTitle) topTitle.textContent = meta.title;
    if (topSub) topSub.textContent = meta.subtitle;

    if (window.location.hash !== `#${targetPage}`) {
      history.replaceState(null, "", `#${targetPage}`);
    }

    closeMobileSidebar();
    renderActivePage();
  }

  function openMobileSidebar() {
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebarBackdrop");
    const toggle = document.getElementById("menuToggle");
    sidebar?.classList.add("open");
    backdrop?.classList.add("visible");
    toggle?.setAttribute("aria-expanded", "true");
  }

  function closeMobileSidebar() {
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebarBackdrop");
    const toggle = document.getElementById("menuToggle");
    sidebar?.classList.remove("open");
    backdrop?.classList.remove("visible");
    toggle?.setAttribute("aria-expanded", "false");
  }

  // Theme & User UI
  function applyTheme() {
    document.body.classList.toggle("dark-mode", Boolean(state.darkMode));
    const icon = document.getElementById("themeIcon");
    const btn = document.getElementById("themeToggle");
    if (icon) {
      icon.className = state.darkMode ? "fas fa-sun" : "fas fa-moon";
    }
    btn?.setAttribute("aria-pressed", String(Boolean(state.darkMode)));
  }

  function updateProfileHeader() {
    const nameEl = document.getElementById("profileName");
    const roleEl = document.getElementById("profileRole");
    const avatarEl = document.getElementById("profileAvatar");
    if (state.currentUser) {
      const name = state.currentUser.name;
      if (nameEl) nameEl.textContent = name;
      if (roleEl) roleEl.textContent = "Verified Bidder";
      if (avatarEl) avatarEl.textContent = name.trim().charAt(0).toUpperCase();
    } else {
      if (nameEl) nameEl.textContent = "Guest User";
      if (roleEl) roleEl.textContent = "Click to Sign In";
      if (avatarEl) avatarEl.textContent = "G";
    }
  }

  function updateNotificationBadges() {
    const unread = state.notifications.filter((n) => !n.read).length;
    const topBadge = document.getElementById("notificationCount");
    const navBadge = document.getElementById("navNotificationBadge");
    if (topBadge) {
      topBadge.textContent = String(unread);
      topBadge.style.display = unread > 0 ? "inline-flex" : "none";
    }
    if (navBadge) {
      navBadge.textContent = String(unread);
      navBadge.hidden = unread === 0;
    }
  }

  function updateAutoBidderButton() {
    const label = document.getElementById("simBotLabel");
    if (label) {
      label.textContent = `Auto-Bidders: ${state.autoBiddersEnabled ? "ON" : "OFF"}`;
    }
  }

  // Core Bidding Engine
  function syncBidStatusesForAuction(auction) {
    state.bids.forEach((bid) => {
      if (bid.auctionId !== auction.id) return;
      if (auction.status === "ended") {
        const isWinner =
          auction.highestBidderEmail
            ? bid.bidderEmail === auction.highestBidderEmail && bid.amount === auction.currentPrice
            : false;
        bid.status = isWinner ? "won" : "lost";
      } else {
        const isCurrentTop =
          bid.bidderEmail === auction.highestBidderEmail && bid.amount === auction.currentPrice;
        bid.status = isCurrentTop ? "winning" : "outbid";
      }
    });
  }

  function finalizeAuction(auction, announcedByAdmin = false) {
    if (auction.status === "ended" && !announcedByAdmin) return;
    auction.status = "ended";
    if (auction.highestBidder && !auction.winner) {
      auction.winner = auction.highestBidder;
    }
    syncBidStatusesForAuction(auction);

    const winnerText = auction.winner
      ? `${auction.winner} won "${auction.title}" at ${formatINR(auction.currentPrice)}`
      : `Auction "${auction.title}" ended with no bids.`;

    const notifType =
      state.currentUser && auction.highestBidderEmail === state.currentUser.email
        ? "winning"
        : "system";

    addNotification(notifType, winnerText);
    if (announcedByAdmin) {
      showToast(winnerText, "success");
    }
  }

  function placeBid(auctionId, explicitAmount = null) {
    const auction = state.auctions.find((a) => a.id === auctionId);
    if (!auction) return;

    if (auction.status !== "active") {
      showToast("This auction is not currently active.", "warning");
      return;
    }
    if (Date.now() >= auction.endTime) {
      finalizeAuction(auction);
      persistAll();
      renderAll();
      showToast("This auction has already ended.", "warning");
      return;
    }
    if (!state.currentUser) {
      showToast("Please register or sign in as a bidder before placing a bid.", "warning");
      navigateTo("register-bidder");
      return;
    }

    const inputEl = document.getElementById(`bid-input-${auction.id}`);
    const amount = explicitAmount !== null ? Number(explicitAmount) : Number(inputEl?.value);

    if (!Number.isSafeInteger(amount) || amount <= auction.currentPrice) {
      showToast(`Enter a whole-number bid higher than ${formatINR(auction.currentPrice)}.`, "error");
      inputEl?.focus();
      return;
    }

    const previousLeaderEmail = auction.highestBidderEmail;
    const previousLeaderName = auction.highestBidder;

    const userHadBidBefore = state.bids.some(
      (b) => b.auctionId === auction.id && b.bidderEmail === state.currentUser.email
    );
    if (!userHadBidBefore) {
      auction.participants += 1;
    }

    auction.currentPrice = Math.round(amount);
    auction.bidsCount += 1;
    auction.highestBidder = state.currentUser.name;
    auction.highestBidderEmail = state.currentUser.email;

    state.bids.unshift({
      id: Date.now(),
      auctionId: auction.id,
      auctionTitle: auction.title,
      bidderName: state.currentUser.name,
      bidderEmail: state.currentUser.email,
      amount: auction.currentPrice,
      timestamp: new Date().toLocaleString(),
      status: "winning"
    });

    syncBidStatusesForAuction(auction);

    addNotification(
      "winning",
      `Your bid of ${formatINR(auction.currentPrice)} on "${auction.title}" is now the highest bid!`
    );

    if (previousLeaderEmail && previousLeaderEmail !== state.currentUser.email) {
      addNotification(
        "system",
        `You outbid ${previousLeaderName} on "${auction.title}".`
      );
    }

    persistAll();
    renderAll();
    showToast(`Bid placed: ${formatINR(auction.currentPrice)} on ${auction.title}`, "success");

    const priceEl = document.getElementById(`price-${auction.id}`);
    if (priceEl) {
      priceEl.classList.remove("price-flash");
      void priceEl.offsetWidth;
      priceEl.classList.add("price-flash");
    }
  }

  // Simulated Competing Auto-Bidders
  function runSimulatedBidderTick() {
    if (!state.autoBiddersEnabled) return;
    const activeAuctions = state.auctions.filter(
      (a) => a.status === "active" && a.endTime - Date.now() > 15000
    );
    if (activeAuctions.length === 0) return;

    const auction = activeAuctions[Math.floor(Math.random() * activeAuctions.length)];
    const bot = SIMULATED_BOTS[Math.floor(Math.random() * SIMULATED_BOTS.length)];

    if (auction.highestBidderEmail === bot.email) return;

    const incrementPool = [500, 1000, 1500, 2000, 5000];
    const increment = incrementPool[Math.floor(Math.random() * incrementPool.length)];
    const previousEmail = auction.highestBidderEmail;

    auction.currentPrice += increment;
    auction.bidsCount += 1;
    auction.highestBidder = bot.name;
    auction.highestBidderEmail = bot.email;

    state.bids.unshift({
      id: Date.now(),
      auctionId: auction.id,
      auctionTitle: auction.title,
      bidderName: bot.name,
      bidderEmail: bot.email,
      amount: auction.currentPrice,
      timestamp: new Date().toLocaleString(),
      status: "winning"
    });

    syncBidStatusesForAuction(auction);

    if (state.currentUser && previousEmail === state.currentUser.email) {
      const msg = `Outbid Alert! ${bot.name} bid ${formatINR(auction.currentPrice)} on "${auction.title}".`;
      addNotification("outbid", msg);
      showToast(msg, "warning");
    }

    if (Math.random() < 0.45) {
      state.chatMessages.push({
        id: Date.now(),
        room: "general",
        author: bot.name,
        email: bot.email,
        text: `Just placed ${formatINR(auction.currentPrice)} on ${auction.title}!`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        isSystem: false
      });
      if (state.chatMessages.length > 80) {
        state.chatMessages.shift();
      }
    }

    persistAll();
    if (state.activePage === "dashboard") renderDashboard();
    if (state.activePage === "live-auction") renderLiveAuctions();
    if (state.activePage === "bidder-dashboard") renderBidderDashboard();
    if (state.activePage === "chat") renderChat();
    if (state.activePage === "reports") renderReports();
  }

  // Card Template
  function buildAuctionCardHTML(auction, compact = false) {
    const remaining = Math.max(0, auction.endTime - Date.now());
    const isActive = auction.status === "active" && remaining > 0;
    const isUrgent = isActive && remaining < 60000;
    const isUserWinning =
      state.currentUser && auction.highestBidderEmail === state.currentUser.email;
    const isSaved = state.watchlist.includes(auction.id);

    return `
      <article class="auction-card" data-auction-id="${auction.id}">
        <div class="auction-media">
          <img src="${escapeHTML(resolveSafeImage(auction.image))}" alt="${escapeHTML(auction.title)}" loading="lazy">
          <span class="auction-category-tag">${escapeHTML(auction.category)}</span>
          <span class="badge ${getStatusBadgeClass(auction.status)} auction-status-tag">${escapeHTML(auction.status)}</span>
          <button
            type="button"
            class="watchlist-btn ${isSaved ? "saved" : ""}"
            data-toggle-watchlist="${auction.id}"
            aria-pressed="${isSaved}"
            aria-label="${isSaved ? "Remove from watchlist" : "Save to watchlist"}"
            title="${isSaved ? "Saved in Watchlist" : "Save to Watchlist"}"
          >
            <i class="${isSaved ? "fas" : "far"} fa-heart"></i>
          </button>
        </div>
        <div class="auction-body">
          <h3 class="auction-title">${escapeHTML(auction.title)}</h3>
          <p class="auction-desc">${escapeHTML(auction.description)}</p>

          <div class="auction-price-row">
            <div>
              <span class="price-label">${auction.status === "ended" ? "Final Price" : "Current Bid"}</span>
              <span class="current-price" id="price-${auction.id}">${formatINR(auction.currentPrice)}</span>
            </div>
            <div class="countdown-box">
              <span class="price-label">${auction.status === "upcoming" ? "Starts Soon" : "Time Left"}</span>
              <span class="countdown-timer ${isUrgent ? "urgent" : ""}" id="timer-${auction.id}">
                ${auction.status === "ended" ? "Closed" : formatCountdown(remaining)}
              </span>
            </div>
          </div>

          <div class="auction-meta-row">
            <span><i class="fas fa-gavel"></i> ${auction.bidsCount} bids</span>
            <span><i class="fas fa-users"></i> ${auction.participants} participants</span>
            <span>Start: ${formatINR(auction.startPrice)}</span>
          </div>

          <div class="highest-bidder-line">
            <i class="fas fa-crown" style="color: var(--amber);"></i>
            <span>
              ${auction.highestBidder
                ? `${auction.status === "ended" ? "Winner" : "Leading"}: <strong>${escapeHTML(auction.highestBidder)}</strong>${isUserWinning ? ' <span class="badge badge-winning">You</span>' : ""}`
                : "No bids placed yet"}
            </span>
          </div>

          ${!compact && isActive ? `
            <div class="quick-bids">
              <button type="button" class="quick-bid-btn" data-quick-bid="${auction.id}" data-inc="500">+₹500</button>
              <button type="button" class="quick-bid-btn" data-quick-bid="${auction.id}" data-inc="1000">+₹1,000</button>
              <button type="button" class="quick-bid-btn" data-quick-bid="${auction.id}" data-inc="5000">+₹5,000</button>
            </div>
            <div class="bid-input-row">
              <input
                type="number"
                id="bid-input-${auction.id}"
                min="${auction.currentPrice + 1}"
                step="100"
                placeholder="Min ${formatINR(auction.currentPrice + 100)}"
                aria-label="Bid amount for ${escapeHTML(auction.title)}"
              >
              <button type="button" class="btn-primary" data-place-bid="${auction.id}">
                Place Bid
              </button>
            </div>
          ` : ""}

          ${compact ? `
            <button type="button" class="btn-primary" data-goto="live-auction">
              <i class="fas fa-gavel"></i> Bid in Live Room
            </button>
          ` : ""}

          <div class="card-footer-actions">
            <button type="button" class="btn-outline btn-sm" data-open-history="${auction.id}">
              <i class="fas fa-history"></i> Bid History
            </button>
            <button type="button" class="btn-outline btn-sm" data-open-room-chat="${auction.id}">
              <i class="fas fa-comments"></i> Room Chat
            </button>
          </div>
        </div>
      </article>
    `;
  }

  // Renderers
  function renderDashboard() {
    const active = state.auctions.filter((a) => a.status === "active");
    const upcoming = state.auctions.filter((a) => a.status === "upcoming");
    const ended = state.auctions.filter((a) => a.status === "ended");
    const totalBids = state.auctions.reduce((sum, a) => sum + a.bidsCount, 0);
    const totalParticipants = state.auctions.reduce((sum, a) => sum + a.participants, 0);
    const totalVolume = state.bids.reduce((sum, b) => sum + b.amount, 0);
    const winnersCount = ended.filter((a) => a.winner).length;

    document.getElementById("activeCount").textContent = String(active.length);
    document.getElementById("upcomingCountMeta").textContent = `${upcoming.length} upcoming`;
    document.getElementById("totalBids").textContent = String(totalBids);
    document.getElementById("totalVolumeMeta").textContent = `${formatINR(totalVolume)} volume`;
    document.getElementById("participants").textContent = String(totalParticipants);
    document.getElementById("registeredCountMeta").textContent = `${state.bidders.length} registered`;
    document.getElementById("completedCount").textContent = String(ended.length);
    document.getElementById("winnersCountMeta").textContent = `${winnersCount} winners declared`;

    const featured = active.length > 0 ? active.slice(0, 4) : state.auctions.slice(0, 2);
    const dashGrid = document.getElementById("dashboardAuctions");
    if (dashGrid) {
      dashGrid.innerHTML = featured.map((a) => buildAuctionCardHTML(a, true)).join("");
    }

    const feedEl = document.getElementById("dashboardActivityFeed");
    if (feedEl) {
      const recentBids = state.bids.slice(0, 8);
      if (recentBids.length === 0) {
        feedEl.innerHTML = `<div class="empty-state"><i class="fas fa-stream"></i><p>No recent bidding activity.</p></div>`;
      } else {
        feedEl.innerHTML = recentBids
          .map(
            (b) => `
            <div class="activity-item">
              <div class="activity-icon"><i class="fas fa-gavel"></i></div>
              <div>
                <strong>${escapeHTML(b.bidderName)}</strong> bid
                <strong>${formatINR(b.amount)}</strong> on
                <span>${escapeHTML(b.auctionTitle)}</span>
                <span class="activity-time">${escapeHTML(b.timestamp)}</span>
              </div>
            </div>
          `
          )
          .join("");
      }
    }
  }

  function renderLiveAuctions() {
    const container = document.getElementById("auctionContainer");
    if (!container) return;

    const query = state.filters.auctionSearch.trim().toLowerCase();
    const cat = state.filters.auctionCategory;
    const status = state.filters.auctionStatus;
    const sortBy = state.filters.auctionSort;
    const watchlistOnly = state.filters.watchlistOnly;

    const filtered = state.auctions.filter((a) => {
      const matchesQuery =
        !query ||
        a.title.toLowerCase().includes(query) ||
        a.description.toLowerCase().includes(query) ||
        a.category.toLowerCase().includes(query);
      const matchesCat = cat === "all" || a.category === cat;
      const matchesStatus = status === "all" || a.status === status;
      const matchesWatchlist = !watchlistOnly || state.watchlist.includes(a.id);
      return matchesQuery && matchesCat && matchesStatus && matchesWatchlist;
    });

    const sorted = [...filtered];
    if (sortBy === "ending-soon") {
      sorted.sort((a, b) => {
        if (a.status === "ended" && b.status !== "ended") return 1;
        if (b.status === "ended" && a.status !== "ended") return -1;
        return a.endTime - b.endTime;
      });
    } else if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.currentPrice - b.currentPrice);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.currentPrice - a.currentPrice);
    } else if (sortBy === "most-bids") {
      sorted.sort((a, b) => b.bidsCount - a.bidsCount);
    }

    if (sorted.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <i class="fas fa-search"></i>
          <h3>No matching auctions found</h3>
          <p>Try clearing your search query, category filter, or watchlist toggle.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = sorted.map((a) => buildAuctionCardHTML(a, false)).join("");
  }

  function renderSchedule() {
    const container = document.getElementById("scheduleContainer");
    if (!container) return;

    const status = state.filters.scheduleStatus;
    const query = state.filters.scheduleSearch.trim().toLowerCase();

    const filtered = state.auctions.filter((a) => {
      const matchesStatus = status === "all" || a.status === status;
      const matchesQuery =
        !query ||
        a.title.toLowerCase().includes(query) ||
        a.category.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <i class="fas fa-calendar-times"></i>
          <h3>No scheduled events</h3>
          <p>No auctions match the selected filter.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered
      .map((a) => {
        const startStr = new Date(a.startTime).toLocaleString([], {
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        });
        const endStr = new Date(a.endTime).toLocaleString([], {
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        });

        let actionBtn = `<button type="button" class="btn-outline btn-sm" data-open-history="${a.id}">View Outcome</button>`;
        if (a.status === "active") {
          actionBtn = `<button type="button" class="btn-primary btn-sm" data-goto="live-auction">Join Live Room</button>`;
        } else if (a.status === "upcoming") {
          actionBtn = `<button type="button" class="btn-outline btn-sm" data-remind-auction="${a.id}"><i class="fas fa-bell"></i> Set Reminder</button>`;
        }

        return `
          <div class="card schedule-card">
            <img class="schedule-thumb" src="${escapeHTML(resolveSafeImage(a.image))}" alt="${escapeHTML(a.title)}" loading="lazy">
            <div class="schedule-card-top">
              <div>
                <span class="stat-meta">${escapeHTML(a.category)}</span>
                <h3>${escapeHTML(a.title)}</h3>
              </div>
              <span class="badge ${getStatusBadgeClass(a.status)}">${escapeHTML(a.status)}</span>
            </div>
            <p class="form-subtitle" style="margin:0;">${escapeHTML(a.description)}</p>
            <div class="auction-meta-row" style="margin:0;">
              <span><i class="fas fa-clock"></i> Start: ${escapeHTML(startStr)}</span>
              <span><i class="fas fa-flag-checkered"></i> End: ${escapeHTML(endStr)}</span>
            </div>
            <div class="card-footer-actions" style="margin-top:auto;">
              <strong>Base: ${formatINR(a.startPrice)}</strong>
              ${actionBtn}
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderRegistration() {
    const profileCard = document.getElementById("activeProfileCard");
    if (profileCard) {
      if (state.currentUser) {
        profileCard.innerHTML = `
          <div class="profile-summary">
            <div class="profile-summary-left">
              <div class="profile-avatar-lg">${escapeHTML(state.currentUser.name.trim().charAt(0).toUpperCase())}</div>
              <div>
                <h3>${escapeHTML(state.currentUser.name)}</h3>
                <p class="stat-meta">${escapeHTML(state.currentUser.email)} &bull; ${escapeHTML(state.currentUser.phone)}</p>
                <span class="badge badge-active" style="margin-top:6px;">Active Bidder</span>
              </div>
            </div>
            <button type="button" id="logoutBtn" class="btn-danger">
              <i class="fas fa-sign-out-alt"></i> Sign Out
            </button>
          </div>
        `;
      } else {
        profileCard.innerHTML = `
          <div class="profile-summary">
            <div class="profile-summary-left">
              <div class="profile-avatar-lg">G</div>
              <div>
                <h3>Guest Mode</h3>
                <p class="stat-meta">Register on the left or choose an existing bidder account below.</p>
              </div>
            </div>
          </div>
        `;
      }
    }

    renderBidderSwitcherList("registeredBiddersList");
  }

  function renderBidderSwitcherList(elementId) {
    const listEl = document.getElementById(elementId);
    if (!listEl) return;
    if (state.bidders.length === 0) {
      listEl.innerHTML = `<p class="stat-meta">No registered bidders yet.</p>`;
      return;
    }
    listEl.innerHTML = state.bidders
      .map((b) => {
        const isActive = state.currentUser && state.currentUser.email === b.email;
        return `
          <div class="bidder-row">
            <div>
              <strong>${escapeHTML(b.name)}</strong>
              <div class="stat-meta">${escapeHTML(b.email)} &bull; ${escapeHTML(b.city || "India")}</div>
            </div>
            ${
              isActive
                ? `<span class="badge badge-active">Signed In</span>`
                : `<button type="button" class="btn-outline btn-sm" data-switch-bidder="${escapeHTML(b.email)}">Sign In</button>`
            }
          </div>
        `;
      })
      .join("");
  }

  function renderLoginPage() {
    renderBidderSwitcherList("loginQuickBiddersList");
  }

  function renderBidderDashboard() {
    const totalEl = document.getElementById("myTotalBids");
    const wonEl = document.getElementById("myWonAuctions");
    const activeEl = document.getElementById("myActiveBids");
    const notifEl = document.getElementById("myNotifications");
    const committedMeta = document.getElementById("myCommittedMeta");
    const winningBox = document.getElementById("myWinningAuctions");
    const notifList = document.getElementById("bidderNotificationsList");
    const tbody = document.getElementById("bidderHistoryTable");
    if (!tbody || !totalEl || !wonEl || !activeEl || !notifEl) return;

    const unreadAlerts = state.notifications.filter((n) => !n.read);
    notifEl.textContent = String(unreadAlerts.length);

    const watchlistEl = document.getElementById("bidderWatchlist");
    if (watchlistEl) {
      const savedLots = state.auctions.filter((a) => state.watchlist.includes(a.id));
      watchlistEl.innerHTML = savedLots.length
        ? savedLots
            .map(
              (a) => `
              <div class="winning-item-card">
                <div class="table-item-cell">
                  <img class="table-thumb" src="${escapeHTML(resolveSafeImage(a.image))}" alt="${escapeHTML(a.title)}">
                  <div>
                    <strong>${escapeHTML(a.title)}</strong>
                    <div class="stat-meta">${formatINR(a.currentPrice)} &bull; ${escapeHTML(a.status)}</div>
                  </div>
                </div>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="btn-outline btn-sm" data-goto="live-auction">Open</button>
                  <button type="button" class="btn-danger" data-toggle-watchlist="${a.id}" aria-label="Remove ${escapeHTML(a.title)} from watchlist">
                    <i class="fas fa-times"></i>
                  </button>
                </div>
              </div>
            `
            )
            .join("")
        : `<div class="empty-state"><i class="far fa-heart"></i><p>No saved lots yet. Click the heart icon on any auction card to save it.</p></div>`;
    }

    if (notifList) {
      const recentAlerts = state.notifications.slice(0, 5);
      notifList.innerHTML = recentAlerts.length
        ? recentAlerts
            .map(
              (n) => `
              <div class="activity-item">
                <div class="activity-icon"><i class="fas fa-bell"></i></div>
                <div>
                  <div>${escapeHTML(n.message)}</div>
                  <span class="activity-time">${escapeHTML(n.timestamp)}</span>
                </div>
              </div>
            `
            )
            .join("")
        : `<p class="stat-meta">No recent notifications.</p>`;
    }

    if (!state.currentUser) {
      totalEl.textContent = "0";
      wonEl.textContent = "0";
      activeEl.textContent = "0";
      if (committedMeta) committedMeta.textContent = "₹0 committed";
      if (winningBox) {
        winningBox.innerHTML = `
          <div class="empty-state">
            <i class="fas fa-user-lock"></i>
            <h3>Sign in to view your Bidder Dashboard</h3>
            <p>Log in or register a bidder account to track your winning bids.</p>
            <button type="button" class="btn-primary" style="margin-top:12px;" data-goto="login">Go to Login / Register</button>
          </div>
        `;
      }
      tbody.innerHTML = `
        <tr>
          <td colspan="6">
            <div class="empty-state">
              <p>Login required to display your personal bid history.</p>
            </div>
          </td>
        </tr>
      `;
      return;
    }

    const userBids = state.bids.filter((b) => b.bidderEmail === state.currentUser.email);
    const wonBids = userBids.filter((b) => b.status === "won");
    const activeLeadingBids = userBids.filter(
      (b) =>
        b.status === "winning" &&
        state.auctions.some((a) => a.id === b.auctionId && a.status === "active")
    );
    const totalCommitted = userBids
      .filter((b) => b.status === "winning" || b.status === "won")
      .reduce((sum, b) => sum + b.amount, 0);

    totalEl.textContent = String(userBids.length);
    wonEl.textContent = String(wonBids.length);
    activeEl.textContent = String(activeLeadingBids.length);
    if (committedMeta) committedMeta.textContent = `${formatINR(totalCommitted)} committed`;

    if (winningBox) {
      const highlighted = [...wonBids, ...activeLeadingBids];
      winningBox.innerHTML = highlighted.length
        ? highlighted
            .map((b) => {
              const auction = state.auctions.find((a) => a.id === b.auctionId);
              const thumb = resolveSafeImage(auction?.image);
              return `
                <div class="winning-item-card">
                  <div class="table-item-cell">
                    <img class="table-thumb" src="${escapeHTML(thumb)}" alt="${escapeHTML(b.auctionTitle)}">
                    <div>
                      <strong>${escapeHTML(b.auctionTitle)}</strong>
                      <div class="stat-meta">Your Bid: ${formatINR(b.amount)}</div>
                    </div>
                  </div>
                  <span class="badge ${getStatusBadgeClass(b.status)}">${escapeHTML(b.status)}</span>
                </div>
              `;
            })
            .join("")
        : `<div class="empty-state"><i class="fas fa-trophy"></i><p>No won or leading auctions yet.</p></div>`;
    }

    const filter = state.filters.myBidsStatus;
    const visibleBids = userBids.filter((b) => filter === "all" || b.status === filter);

    if (visibleBids.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6">
            <div class="empty-state">
              <i class="fas fa-wallet"></i>
              <p>No bids match this filter yet.</p>
            </div>
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = visibleBids
      .map((b) => {
        const auction = state.auctions.find((a) => a.id === b.auctionId);
        const currentHighest = auction ? formatINR(auction.currentPrice) : formatINR(b.amount);
        const canRebid = auction && auction.status === "active" && b.status === "outbid";
        const thumb = resolveSafeImage(auction?.image);
        return `
          <tr>
            <td>
              <div class="table-item-cell">
                <img class="table-thumb" src="${escapeHTML(thumb)}" alt="${escapeHTML(b.auctionTitle)}" loading="lazy">
                <strong>${escapeHTML(b.auctionTitle)}</strong>
              </div>
            </td>
            <td>${formatINR(b.amount)}</td>
            <td>${currentHighest}</td>
            <td>${escapeHTML(b.timestamp)}</td>
            <td><span class="badge ${getStatusBadgeClass(b.status)}">${escapeHTML(b.status)}</span></td>
            <td>
              ${
                canRebid
                  ? `<button type="button" class="btn-primary btn-sm" data-goto="live-auction">Re-bid</button>`
                  : `<button type="button" class="btn-outline btn-sm" data-open-history="${b.auctionId}">Details</button>`
              }
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function renderChat() {
    const roomSelect = document.getElementById("chatRoomSelect");
    if (roomSelect) {
      const currentRoom = state.filters.chatRoom;
      const options = [
        `<option value="general">General Auction Lounge</option>`,
        `<option value="ai-assistant">AI Auction Assistant</option>`
      ].concat(
        state.auctions.map(
          (a) => `<option value="auction-${a.id}">Lot #${a.id}: ${escapeHTML(a.title)}</option>`
        )
      );
      roomSelect.innerHTML = options.join("");
      roomSelect.value = currentRoom;
    }

    const msgContainer = document.getElementById("chatMessages");
    if (msgContainer) {
      if (state.filters.chatRoom === "ai-assistant") {
        msgContainer.innerHTML = renderAiMessageListHTML();
      } else {
        const roomMsgs = state.chatMessages.filter((m) => m.room === state.filters.chatRoom);
        if (roomMsgs.length === 0) {
          msgContainer.innerHTML = `<p class="system-message">No messages in this room yet. Start the conversation or ask AI a question!</p>`;
        } else {
          msgContainer.innerHTML = roomMsgs
            .map((m) => {
              if (m.isSystem) {
                return `<div class="system-message">${escapeHTML(m.text)}</div>`;
              }
              if (m.isAi) {
                const bulletsHTML =
                  Array.isArray(m.bullets) && m.bullets.length > 0
                    ? `<ul class="ai-msg-list">${m.bullets.map((b) => `<li>${escapeHTML(b)}</li>`).join("")}</ul>`
                    : "";
                const actionsHTML = renderAiActionButtons(m.actions);
                return `
                  <div class="chat-message">
                    <div class="chat-msg-meta">
                      <span class="chat-msg-author"><i class="fas fa-robot"></i> ${escapeHTML(m.author)}</span>
                      <span>${escapeHTML(m.timestamp)}</span>
                    </div>
                    <div>${escapeHTML(m.text)}</div>
                    ${bulletsHTML}
                    ${actionsHTML}
                  </div>
                `;
              }
              const isOwn = state.currentUser && m.email === state.currentUser.email;
              return `
                <div class="chat-message ${isOwn ? "own" : ""}">
                  <div class="chat-msg-meta">
                    <span class="chat-msg-author">${escapeHTML(m.author)}</span>
                    <span>${escapeHTML(m.timestamp)}</span>
                  </div>
                  <div>${escapeHTML(m.text)}</div>
                </div>
              `;
            })
            .join("");
        }
      }
      msgContainer.scrollTop = msgContainer.scrollHeight;
    }

    const participantsList = document.getElementById("chatParticipantsList");
    if (participantsList) {
      const activeNames = [
        "LiveAuction AI (Assistant)",
        ...(state.currentUser ? [`${state.currentUser.name} (You)`] : ["Guest Observer"]),
        ...SIMULATED_BOTS.map((b) => b.name)
      ];
      participantsList.innerHTML = activeNames
        .map((n) => `<li><span class="online-dot"></span><span>${escapeHTML(n)}</span></li>`)
        .join("");
    }
  }

  function renderNotifications() {
    const container = document.getElementById("notificationContainer");
    if (!container) return;

    const filter = state.filters.notificationFilter;
    const filtered = state.notifications.filter((n) => {
      if (filter === "all") return true;
      if (filter === "unread") return !n.read;
      return n.type === filter;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-bell-slash"></i>
          <h3>No notifications</h3>
          <p>You are all caught up.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered
      .map(
        (n) => `
        <div class="notification-card ${n.read ? "" : "unread"}">
          <div class="notification-card-left">
            <span class="badge ${getStatusBadgeClass(n.type)}">${escapeHTML(n.type)}</span>
            <div>
              <div>${escapeHTML(n.message)}</div>
              <div class="notification-meta">${escapeHTML(n.timestamp)}</div>
            </div>
          </div>
          ${
            !n.read
              ? `<button type="button" class="btn-outline btn-sm" data-mark-read="${n.id}">Mark Read</button>`
              : `<span class="stat-meta">Read</span>`
          }
        </div>
      `
      )
      .join("");
  }

  function renderAdmin() {
    const query = state.filters.adminSearch.trim().toLowerCase();
    const visibleAuctions = state.auctions.filter(
      (a) =>
        !query ||
        a.title.toLowerCase().includes(query) ||
        a.category.toLowerCase().includes(query) ||
        a.status.toLowerCase().includes(query)
    );

    const countEl = document.getElementById("adminAuctionCount");
    if (countEl) {
      countEl.textContent = `${visibleAuctions.length} of ${state.auctions.length} auctions`;
    }

    const container = document.getElementById("adminContainer");
    if (!container) return;

    container.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Lot Title</th>
            <th>Category</th>
            <th>Status</th>
            <th>Current Bid</th>
            <th>Time Left</th>
            <th>Controls</th>
          </tr>
        </thead>
        <tbody>
          ${
            visibleAuctions.length === 0
              ? `<tr><td colspan="7"><div class="empty-state"><p>No matching lots in Admin Panel.</p></div></td></tr>`
              : visibleAuctions
            .map((a) => {
              const rem = Math.max(0, a.endTime - Date.now());
              return `
                <tr>
                  <td>#${a.id}</td>
                  <td>
                    <div class="table-item-cell">
                      <img class="table-thumb" src="${escapeHTML(resolveSafeImage(a.image))}" alt="${escapeHTML(a.title)}" loading="lazy">
                      <strong>${escapeHTML(a.title)}</strong>
                    </div>
                  </td>
                  <td>${escapeHTML(a.category)}</td>
                  <td><span class="badge ${getStatusBadgeClass(a.status)}">${escapeHTML(a.status)}</span></td>
                  <td>${formatINR(a.currentPrice)}</td>
                  <td>${a.status === "ended" ? "Ended" : formatCountdown(rem)}</td>
                  <td>
                    <div class="admin-actions">
                      <button type="button" class="btn-outline btn-sm" data-admin-edit="${a.id}" title="Edit lot details &amp; image">
                        <i class="fas fa-pen"></i> Edit
                      </button>
                      ${
                        a.status !== "active"
                          ? `<button type="button" class="btn-outline btn-sm" data-admin-start="${a.id}">Start</button>`
                          : `<button type="button" class="btn-outline btn-sm" data-admin-stop="${a.id}">Stop</button>`
                      }
                      <button type="button" class="btn-outline btn-sm" data-admin-extend="${a.id}">+5m</button>
                      <button type="button" class="btn-primary btn-sm" data-admin-winner="${a.id}">Winner</button>
                      <button type="button" class="btn-danger" data-admin-delete="${a.id}" aria-label="Delete auction ${escapeHTML(a.title)}">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    `;
  }

  function renderReports() {
    const reportStats = document.getElementById("reportContainer");
    const totalValuation = state.auctions.reduce((sum, a) => sum + a.currentPrice, 0);
    const closedRevenue = state.auctions
      .filter((a) => a.status === "ended" && a.bidsCount > 0)
      .reduce((sum, a) => sum + a.currentPrice, 0);
    const totalBids = state.bids.length;
    const avgBid = totalBids > 0
      ? Math.round(state.bids.reduce((sum, b) => sum + b.amount, 0) / totalBids)
      : 0;
    const highestBid = state.bids.reduce((max, b) => Math.max(max, b.amount), 0);

    if (reportStats) {
      reportStats.innerHTML = `
        <div class="stat-card">
          <div class="stat-icon"><i class="fas fa-coins"></i></div>
          <div><h3>Closed Revenue</h3><h2>${formatINR(closedRevenue)}</h2><span class="stat-meta">Completed lots</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon"><i class="fas fa-chart-line"></i></div>
          <div><h3>Total Lot Valuation</h3><h2>${formatINR(totalValuation)}</h2><span class="stat-meta">All active &amp; closed</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon"><i class="fas fa-calculator"></i></div>
          <div><h3>Average Bid</h3><h2>${formatINR(avgBid)}</h2><span class="stat-meta">${totalBids} total bids</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon"><i class="fas fa-award"></i></div>
          <div><h3>Highest Single Bid</h3><h2>${formatINR(highestBid)}</h2><span class="stat-meta">Peak offer</span></div>
        </div>
      `;
    }

    const chartEl = document.getElementById("reportsChart");
    if (chartEl) {
      const maxVal = Math.max(1, ...state.auctions.map((a) => a.currentPrice));
      chartEl.innerHTML = state.auctions
        .map((a) => {
          const pct = Math.max(6, Math.round((a.currentPrice / maxVal) * 100));
          return `
            <div class="bar-row">
              <div class="bar-row-header">
                <span>${escapeHTML(a.title)}</span>
                <span>${formatINR(a.currentPrice)}</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill" style="width: ${pct}%;"></div>
              </div>
            </div>
          `;
        })
        .join("");
    }

    const catEl = document.getElementById("categoryBreakdown");
    if (catEl) {
      const catTotals = {};
      state.auctions.forEach((a) => {
        if (!catTotals[a.category]) {
          catTotals[a.category] = { count: 0, value: 0 };
        }
        catTotals[a.category].count += 1;
        catTotals[a.category].value += a.currentPrice;
      });
      catEl.innerHTML = Object.entries(catTotals)
        .map(
          ([cat, info]) => `
          <div class="category-row">
            <div>
              <strong>${escapeHTML(cat)}</strong>
              <span class="stat-meta"> (${info.count} lot${info.count > 1 ? "s" : ""})</span>
            </div>
            <strong>${formatINR(info.value)}</strong>
          </div>
        `
        )
        .join("");
    }

    const tbody = document.getElementById("reportTableBody");
    if (tbody) {
      tbody.innerHTML = state.auctions
        .map(
          (a) => `
          <tr>
            <td>#${a.id}</td>
            <td>
              <div class="table-item-cell">
                <img class="table-thumb" src="${escapeHTML(resolveSafeImage(a.image))}" alt="${escapeHTML(a.title)}" loading="lazy">
                <strong>${escapeHTML(a.title)}</strong>
              </div>
            </td>
            <td>${escapeHTML(a.category)}</td>
            <td><span class="badge ${getStatusBadgeClass(a.status)}">${escapeHTML(a.status)}</span></td>
            <td>${formatINR(a.startPrice)}</td>
            <td>${formatINR(a.currentPrice)}</td>
            <td>${a.bidsCount}</td>
            <td>${escapeHTML(a.winner || a.highestBidder || "—")}</td>
          </tr>
        `
        )
        .join("");
    }
  }

  function renderActivePage() {
    switch (state.activePage) {
      case "dashboard": renderDashboard(); break;
      case "live-auction": renderLiveAuctions(); break;
      case "schedule": renderSchedule(); break;
      case "register-bidder": renderRegistration(); break;
      case "bidder-dashboard": renderBidderDashboard(); break;
      case "chat": renderChat(); break;
      case "notifications": renderNotifications(); break;
      case "admin": renderAdmin(); break;
      case "reports": renderReports(); break;
      case "login": renderLoginPage(); break;
      default: renderDashboard();
    }
  }

  function renderAll() {
    updateProfileHeader();
    updateNotificationBadges();
    updateAutoBidderButton();
    renderActivePage();
  }

  // Modal Dialog Helpers
  function openModal(title, bodyHTML) {
    const dialog = document.getElementById("appModal");
    const titleEl = document.getElementById("modalTitle");
    const bodyEl = document.getElementById("modalBody");
    if (!dialog || !titleEl || !bodyEl) return;
    titleEl.textContent = title;
    bodyEl.innerHTML = bodyHTML;
    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "true");
    }
  }

  function closeModal() {
    const dialog = document.getElementById("appModal");
    if (!dialog) return;
    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  }

  function openAuctionHistoryModal(auctionId) {
    const auction = state.auctions.find((a) => a.id === auctionId);
    if (!auction) return;
    const history = state.bids.filter((b) => b.auctionId === auctionId);

    const historyHTML = history.length
      ? history
          .map(
            (b) => `
            <div class="modal-history-item">
              <div>
                <strong>${escapeHTML(b.bidderName)}</strong>
                <div class="stat-meta">${escapeHTML(b.timestamp)}</div>
              </div>
              <div style="text-align:right;">
                <strong>${formatINR(b.amount)}</strong>
                <div><span class="badge ${getStatusBadgeClass(b.status)}">${escapeHTML(b.status)}</span></div>
              </div>
            </div>
          `
          )
          .join("")
      : `<p class="stat-meta">No bids have been placed on this lot yet.</p>`;

    openModal(
      `Lot #${auction.id}: ${auction.title}`,
      `
        <img class="modal-lot-preview" src="${escapeHTML(resolveSafeImage(auction.image))}" alt="${escapeHTML(auction.title)}">
        <p class="form-subtitle">${escapeHTML(auction.description)}</p>
        <div class="auction-price-row">
          <div>
            <span class="price-label">Current / Final Bid</span>
            <span class="current-price">${formatINR(auction.currentPrice)}</span>
          </div>
          <span class="badge ${getStatusBadgeClass(auction.status)}">${escapeHTML(auction.status)}</span>
        </div>
        <h4>Bid History (${history.length})</h4>
        <div class="modal-history-list">${historyHTML}</div>
      `
    );
  }

  function openEditAuctionModal(auctionId) {
    const auction = state.auctions.find((a) => a.id === auctionId);
    if (!auction) return;
    pendingEditImageDataUrl = "";
    const presets = [
      ["assets/images/luxury-watch.jpg", "Luxury Chronograph Watch"],
      ["assets/images/original-artwork.jpg", "Original Abstract Canvas"],
      ["assets/images/vintage-camera.jpg", "Vintage Rangefinder Camera"],
      ["assets/images/vintage-turntable.jpg", "Audiophile Vacuum Turntable"],
      ["assets/images/vintage-guitar.jpg", "1959 Sunburst Collector Guitar"],
      ["assets/images/classic-car.jpg", "Classic Sports Coupe"],
      ["assets/images/diamond-ring.jpg", "Solitaire Diamond Ring"],
      ["assets/images/antique-vase.jpg", "Imperial Porcelain Vase"]
    ];
    const categories = ["Watches", "Art", "Cameras", "Audio", "Instruments", "Automobiles", "Jewelry", "Antiques"];
    const isPreset = presets.some(([val]) => val === auction.image);

    openModal(
      `Edit Lot #${auction.id}`,
      `
        <form id="editAuctionForm" data-edit-id="${auction.id}">
          <div class="form-group">
            <label for="editAuctionTitle">Title</label>
            <input type="text" id="editAuctionTitle" value="${escapeHTML(auction.title)}" required maxlength="80">
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="editAuctionCategory">Category</label>
              <select id="editAuctionCategory">
                ${categories
                  .map(
                    (c) => `<option value="${c}" ${c === auction.category ? "selected" : ""}>${c}</option>`
                  )
                  .join("")}
              </select>
            </div>
            <div class="form-group">
              <label for="editAuctionCurrentPrice">Current Bid (₹)</label>
              <input type="number" id="editAuctionCurrentPrice" min="100" step="100" value="${auction.currentPrice}" required>
            </div>
          </div>
          <div class="form-group">
            <label for="editAuctionDesc">Description</label>
            <textarea id="editAuctionDesc" rows="2" required maxlength="240">${escapeHTML(auction.description)}</textarea>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="editAuctionImagePreset">Artwork Preset</label>
              <select id="editAuctionImagePreset">
                ${presets
                  .map(
                    ([val, label]) =>
                      `<option value="${val}" ${val === auction.image ? "selected" : ""}>${label}</option>`
                  )
                  .join("")}
              </select>
            </div>
            <div class="form-group">
              <label for="editAuctionImageUrl">Custom Image URL</label>
              <input type="url" id="editAuctionImageUrl" value="${!isPreset && auction.image.startsWith("http") ? escapeHTML(auction.image) : ""}" placeholder="https://...">
            </div>
          </div>
          <div class="image-upload-row">
            <div class="form-group" style="flex:1; margin-bottom:0;">
              <label for="editAuctionImageFile">Upload New Image</label>
              <input type="file" id="editAuctionImageFile" accept="image/*">
            </div>
            <img id="editAuctionImagePreview" class="image-preview-thumb" src="${escapeHTML(resolveSafeImage(auction.image))}" alt="Lot preview">
          </div>
          <div style="display:flex; gap:10px; justify-content:flex-end;">
            <button type="button" class="btn-outline" id="cancelEditBtn">Cancel</button>
            <button type="submit" class="btn-primary">Save Changes</button>
          </div>
        </form>
      `
    );
  }

  // CSV Export (RFC 4180 + Spreadsheet Formula Guard)
  function escapeCSVCell(value) {
    let str = String(value ?? "");
    if (/^[=+\-@\t\r]/.test(str)) {
      str = `'${str}`;
    }
    if (/[",\r\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  }

  function exportCSV() {
    const headers = [
      "Auction ID",
      "Title",
      "Category",
      "Status",
      "Starting Price (INR)",
      "Current/Final Price (INR)",
      "Bids Count",
      "Participants",
      "Leading/Winner"
    ];

    const rows = state.auctions.map((a) => [
      a.id,
      a.title,
      a.category,
      a.status,
      a.startPrice,
      a.currentPrice,
      a.bidsCount,
      a.participants,
      a.winner || a.highestBidder || "None"
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map(escapeCSVCell).join(","))
      .join("\r\n");

    const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `liveauction-report-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("CSV report exported successfully.", "success");
  }

  function exportJSON() {
    const payload = {
      exportedAt: new Date().toISOString(),
      summary: {
        totalAuctions: state.auctions.length,
        totalBids: state.bids.length,
        registeredBidders: state.bidders.length
      },
      auctions: state.auctions,
      bids: state.bids
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `liveauction-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("JSON backup exported successfully.", "success");
  }

  // Live 1-second Timer Tick
  function tickTimers() {
    let changed = false;
    const now = Date.now();

    state.auctions.forEach((auction) => {
      const remaining = Math.max(0, auction.endTime - now);
      const timerEl = document.getElementById(`timer-${auction.id}`);
      if (timerEl) {
        if (auction.status === "ended") {
          timerEl.textContent = "Closed";
          timerEl.classList.remove("urgent");
        } else {
          timerEl.textContent = formatCountdown(remaining);
          timerEl.classList.toggle("urgent", auction.status === "active" && remaining < 60000);
        }
      }

      if (auction.status === "active" && remaining === 0) {
        finalizeAuction(auction);
        changed = true;
      }
    });

    if (changed) {
      persistAll();
      renderActivePage();
    }
  }

  // Event Binding
  function bindEvents() {
    // Sidebar navigation & hash routing
    document.getElementById("sidebarNav")?.addEventListener("click", (e) => {
      const link = e.target.closest("a[data-page]");
      if (!link) return;
      e.preventDefault();
      navigateTo(link.dataset.page);
    });

    window.addEventListener("hashchange", () => {
      const hashPage = window.location.hash.replace("#", "");
      if (PAGE_META[hashPage]) {
        navigateTo(hashPage);
      }
    });

    // Global delegated clicks (buttons across dynamically rendered cards/tables)
    document.addEventListener("click", (e) => {
      const gotoBtn = e.target.closest("[data-goto]");
      if (gotoBtn) {
        e.preventDefault();
        navigateTo(gotoBtn.dataset.goto);
        return;
      }

      const quickBidBtn = e.target.closest("[data-quick-bid]");
      if (quickBidBtn) {
        const id = Number(quickBidBtn.dataset.quickBid);
        const inc = Number(quickBidBtn.dataset.inc);
        const auction = state.auctions.find((a) => a.id === id);
        if (auction) placeBid(id, auction.currentPrice + inc);
        return;
      }

      const placeBidBtn = e.target.closest("[data-place-bid]");
      if (placeBidBtn) {
        placeBid(Number(placeBidBtn.dataset.placeBid));
        return;
      }

      const historyBtn = e.target.closest("[data-open-history]");
      if (historyBtn) {
        openAuctionHistoryModal(Number(historyBtn.dataset.openHistory));
        return;
      }

      const chatBtn = e.target.closest("[data-open-room-chat]");
      if (chatBtn) {
        state.filters.chatRoom = `auction-${chatBtn.dataset.openRoomChat}`;
        navigateTo("chat");
        return;
      }

      const remindBtn = e.target.closest("[data-remind-auction]");
      if (remindBtn) {
        const auction = state.auctions.find((a) => a.id === Number(remindBtn.dataset.remindAuction));
        if (auction) {
          addNotification("system", `Reminder set for upcoming lot "${auction.title}".`);
          showToast(`Reminder set for ${auction.title}`, "success");
        }
        return;
      }

      const switchBtn = e.target.closest("[data-switch-bidder]");
      if (switchBtn) {
        const bidder = state.bidders.find((b) => b.email === switchBtn.dataset.switchBidder);
        if (bidder) {
          state.currentUser = bidder;
          saveJSON(STORAGE_KEYS.CURRENT_USER, state.currentUser);
          renderAll();
          showToast(`Signed in as ${bidder.name}`, "success");
        }
        return;
      }

      if (e.target.closest("#logoutBtn")) {
        state.currentUser = null;
        saveJSON(STORAGE_KEYS.CURRENT_USER, null);
        renderAll();
        showToast("Signed out to Guest mode.", "info");
        return;
      }

      const markReadBtn = e.target.closest("[data-mark-read]");
      if (markReadBtn) {
        const id = Number(markReadBtn.dataset.markRead);
        const notif = state.notifications.find((n) => n.id === id);
        if (notif) notif.read = true;
        saveJSON(STORAGE_KEYS.NOTIFICATIONS, state.notifications);
        updateNotificationBadges();
        renderNotifications();
        return;
      }

      const quickChatBtn = e.target.closest("[data-chat-quick]");
      if (quickChatBtn) {
        const input = document.getElementById("chatInput");
        if (input) {
          input.value = quickChatBtn.dataset.chatQuick;
          input.focus();
        }
        return;
      }

      // Admin controls
      const editBtn = e.target.closest("[data-admin-edit]");
      if (editBtn) {
        openEditAuctionModal(Number(editBtn.dataset.adminEdit));
        return;
      }

      if (e.target.closest("#cancelEditBtn")) {
        closeModal();
        return;
      }

      const watchlistBtn = e.target.closest("[data-toggle-watchlist]");
      if (watchlistBtn) {
        const id = Number(watchlistBtn.dataset.toggleWatchlist);
        const idx = state.watchlist.indexOf(id);
        if (idx >= 0) {
          state.watchlist.splice(idx, 1);
          showToast("Removed from Watchlist.", "info");
        } else {
          state.watchlist.push(id);
          showToast("Saved to Watchlist.", "success");
        }
        saveJSON(STORAGE_KEYS.WATCHLIST, state.watchlist);
        renderActivePage();
        return;
      }

      const startBtn = e.target.closest("[data-admin-start]");
      if (startBtn) {
        const auction = state.auctions.find((a) => a.id === Number(startBtn.dataset.adminStart));
        if (auction) {
          auction.status = "active";
          auction.winner = null;
          if (auction.endTime <= Date.now()) {
            auction.endTime = Date.now() + 15 * 60 * 1000;
          }
          syncBidStatusesForAuction(auction);
          addNotification("system", `Admin started auction "${auction.title}".`);
          persistAll();
          renderAll();
          showToast(`Started "${auction.title}"`, "success");
        }
        return;
      }

      const stopBtn = e.target.closest("[data-admin-stop]");
      if (stopBtn) {
        const auction = state.auctions.find((a) => a.id === Number(stopBtn.dataset.adminStop));
        if (auction) {
          auction.status = "ended";
          syncBidStatusesForAuction(auction);
          addNotification("system", `Admin stopped auction "${auction.title}".`);
          persistAll();
          renderAll();
          showToast(`Stopped "${auction.title}"`, "warning");
        }
        return;
      }

      const extendBtn = e.target.closest("[data-admin-extend]");
      if (extendBtn) {
        const auction = state.auctions.find((a) => a.id === Number(extendBtn.dataset.adminExtend));
        if (auction) {
          const base = Math.max(Date.now(), auction.endTime);
          auction.endTime = base + 5 * 60 * 1000;
          if (auction.status === "ended") auction.status = "active";
          persistAll();
          renderAll();
          showToast(`Extended "${auction.title}" by 5 minutes.`, "success");
        }
        return;
      }

      const winnerBtn = e.target.closest("[data-admin-winner]");
      if (winnerBtn) {
        const auction = state.auctions.find((a) => a.id === Number(winnerBtn.dataset.adminWinner));
        if (auction) {
          finalizeAuction(auction, true);
          persistAll();
          renderAll();
          openModal(
            "Winner Announcement",
            auction.winner
              ? `<p><strong>${escapeHTML(auction.winner)}</strong> has been officially declared the winner of <strong>${escapeHTML(auction.title)}</strong> with a winning bid of <strong>${formatINR(auction.currentPrice)}</strong>!</p>`
              : `<p>Auction <strong>${escapeHTML(auction.title)}</strong> closed with no recorded bids.</p>`
          );
        }
        return;
      }

      const delBtn = e.target.closest("[data-admin-delete]");
      if (delBtn) {
        const id = Number(delBtn.dataset.adminDelete);
        const auction = state.auctions.find((a) => a.id === id);
        if (!auction) return;
        openModal(
          "Confirm Deletion",
          `
            <p>Are you sure you want to delete <strong>${escapeHTML(auction.title)}</strong>?</p>
            <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:18px;">
              <button type="button" class="btn-outline" id="cancelDeleteBtn">Cancel</button>
              <button type="button" class="btn-primary" id="confirmDeleteBtn" data-delete-id="${id}">Delete Auction</button>
            </div>
          `
        );
        return;
      }

      if (e.target.closest("#cancelDeleteBtn")) {
        closeModal();
        return;
      }

      const confirmDel = e.target.closest("#confirmDeleteBtn");
      if (confirmDel) {
        const id = Number(confirmDel.dataset.deleteId);
        state.auctions = state.auctions.filter((a) => a.id !== id);
        state.watchlist = state.watchlist.filter((wid) => wid !== id);
        if (state.filters.chatRoom === `auction-${id}`) {
          state.filters.chatRoom = "general";
        }
        persistAll();
        closeModal();
        renderAll();
        showToast("Auction deleted.", "info");
      }
    });

    // Topbar & Sidebar controls
    document.getElementById("menuToggle")?.addEventListener("click", openMobileSidebar);
    document.getElementById("sidebarClose")?.addEventListener("click", closeMobileSidebar);
    document.getElementById("sidebarBackdrop")?.addEventListener("click", closeMobileSidebar);

    document.getElementById("themeToggle")?.addEventListener("click", () => {
      state.darkMode = !state.darkMode;
      saveJSON(STORAGE_KEYS.THEME, state.darkMode);
      applyTheme();
    });

    document.getElementById("simBotToggle")?.addEventListener("click", () => {
      state.autoBiddersEnabled = !state.autoBiddersEnabled;
      saveJSON(STORAGE_KEYS.AUTOBID, state.autoBiddersEnabled);
      updateAutoBidderButton();
      showToast(
        `Simulated auto-bidders ${state.autoBiddersEnabled ? "enabled" : "paused"}.`,
        "info"
      );
    });

    document.getElementById("topbarBellBtn")?.addEventListener("click", () => {
      navigateTo("notifications");
    });

    document.getElementById("profileChip")?.addEventListener("click", () => {
      navigateTo(state.currentUser ? "bidder-dashboard" : "login");
    });

    // Live Auction Filters
    document.getElementById("auctionSearch")?.addEventListener("input", (e) => {
      state.filters.auctionSearch = e.target.value;
      renderLiveAuctions();
    });
    document.getElementById("auctionCategoryFilter")?.addEventListener("change", (e) => {
      state.filters.auctionCategory = e.target.value;
      renderLiveAuctions();
    });
    document.getElementById("auctionStatusFilter")?.addEventListener("change", (e) => {
      state.filters.auctionStatus = e.target.value;
      renderLiveAuctions();
    });
    document.getElementById("auctionSort")?.addEventListener("change", (e) => {
      state.filters.auctionSort = e.target.value;
      renderLiveAuctions();
    });
    document.getElementById("watchlistOnlyBtn")?.addEventListener("click", (e) => {
      state.filters.watchlistOnly = !state.filters.watchlistOnly;
      const btn = e.currentTarget;
      btn.classList.toggle("active", state.filters.watchlistOnly);
      btn.setAttribute("aria-pressed", String(state.filters.watchlistOnly));
      renderLiveAuctions();
    });
    document.getElementById("adminSearch")?.addEventListener("input", (e) => {
      state.filters.adminSearch = e.target.value;
      renderAdmin();
    });

    // Schedule Filters
    document.getElementById("scheduleFilterTabs")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-status]");
      if (!btn) return;
      state.filters.scheduleStatus = btn.dataset.status;
      document.querySelectorAll("#scheduleFilterTabs .pill-tab").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      renderSchedule();
    });

    document.getElementById("scheduleSearch")?.addEventListener("input", (e) => {
      state.filters.scheduleSearch = e.target.value;
      renderSchedule();
    });

    // Shared Registration & Login Helpers
    const handleBidderRegistration = ({ name, email, phone, city }) => {
      if (name.length < 2) return { ok: false, field: "name", message: "Please enter at least 2 characters." };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return { ok: false, field: "email", message: "Please enter a valid email address." };
      }
      if (!/^[0-9]{10}$/.test(phone)) {
        return { ok: false, field: "phone", message: "Phone number must be exactly 10 digits." };
      }
      if (state.bidders.some((b) => b.email === email)) {
        return { ok: false, field: "email", message: "This email is already registered. Please sign in instead." };
      }
      const newBidder = {
        id: Date.now(),
        name,
        email,
        phone,
        city: city || "India",
        joinedAt: new Date().toLocaleString()
      };
      state.bidders.unshift(newBidder);
      state.currentUser = newBidder;
      addNotification("system", `Welcome ${name}! Your bidder account is verified and signed in.`);
      persistAll();
      renderAll();
      showToast(`Registered & signed in as ${name}`, "success");
      return { ok: true, bidder: newBidder };
    };

    const handleBidderLogin = (email) => {
      const cleanEmail = email.trim().toLowerCase();
      const found = state.bidders.find((b) => b.email === cleanEmail);
      if (!found) {
        showToast("No registered bidder found with that email.", "error");
        return null;
      }
      state.currentUser = found;
      saveJSON(STORAGE_KEYS.CURRENT_USER, state.currentUser);
      renderAll();
      showToast(`Welcome back, ${found.name}!`, "success");
      return found;
    };

    // Registration Form (#register-bidder)
    document.getElementById("registrationForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const msgEl = document.getElementById("registrationMessage");
      const errName = document.getElementById("errorBidderName");
      const errEmail = document.getElementById("errorBidderEmail");
      const errPhone = document.getElementById("errorBidderPhone");
      errName.textContent = "";
      errEmail.textContent = "";
      errPhone.textContent = "";
      msgEl.className = "inline-alert";
      msgEl.textContent = "";

      const res = handleBidderRegistration({
        name: document.getElementById("bidderName").value.trim(),
        email: document.getElementById("bidderEmail").value.trim().toLowerCase(),
        phone: document.getElementById("bidderPhone").value.trim(),
        city: document.getElementById("bidderCity").value.trim()
      });

      if (!res.ok) {
        if (res.field === "name") errName.textContent = res.message;
        if (res.field === "email") errEmail.textContent = res.message;
        if (res.field === "phone") errPhone.textContent = res.message;
        return;
      }
      e.target.reset();
      msgEl.className = "inline-alert success";
      msgEl.textContent = `Account created and signed in as ${res.bidder.name}!`;
    });

    // Quick Login Form (#register-bidder)
    document.getElementById("loginForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailEl = document.getElementById("loginEmail");
      if (handleBidderLogin(emailEl.value)) {
        e.target.reset();
      } else {
        emailEl.focus();
      }
    });

    // Separate Login / Register Page Forms (#login)
    document.getElementById("separateLoginForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const msgEl = document.getElementById("separateLoginMessage");
      const found = handleBidderLogin(document.getElementById("separateLoginEmail").value);
      if (!msgEl) return;
      if (found) {
        e.target.reset();
        msgEl.className = "inline-alert success";
        msgEl.textContent = `Signed in as ${found.name}!`;
      } else {
        msgEl.className = "inline-alert error";
        msgEl.textContent = "Account not found. Please create an account on the right.";
      }
    });

    document.getElementById("separateLogoutBtn")?.addEventListener("click", () => {
      state.currentUser = null;
      saveJSON(STORAGE_KEYS.CURRENT_USER, null);
      renderAll();
      const msgEl = document.getElementById("separateLoginMessage");
      if (msgEl) {
        msgEl.className = "inline-alert success";
        msgEl.textContent = "Logged out to Guest mode.";
      }
      showToast("Signed out to Guest mode.", "info");
    });

    document.getElementById("separateRegisterForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const msgEl = document.getElementById("separateRegisterMessage");
      msgEl.className = "inline-alert";
      msgEl.textContent = "";

      const res = handleBidderRegistration({
        name: document.getElementById("separateRegisterName").value.trim(),
        email: document.getElementById("separateRegisterEmail").value.trim().toLowerCase(),
        phone: document.getElementById("separateRegisterPhone").value.trim(),
        city: document.getElementById("separateRegisterCity").value.trim()
      });

      if (!res.ok) {
        msgEl.className = "inline-alert error";
        msgEl.textContent = res.message;
        return;
      }
      e.target.reset();
      msgEl.className = "inline-alert success";
      msgEl.textContent = `Account created and signed in as ${res.bidder.name}!`;
    });

    // Bidder Dashboard Bid History Filter
    document.getElementById("myBidsFilterTabs")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-bid-status]");
      if (!btn) return;
      state.filters.myBidsStatus = btn.dataset.bidStatus;
      document.querySelectorAll("#myBidsFilterTabs .pill-tab").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      renderBidderDashboard();
    });

    // Chat Controls
    document.getElementById("chatRoomSelect")?.addEventListener("change", (e) => {
      state.filters.chatRoom = e.target.value;
      renderChat();
    });

    document.getElementById("chatForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("chatInput");
      const text = input.value.trim();
      if (!text) return;

      if (state.filters.chatRoom === "ai-assistant") {
        input.value = "";
        submitAiMessage(text);
        return;
      }

      const author = state.currentUser ? state.currentUser.name : "Guest User";
      const email = state.currentUser ? state.currentUser.email : "guest";
      const targetRoom = state.filters.chatRoom;

      state.chatMessages.push({
        id: Date.now(),
        room: targetRoom,
        author,
        email,
        text,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        isSystem: false
      });

      if (state.chatMessages.length > 100) {
        state.chatMessages.shift();
      }
      saveJSON(STORAGE_KEYS.CHAT, state.chatMessages);
      input.value = "";
      renderChat();

      // Auto-respond in Floor Chat using AI for bid commands/questions, or simulated bidder reaction
      const lower = text.toLowerCase();
      const isBidOrAiQuery =
        /(?:just\s+placed|placed?|bid|offer)\s*(?:of\s*)?(?:₹|\$|rs\.?|inr)?\s*[\d,]{3,}/i.test(lower) ||
        lower.includes("@ai") ||
        lower.includes("?") ||
        /\b(live|active|ending|soon|under|recommend|status|report|revenue|price|timer)\b/.test(lower);

      setTimeout(() => {
        if (isBidOrAiQuery) {
          const roomLotId = targetRoom.startsWith("auction-")
            ? Number(targetRoom.replace("auction-", ""))
            : null;
          const aiInput = roomLotId && !findLotFromText(text) ? `${text} #${roomLotId}` : text;
          const reply = generateAIReply(aiInput);
          state.chatMessages.push({
            id: Date.now() + 1,
            room: targetRoom,
            author: "LiveAuction AI",
            email: "ai@liveauction.local",
            text: reply.text,
            bullets: reply.bullets || [],
            actions: reply.actions || [],
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            isSystem: false,
            isAi: true
          });
        } else {
          const bot = SIMULATED_BOTS[Math.floor(Math.random() * SIMULATED_BOTS.length)];
          const replies = [
            "Exciting bidding action today!",
            "Watching the timer closely on this round.",
            "Good luck to everyone on the floor!",
            "Let's see who takes the lead next."
          ];
          state.chatMessages.push({
            id: Date.now() + 1,
            room: targetRoom,
            author: bot.name,
            email: bot.email,
            text: replies[Math.floor(Math.random() * replies.length)],
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            isSystem: false
          });
        }
        if (state.chatMessages.length > 100) {
          state.chatMessages.shift();
        }
        saveJSON(STORAGE_KEYS.CHAT, state.chatMessages);
        if (state.activePage === "chat") renderChat();
      }, 450);
    });

    document.getElementById("chatMessages")?.addEventListener("click", handleAiActionClick);

    // Notifications Controls
    document.getElementById("notificationFilterTabs")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-notif-filter]");
      if (!btn) return;
      state.filters.notificationFilter = btn.dataset.notifFilter;
      document.querySelectorAll("#notificationFilterTabs .pill-tab").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      renderNotifications();
    });

    document.getElementById("markAllReadBtn")?.addEventListener("click", () => {
      state.notifications.forEach((n) => {
        n.read = true;
      });
      saveJSON(STORAGE_KEYS.NOTIFICATIONS, state.notifications);
      updateNotificationBadges();
      renderNotifications();
      showToast("All notifications marked as read.", "info");
    });

    document.getElementById("clearNotificationsBtn")?.addEventListener("click", () => {
      state.notifications = [];
      saveJSON(STORAGE_KEYS.NOTIFICATIONS, state.notifications);
      updateNotificationBadges();
      renderNotifications();
      showToast("Notifications cleared.", "info");
    });

    // Admin Create Auction Image Preview & File Upload
    const syncCreatePreview = () => {
      const preview = document.getElementById("newAuctionImagePreview");
      const urlVal = document.getElementById("newAuctionImageUrl")?.value.trim();
      const presetVal = document.getElementById("newAuctionImage")?.value;
      if (!preview) return;
      if (pendingCreateImageDataUrl) {
        preview.src = pendingCreateImageDataUrl;
      } else if (urlVal && isSafeImageSource(urlVal)) {
        preview.src = urlVal;
      } else if (presetVal) {
        preview.src = presetVal;
      }
    };

    document.getElementById("newAuctionImage")?.addEventListener("change", () => {
      pendingCreateImageDataUrl = "";
      syncCreatePreview();
    });
    document.getElementById("newAuctionImageUrl")?.addEventListener("input", () => {
      pendingCreateImageDataUrl = "";
      syncCreatePreview();
    });
    document.getElementById("newAuctionImageFile")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file || !file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string" && isSafeImageSource(reader.result)) {
          pendingCreateImageDataUrl = reader.result;
          syncCreatePreview();
        }
      };
      reader.readAsDataURL(file);
    });

    // Modal Edit Auction live image & submit handling (delegated)
    document.getElementById("modalBody")?.addEventListener("change", (e) => {
      if (e.target.id === "editAuctionImagePreset") {
        pendingEditImageDataUrl = "";
        const preview = document.getElementById("editAuctionImagePreview");
        if (preview) preview.src = e.target.value;
      } else if (e.target.id === "editAuctionImageFile") {
        const file = e.target.files?.[0];
        if (!file || !file.type.startsWith("image/")) return;
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === "string" && isSafeImageSource(reader.result)) {
            pendingEditImageDataUrl = reader.result;
            const preview = document.getElementById("editAuctionImagePreview");
            if (preview) preview.src = reader.result;
          }
        };
        reader.readAsDataURL(file);
      }
    });

    document.getElementById("modalBody")?.addEventListener("input", (e) => {
      if (e.target.id === "editAuctionImageUrl") {
        const val = e.target.value.trim();
        const preview = document.getElementById("editAuctionImagePreview");
        if (preview && isSafeImageSource(val)) {
          pendingEditImageDataUrl = "";
          preview.src = val;
        }
      }
    });

    document.getElementById("modalBody")?.addEventListener("submit", (e) => {
      if (e.target.id !== "editAuctionForm") return;
      e.preventDefault();
      const id = Number(e.target.dataset.editId);
      const auction = state.auctions.find((a) => a.id === id);
      if (!auction) return;

      const title = document.getElementById("editAuctionTitle").value.trim();
      const category = document.getElementById("editAuctionCategory").value;
      const desc = document.getElementById("editAuctionDesc").value.trim();
      const price = Number(document.getElementById("editAuctionCurrentPrice").value);
      const preset = document.getElementById("editAuctionImagePreset").value;
      const customUrl = document.getElementById("editAuctionImageUrl").value.trim();

      if (title.length < 3 || desc.length < 5 || !Number.isFinite(price) || price < 100) {
        showToast("Please enter valid lot details.", "error");
        return;
      }

      let nextImage = auction.image;
      if (pendingEditImageDataUrl) {
        nextImage = pendingEditImageDataUrl;
      } else if (customUrl && isSafeImageSource(customUrl)) {
        nextImage = customUrl;
      } else if (preset) {
        nextImage = preset;
      }

      auction.title = title;
      auction.category = category;
      auction.description = desc;
      auction.currentPrice = Math.round(price);
      auction.image = resolveSafeImage(nextImage);

      state.bids.forEach((b) => {
        if (b.auctionId === auction.id) b.auctionTitle = title;
      });

      pendingEditImageDataUrl = "";
      persistAll();
      closeModal();
      renderAll();
      showToast(`Updated "${title}"`, "success");
    });

    // Admin Create Auction Form
    document.getElementById("createAuctionForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("newAuctionTitle").value.trim();
      const category = document.getElementById("newAuctionCategory").value;
      const desc = document.getElementById("newAuctionDesc").value.trim();
      const price = Number(document.getElementById("newAuctionPrice").value);
      const durationMin = Number(document.getElementById("newAuctionDuration").value);
      const status = document.getElementById("newAuctionStatus").value;
      const presetImage = document.getElementById("newAuctionImage").value;
      const customUrl = document.getElementById("newAuctionImageUrl")?.value.trim();

      const chosenImage = pendingCreateImageDataUrl
        ? pendingCreateImageDataUrl
        : customUrl && isSafeImageSource(customUrl)
          ? customUrl
          : presetImage;

      if (title.length < 3 || desc.length < 5 || !Number.isFinite(price) || price < 100 || durationMin < 1) {
        showToast("Please complete all auction fields with valid values.", "error");
        return;
      }

      const nextId = state.auctions.reduce((max, a) => Math.max(max, a.id), 100) + 1;
      const now = Date.now();
      const startTime = status === "active" ? now : now + 30 * 60 * 1000;
      const endTime = startTime + durationMin * 60 * 1000;

      const newAuction = {
        id: nextId,
        title,
        category,
        description: desc,
        startPrice: Math.round(price),
        currentPrice: Math.round(price),
        startTime,
        endTime,
        status,
        bidsCount: 0,
        participants: 1,
        highestBidder: null,
        highestBidderEmail: null,
        winner: null,
        image: resolveSafeImage(chosenImage)
      };

    state.auctions.unshift(newAuction);
      pendingCreateImageDataUrl = "";
      addNotification("system", `New auction lot created: "${title}" (${status}).`);
      persistAll();
      e.target.reset();
      const preview = document.getElementById("newAuctionImagePreview");
      if (preview) preview.src = "assets/images/luxury-watch.jpg";
      renderAll();
      showToast(`Launched "${title}"`, "success");
    });

    // AI Chat Assistant Controls
    document.getElementById("aiFabBtn")?.addEventListener("click", toggleAiChat);
    document.getElementById("openAiFromChatBtn")?.addEventListener("click", openAiChat);
    document.getElementById("aiCloseBtn")?.addEventListener("click", closeAiChat);
    document.getElementById("aiClearBtn")?.addEventListener("click", () => {
      state.aiMessages = createSeedAiChat();
      saveJSON(STORAGE_KEYS.AI_CHAT, state.aiMessages);
      renderAiChat();
      showToast("AI conversation cleared.", "info");
    });

    document.getElementById("aiPromptChips")?.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-ai-prompt]");
      if (chip) {
        submitAiMessage(chip.dataset.aiPrompt);
      }
    });

    document.getElementById("aiChatForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("aiChatInput");
      const text = input?.value.trim();
      if (!text) return;
      input.value = "";
      submitAiMessage(text);
    });

    document.getElementById("aiChatMessages")?.addEventListener("click", handleAiActionClick);

    // Admin Reset Demo Data
    document.getElementById("resetDemoBtn")?.addEventListener("click", () => {
      state.auctions = createSeedAuctions();
      state.bids = createSeedBids();
      state.bidders = createSeedBidders();
      state.notifications = createSeedNotifications();
      state.chatMessages = createSeedChat();
      state.aiMessages = createSeedAiChat();
      state.watchlist = [];
      persistAll();
      renderAll();
      renderAiChat();
      showToast("Demo auction data restored.", "info");
    });

    // CSV & JSON Export
    document.getElementById("exportCsvBtn")?.addEventListener("click", exportCSV);
    document.getElementById("exportJsonBtn")?.addEventListener("click", exportJSON);

    // Modal Close
    document.getElementById("modalCloseBtn")?.addEventListener("click", closeModal);
    document.getElementById("appModal")?.addEventListener("click", (e) => {
      if (e.target === e.currentTarget) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeMobileSidebar();
        closeAiChat();
      }
    });
  }

  // AI Auction Assistant Engine
  function openAiChat() {
    const panel = document.getElementById("aiChatPanel");
    const fab = document.getElementById("aiFabBtn");
    if (!panel) return;
    panel.hidden = false;
    fab?.setAttribute("aria-expanded", "true");
    renderAiChat();
    document.getElementById("aiChatInput")?.focus();
  }

  function closeAiChat() {
    const panel = document.getElementById("aiChatPanel");
    const fab = document.getElementById("aiFabBtn");
    if (!panel) return;
    panel.hidden = true;
    fab?.setAttribute("aria-expanded", "false");
  }

  function toggleAiChat() {
    const panel = document.getElementById("aiChatPanel");
    if (!panel) return;
    if (panel.hidden) {
      openAiChat();
    } else {
      closeAiChat();
    }
  }

  function handleAiActionClick(e) {
    const confirmBidBtn = e.target.closest("[data-ai-confirm-bid]");
    if (confirmBidBtn) {
      const auctionId = Number(confirmBidBtn.dataset.aiConfirmBid);
      const amount = Number(confirmBidBtn.dataset.amount);
      placeBid(auctionId, amount);
      return;
    }
    if (e.target.closest("[data-ai-export]")) {
      exportCSV();
      return;
    }
    if (e.target.closest("[data-ai-theme]")) {
      state.darkMode = !state.darkMode;
      saveJSON(STORAGE_KEYS.THEME, state.darkMode);
      applyTheme();
      showToast(`Switched to ${state.darkMode ? "Dark" : "Light"} mode.`, "info");
    }
  }

  function findLotFromText(text) {
    const q = text.toLowerCase();
    const idMatch = q.match(/#?(\d{3})/);
    if (idMatch) {
      const byId = state.auctions.find((a) => a.id === Number(idMatch[1]));
      if (byId) return byId;
    }
    const keywords = [
      ["watch", 101],
      ["chronograph", 101],
      ["canvas", 102],
      ["art", 102],
      ["painting", 102],
      ["camera", 103],
      ["rangefinder", 103],
      ["car", 104],
      ["coupe", 104],
      ["tourer", 104],
      ["ring", 105],
      ["diamond", 105],
      ["vase", 106],
      ["porcelain", 106],
      ["turntable", 107],
      ["audio", 107],
      ["vinyl", 107],
      ["guitar", 108],
      ["instrument", 108]
    ];
    for (const [kw, id] of keywords) {
      if (q.includes(kw)) {
        const found = state.auctions.find((a) => a.id === id);
        if (found) return found;
      }
    }
    return (
      state.auctions.find((a) =>
        a.title
          .toLowerCase()
          .split(/\s+/)
          .some((word) => word.length >= 4 && q.includes(word))
      ) || null
    );
  }

  function generateAIReply(rawQuery) {
    const q = rawQuery.trim().toLowerCase();
    const now = Date.now();
    const active = state.auctions.filter((a) => a.status === "active" && a.endTime > now);
    const upcoming = state.auctions.filter((a) => a.status === "upcoming");
    const ended = state.auctions.filter((a) => a.status === "ended");

    // 1. Direct bid intent e.g. "bid 42000 on watch" or "just placed $200000 on classic rangefinder film camera"
    const bidAmountMatch = q.match(
      /(?:just\s+placed|placed?|bid|offer)\s*(?:of\s*)?(?:₹|\$|rs\.?|inr)?\s*([\d,]{3,10})/i
    );
    const matchedLot = findLotFromText(q);
    if (bidAmountMatch && matchedLot) {
      const offer = Number(bidAmountMatch[1].replace(/,/g, ""));
      if (matchedLot.status !== "active") {
        return {
          text: `"${matchedLot.title}" is currently ${matchedLot.status}, so live bidding is not open yet.`,
          actions: [{ type: "goto", label: "Check Schedule", target: "schedule" }]
        };
      }
      if (!Number.isFinite(offer) || offer <= matchedLot.currentPrice) {
        const suggested = matchedLot.currentPrice + 1000;
        return {
          text: `Your offer of ${formatINR(offer)} must exceed the current bid of ${formatINR(matchedLot.currentPrice)} on ${matchedLot.title}.`,
          actions: [
            { type: "confirmBid", label: `Confirm ${formatINR(suggested)} Bid`, auctionId: matchedLot.id, amount: suggested }
          ]
        };
      }
      return {
        text: `Got it! Click below to officially place ${formatINR(offer)} on "${matchedLot.title}" (current bid: ${formatINR(matchedLot.currentPrice)}).`,
        actions: [
          { type: "confirmBid", label: `Confirm ${formatINR(offer)} Bid`, auctionId: matchedLot.id, amount: offer },
          { type: "history", label: "View Bid History", auctionId: matchedLot.id }
        ]
      };
    }

    // 2. Ending soonest
    if (q.includes("ending") || q.includes("soon") || q.includes("urgent") || q.includes("timer")) {
      if (active.length === 0) {
        return {
          text: "No auctions are currently active right now. Check the Schedule or launch one in the Admin Panel.",
          actions: [{ type: "goto", label: "Open Schedule", target: "schedule" }]
        };
      }
      const soonest = [...active].sort((a, b) => a.endTime - b.endTime)[0];
      const rem = formatCountdown(soonest.endTime - now);
      return {
        text: `The lot ending soonest is "${soonest.title}" with ${rem} remaining.`,
        bullets: [
          `Current Bid: ${formatINR(soonest.currentPrice)} (${soonest.bidsCount} bids)`,
          `Current Leader: ${soonest.highestBidder || "None"}`
        ],
        actions: [
          { type: "confirmBid", label: `Quick Bid ${formatINR(soonest.currentPrice + 1000)}`, auctionId: soonest.id, amount: soonest.currentPrice + 1000 },
          { type: "goto", label: "Open Live Room", target: "live-auction" }
        ]
      };
    }

    // 3. Budget / under X / recommend
    if (q.includes("under") || q.includes("budget") || q.includes("cheap") || q.includes("recommend")) {
      const budgetMatch = q.match(/(\d[\d,]{2,})/);
      const maxBudget = budgetMatch ? Number(budgetMatch[1].replace(/,/g, "")) : 50000;
      const matches = active.filter((a) => a.currentPrice <= maxBudget);
      if (matches.length === 0) {
        return {
          text: `All active lots are currently above ${formatINR(maxBudget)}.`,
          bullets: active.map((a) => `${a.title}: ${formatINR(a.currentPrice)}`),
          actions: [{ type: "goto", label: "Browse All Lots", target: "live-auction" }]
        };
      }
      return {
        text: `Here are ${matches.length} active lot(s) under ${formatINR(maxBudget)}:`,
        bullets: matches.map((a) => `${a.title} (${a.category}) — ${formatINR(a.currentPrice)} • ${formatCountdown(a.endTime - now)} left`),
        actions: [{ type: "goto", label: "Enter Live Room", target: "live-auction" }]
      };
    }

    // 4. Specific lot inquiry
    if (matchedLot) {
      const rem = matchedLot.status === "ended" ? "Closed" : formatCountdown(Math.max(0, matchedLot.endTime - now));
      const actions = [{ type: "history", label: "Inspect Bid History", auctionId: matchedLot.id }];
      if (matchedLot.status === "active") {
        actions.unshift({
          type: "confirmBid",
          label: `Quick Bid ${formatINR(matchedLot.currentPrice + 1000)}`,
          auctionId: matchedLot.id,
          amount: matchedLot.currentPrice + 1000
        });
      }
      return {
        text: `Lot #${matchedLot.id} — ${matchedLot.title} (${matchedLot.category})`,
        bullets: [
          `Status: ${matchedLot.status.toUpperCase()} • Time Left: ${rem}`,
          `Current Price: ${formatINR(matchedLot.currentPrice)} (Start: ${formatINR(matchedLot.startPrice)})`,
          `Bids: ${matchedLot.bidsCount} • Leading/Winner: ${matchedLot.winner || matchedLot.highestBidder || "None"}`
        ],
        actions
      };
    }

    // 5. My bids / account status
    if (q.includes("my bid") || q.includes("winning") || q.includes("outbid") || q.includes("status") || q.includes("account")) {
      if (!state.currentUser) {
        return {
          text: "You are browsing as a Guest User. Sign in or register a bidder account to track your winning and outbid lots.",
          actions: [{ type: "goto", label: "Register / Sign In", target: "register-bidder" }]
        };
      }
      const myBids = state.bids.filter((b) => b.bidderEmail === state.currentUser.email);
      const winning = myBids.filter((b) => b.status === "winning" || b.status === "won");
      const outbid = myBids.filter((b) => b.status === "outbid");
      return {
        text: `Bid summary for ${state.currentUser.name}:`,
        bullets: [
          `Total Bids Placed: ${myBids.length}`,
          `Winning / Won: ${winning.length}`,
          `Outbid Alerts: ${outbid.length}`
        ],
        actions: [
          { type: "goto", label: "Open Bidder Dashboard", target: "bidder-dashboard" },
          { type: "goto", label: "Live Auction Room", target: "live-auction" }
        ]
      };
    }

    // 6. Reports / revenue / analytics
    if (q.includes("report") || q.includes("revenue") || q.includes("analytics") || q.includes("csv") || q.includes("stat")) {
      const totalVal = state.auctions.reduce((s, a) => s + a.currentPrice, 0);
      const closedRev = ended.reduce((s, a) => s + (a.bidsCount > 0 ? a.currentPrice : 0), 0);
      return {
        text: "LiveAuction Analytics Snapshot:",
        bullets: [
          `Active Lots: ${active.length} • Upcoming: ${upcoming.length} • Completed: ${ended.length}`,
          `Closed Revenue: ${formatINR(closedRev)}`,
          `Total Portfolio Valuation: ${formatINR(totalVal)}`,
          `Registered Bidders: ${state.bidders.length}`
        ],
        actions: [
          { type: "goto", label: "Open Reports", target: "reports" },
          { type: "export", label: "Export CSV" }
        ]
      };
    }

    // 7. Live / active / upcoming / schedule
    if (q.includes("live") || q.includes("active") || q.includes("auction") || q.includes("lot") || q.includes("upcoming") || q.includes("schedule")) {
      return {
        text: `There are currently ${active.length} active auctions and ${upcoming.length} upcoming lots:`,
        bullets: active.map((a) => `${a.title} — ${formatINR(a.currentPrice)} (${formatCountdown(a.endTime - now)} left)`),
        actions: [
          { type: "goto", label: "Live Auction Room", target: "live-auction" },
          { type: "goto", label: "Full Schedule", target: "schedule" }
        ]
      };
    }

    // 8. Dark mode / theme
    if (q.includes("dark") || q.includes("light") || q.includes("theme")) {
      return {
        text: `Dark mode is currently ${state.darkMode ? "ON" : "OFF"}. You can switch themes below.`,
        actions: [{ type: "theme", label: "Toggle Dark / Light Mode" }]
      };
    }

    // Default helpful response
    return {
      text: `I can help you navigate ${active.length} live auctions, inspect item prices, check outbid status, or place quick bids.`,
      bullets: [
        "Ask about a specific item (e.g. \"watch\", \"turntable\", \"guitar\", \"camera\")",
        "Ask \"Which auction is ending soonest?\" or \"Under ₹50,000\"",
        "Say \"Bid 42000 on watch\" for a one-click bid prompt"
      ],
      actions: [
        { type: "goto", label: "Live Auction Room", target: "live-auction" },
        { type: "goto", label: "Admin Panel", target: "admin" }
      ]
    };
  }

  function submitAiMessage(text) {
    const clean = text.trim();
    if (!clean) return;
    const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    state.aiMessages.push({
      id: Date.now(),
      role: "user",
      text: clean,
      timestamp: nowTime
    });
    if (state.aiMessages.length > 60) {
      state.aiMessages.shift();
    }
    state.aiTyping = true;
    saveJSON(STORAGE_KEYS.AI_CHAT, state.aiMessages);
    renderAiChat();
    if (state.activePage === "chat" && state.filters.chatRoom === "ai-assistant") {
      renderChat();
    }

    setTimeout(() => {
      const reply = generateAIReply(clean);
      state.aiTyping = false;
      state.aiMessages.push({
        id: Date.now() + 1,
        role: "assistant",
        text: reply.text,
        bullets: reply.bullets || [],
        actions: reply.actions || [],
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      });
      if (state.aiMessages.length > 60) {
        state.aiMessages.shift();
      }
      saveJSON(STORAGE_KEYS.AI_CHAT, state.aiMessages);
      renderAiChat();
      if (state.activePage === "chat" && state.filters.chatRoom === "ai-assistant") {
        renderChat();
      }
    }, 320);
  }

  function renderAiActionButtons(actions) {
    if (!Array.isArray(actions) || actions.length === 0) return "";
    const btns = actions
      .map((act) => {
        if (act.type === "goto") {
          return `<button type="button" class="btn-outline btn-sm" data-goto="${escapeHTML(act.target)}">${escapeHTML(act.label)}</button>`;
        }
        if (act.type === "confirmBid") {
          return `<button type="button" class="btn-primary btn-sm" data-ai-confirm-bid="${Number(act.auctionId)}" data-amount="${Number(act.amount)}">${escapeHTML(act.label)}</button>`;
        }
        if (act.type === "history") {
          return `<button type="button" class="btn-outline btn-sm" data-open-history="${Number(act.auctionId)}">${escapeHTML(act.label)}</button>`;
        }
        if (act.type === "export") {
          return `<button type="button" class="btn-primary btn-sm" data-ai-export="true">${escapeHTML(act.label)}</button>`;
        }
        if (act.type === "theme") {
          return `<button type="button" class="btn-outline btn-sm" data-ai-theme="true">${escapeHTML(act.label)}</button>`;
        }
        return "";
      })
      .join("");
    return `<div class="ai-actions">${btns}</div>`;
  }

  function renderAiMessageListHTML() {
    const msgsHTML = state.aiMessages
      .map((m) => {
        const bulletsHTML =
          Array.isArray(m.bullets) && m.bullets.length > 0
            ? `<ul class="ai-msg-list">${m.bullets.map((b) => `<li>${escapeHTML(b)}</li>`).join("")}</ul>`
            : "";
        const actionsHTML = m.role === "assistant" ? renderAiActionButtons(m.actions) : "";
        return `
          <div class="ai-msg ${m.role === "user" ? "user" : "assistant"}">
            <div>${escapeHTML(m.text)}</div>
            ${bulletsHTML}
            ${actionsHTML}
            <span class="ai-msg-time">${escapeHTML(m.timestamp)}</span>
          </div>
        `;
      })
      .join("");

    const typingHTML = state.aiTyping
      ? `<div class="ai-typing"><i class="fas fa-circle-notch fa-spin"></i> AI is checking live lots...</div>`
      : "";

    return msgsHTML + typingHTML;
  }

  function renderAiChat() {
    const container = document.getElementById("aiChatMessages");
    if (!container) return;
    container.innerHTML = renderAiMessageListHTML();
    container.scrollTop = container.scrollHeight;
  }

  // Initialization
  function init() {
    applyTheme();
    bindEvents();
    renderAiChat();

    const initialHash = window.location.hash.replace("#", "");
    const startPage = PAGE_META[initialHash] ? initialHash : "dashboard";
    navigateTo(startPage);

    setInterval(tickTimers, 1000);
    setInterval(runSimulatedBidderTick, 14000);
    tickTimers();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
