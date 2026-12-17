export function renderAppHtml() {
  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#EA7B20" />
  <link rel="icon" type="image/png" sizes="300x300" href="/favicon.png" />
  <link rel="shortcut icon" type="image/png" href="/favicon.png" />
  <link rel="apple-touch-icon" href="/icon.png" />
  <title>UoM FIT B26 | Microcontroller Project Group Finder (IS1901/IN1901)</title>
  <script>
    try {
      var t = localStorage.getItem('fit26_theme');
      if (t === 'dark' || t === 'light') {
        document.documentElement.setAttribute('data-theme', t);
        var m = document.querySelector('meta[name="theme-color"]');
        if (m) m.setAttribute('content', t === 'dark' ? '#120F0D' : '#EA7B20');
      }
    } catch (e) {}
  </script>
  <style>
    :root {
      --bg: #FFFBF7;
      --bg-hero: radial-gradient(ellipse 85% 520px at 50% -60px, #FFE2C8 0%, #FFF1E3 45%, #FFFBF7 100%);
      --bg-elev: #FFFFFF;
      --bg-card: #FFFFFF;
      --bg-input: #FFF8F2;
      --bg-glass: rgba(255, 255, 255, 0.78);
      --border: #F1E4D8;
      --border-subtle: #EFE3D7;
      --text: #1C1917;
      --text-muted: #6B625B;
      --accent: #F97316;
      --accent-strong: #EA580C;
      --accent-soft: #FFF1E6;
      --accent-grad: linear-gradient(135deg, #FF6422 0%, #F97316 52%, #F59E0B 100%);
      --accent-glow: 0 8px 20px rgba(249, 115, 22, 0.28);
      --emerald: #059669;
      --emerald-bg: #ECFDF5;
      --amber: #D97706;
      --amber-bg: #FFFBEB;
      --rose: #E11D48;
      --rose-bg: #FFF1F2;
      --shadow: 0 12px 32px rgba(234, 88, 12, 0.06), 0 2px 8px rgba(28, 25, 23, 0.04);
      --radius: 20px;
    }
    html[data-theme="dark"] {
      --bg: #120F0D;
      --bg-hero: radial-gradient(ellipse 85% 520px at 50% -60px, rgba(249, 115, 22, 0.20) 0%, rgba(245, 158, 11, 0.07) 45%, #120F0D 100%);
      --bg-elev: #1A1512;
      --bg-card: #221C18;
      --bg-input: #17120F;
      --bg-glass: rgba(34, 28, 24, 0.82);
      --border: #362B24;
      --border-subtle: #2D231D;
      --text: #FAF5F0;
      --text-muted: #B5A89E;
      --accent: #FB923C;
      --accent-strong: #F97316;
      --accent-soft: rgba(249, 115, 22, 0.16);
      --emerald: #34D399;
      --emerald-bg: rgba(16, 185, 129, 0.16);
      --amber: #FBBF24;
      --amber-bg: rgba(245, 158, 11, 0.16);
      --rose: #FB7185;
      --rose-bg: rgba(244, 63, 94, 0.16);
      --shadow: 0 14px 36px rgba(0, 0, 0, 0.45);
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: "Plus Jakarta Sans", Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg-hero), var(--bg);
      background-repeat: no-repeat;
      background-color: var(--bg);
      color: var(--text);
      line-height: 1.5;
      min-height: 100vh;
    }
    a { color: var(--accent-strong); text-decoration: none; }
    a:hover { text-decoration: underline; }
    button, input, select, textarea { font: inherit; color: inherit; }
    .container { max-width: 1180px; margin: 0 auto; padding: 18px 16px 84px; }

    /* Floating Vista Navbar */
    .topbar {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
      gap: 12px; padding: 12px 18px; background: var(--bg-elev);
      border: 1px solid var(--border); border-radius: 999px; box-shadow: var(--shadow);
    }
    @media (max-width: 760px) {
      .topbar { border-radius: 20px; }
    }
    .brand { display: flex; align-items: center; gap: 11px; }
    .brand-logo {
      width: 38px; height: 38px; border-radius: 50%; object-fit: cover; flex-shrink: 0;
      box-shadow: 0 4px 12px rgba(234, 123, 32, 0.28);
    }
    .brand-title { font-size: 1.08rem; font-weight: 800; letter-spacing: -0.02em; margin: 0; }
    .brand-sub { font-size: 0.76rem; color: var(--text-muted); }

    /* Pills */
    .pill {
      display: inline-flex; align-items: center; gap: 5px; padding: 4px 11px;
      border-radius: 999px; font-size: 0.74rem; font-weight: 700;
      border: 1px solid var(--border); background: var(--bg-elev); color: var(--text-muted);
    }
    .pill-accent { background: var(--accent-soft); color: var(--accent-strong); border-color: rgba(249, 115, 22, 0.25); }
    .pill-emerald { background: var(--emerald-bg); color: var(--emerald); border-color: rgba(5, 150, 105, 0.22); }
    .pill-amber { background: var(--amber-bg); color: var(--amber); border-color: rgba(217, 119, 6, 0.25); }
    .pill-rose { background: var(--rose-bg); color: var(--rose); border-color: rgba(225, 29, 72, 0.25); }

    /* Role Badges */
    .role-badge {
      display: inline-flex; align-items: center; padding: 3px 9px; border-radius: 999px;
      font-size: 0.72rem; font-weight: 700; letter-spacing: 0.01em;
    }
    .role-IT_M { background: #EFF6FF; color: #1D4ED8; border: 1px solid #BFDBFE; }
    .role-IT_F { background: #F5F3FF; color: #6D28D9; border: 1px solid #DDD6FE; }
    .role-ITM_M { background: #FFF7ED; color: #C2410C; border: 1px solid #FED7AA; }
    .role-ITM_F { background: #ECFDF5; color: #047857; border: 1px solid #A7F3D0; }
    html[data-theme="dark"] .role-IT_M { background: rgba(59, 130, 246, 0.18); color: #93C5FD; border-color: rgba(59, 130, 246, 0.35); }
    html[data-theme="dark"] .role-IT_F { background: rgba(139, 92, 246, 0.18); color: #C4B5FD; border-color: rgba(139, 92, 246, 0.35); }
    html[data-theme="dark"] .role-ITM_M { background: rgba(249, 115, 22, 0.18); color: #FDBA74; border-color: rgba(249, 115, 22, 0.35); }
    html[data-theme="dark"] .role-ITM_F { background: rgba(16, 185, 129, 0.18); color: #6EE7B7; border-color: rgba(16, 185, 129, 0.35); }

    /* Buttons */
    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      padding: 9px 16px; border-radius: 999px; font-size: 0.85rem; font-weight: 700;
      border: 1px solid var(--border); background: var(--bg-elev); color: var(--text); cursor: pointer;
      transition: transform 0.1s ease, box-shadow 0.15s ease, border-color 0.15s ease;
    }
    .btn:hover { border-color: var(--accent); text-decoration: none; }
    .btn:active { transform: scale(0.98); }
    .btn:disabled,
    .btn.btn-locked,
    .btn:disabled:hover,
    .btn.btn-locked:hover {
      background: #E5E7EB !important;
      color: #6B7280 !important;
      border-color: #D1D5DB !important;
      box-shadow: none !important;
      cursor: not-allowed !important;
      opacity: 0.72 !important;
      filter: grayscale(1) !important;
      transform: none !important;
    }
    html[data-theme="dark"] .btn:disabled,
    html[data-theme="dark"] .btn.btn-locked,
    html[data-theme="dark"] .btn:disabled:hover,
    html[data-theme="dark"] .btn.btn-locked:hover {
      background: #2C2724 !important;
      color: #8A7F76 !important;
      border-color: #3D342E !important;
    }
    .btn-primary {
      background: var(--accent-grad); color: #FFFFFF; border-color: transparent;
      box-shadow: var(--accent-glow);
    }
    .btn-primary:hover { filter: brightness(1.04); border-color: transparent; color: #FFFFFF; }
    .btn-emerald {
      background: var(--bg-elev); color: var(--text); border: 1.5px solid var(--border);
      box-shadow: 0 4px 12px rgba(28, 25, 23, 0.05);
    }
    .btn-emerald:hover { border-color: var(--accent); color: var(--accent-strong); }
    .btn-wa {
      background: #16A34A; color: #FFFFFF; border-color: transparent;
      box-shadow: 0 4px 12px rgba(22, 163, 74, 0.22);
    }
    .btn-wa:hover { background: #15803D; border-color: transparent; color: #FFFFFF; text-decoration: none; }
    .btn-danger { background: var(--rose-bg); color: var(--rose); border-color: rgba(225, 29, 72, 0.3); }
    .btn-sm { padding: 6px 12px; font-size: 0.78rem; }
    .btn-lg { padding: 12px 22px; font-size: 0.94rem; }
    .btn-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }

    /* Vista Hero */
    .hero {
      text-align: center; padding: 34px 12px 18px; max-width: 780px; margin: 0 auto;
    }
    .hero-pills { display: flex; justify-content: center; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
    .hero h1 {
      margin: 0; font-size: clamp(1.8rem, 4vw, 2.7rem); font-weight: 800;
      letter-spacing: -0.03em; line-height: 1.14;
    }
    .hero-sub {
      margin: 12px auto 0; max-width: 620px; font-size: 0.96rem; color: var(--text-muted);
    }
    .hero-ctas { margin-top: 20px; display: flex; justify-content: center; flex-wrap: wrap; gap: 12px; }

    /* Pinned Glassmorphic Notice */
    .banner {
      margin-top: 18px; padding: 13px 18px; border-radius: 18px;
      background: var(--bg-glass); backdrop-filter: blur(10px);
      border: 1px solid var(--border); box-shadow: var(--shadow);
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
    }
    .banner-text { font-size: 0.86rem; flex: 1; min-width: 240px; }

    /* Signature Vista Gradient Metrics Strip */
    .vista-strip {
      margin-top: 16px; padding: 18px 22px; border-radius: var(--radius);
      background: var(--accent-grad); color: #FFFFFF;
      box-shadow: 0 16px 36px rgba(249, 115, 22, 0.26);
      display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 14px; text-align: center;
    }
    .vista-metric-val { font-size: 1.85rem; font-weight: 800; letter-spacing: -0.03em; line-height: 1.1; }
    .vista-metric-lbl { font-size: 0.78rem; opacity: 0.92; font-weight: 600; margin-top: 3px; }

    /* Vista Dashboard Overview KPI Cards */
    .stats-grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 12px; margin-top: 14px;
    }
    .stat-card {
      background: var(--bg-card); border: 1px solid var(--border); border-radius: 18px;
      padding: 14px 16px; box-shadow: var(--shadow);
    }
    .stat-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .stat-icon {
      width: auto; min-width: 44px; height: 34px; padding: 0 9px; border-radius: 11px;
      background: var(--accent-soft); color: var(--accent-strong);
      display: inline-flex; align-items: center; justify-content: center;
      font-weight: 800; font-size: 0.82rem; white-space: nowrap;
    }
    .stat-label { font-size: 0.8rem; color: var(--text-muted); font-weight: 700; margin-top: 10px; }
    .stat-val { font-size: 1.55rem; font-weight: 800; margin-top: 2px; letter-spacing: -0.02em; }
    .stat-sub { font-size: 0.75rem; color: var(--text-muted); margin-top: 2px; }

    /* Vista Pill Tabs */
    .tabs-shell {
      margin-top: 20px; padding: 6px; background: var(--bg-elev);
      border: 1px solid var(--border); border-radius: 16px; box-shadow: var(--shadow);
      display: flex; gap: 6px; overflow-x: auto;
    }
    .tab-btn {
      padding: 9px 15px; border: 1px solid transparent;
      border-radius: 11px; background: transparent; color: var(--text-muted);
      font-weight: 700; font-size: 0.85rem; cursor: pointer; white-space: nowrap;
      transition: background 0.15s ease, color 0.15s ease;
    }
    .tab-btn:hover { color: var(--text); }
    .tab-btn.active {
      background: var(--accent-soft); color: var(--accent-strong);
      border-color: rgba(249, 115, 22, 0.22);
    }

    /* Filter Bar */
    .filter-box {
      margin-top: 14px; padding: 14px 16px; background: var(--bg-elev);
      border: 1px solid var(--border); border-radius: 18px; box-shadow: var(--shadow);
      display: flex; flex-wrap: wrap; gap: 10px; align-items: flex-end;
    }
    .field { display: flex; flex-direction: column; gap: 5px; min-width: 140px; flex: 1; }
    .field label { font-size: 0.75rem; font-weight: 700; color: var(--text-muted); }
    .input, select, textarea {
      width: 100%; padding: 9px 12px; border-radius: 12px;
      border: 1px solid var(--border); background: var(--bg-input); font-size: 0.88rem;
    }
    .input:focus, select:focus, textarea:focus { outline: none; border-color: var(--accent); background: var(--bg-elev); }

    /* Cards Grid & Vista Avatar */
    .cards-grid {
      margin-top: 14px; display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
      gap: 14px;
    }
    .card {
      background: var(--bg-card); border: 1px solid var(--border);
      border-radius: var(--radius); padding: 16px; display: flex; flex-direction: column; gap: 10px;
      box-shadow: var(--shadow);
    }
    .card.highlight-match {
      border-color: var(--emerald);
      box-shadow: 0 0 0 1px rgba(5, 150, 105, 0.28), var(--shadow);
    }
    .card-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }
    .card-ident { display: flex; align-items: center; gap: 10px; }
    .avatar {
      width: 38px; height: 38px; border-radius: 50%; flex-shrink: 0;
      background: var(--accent-grad); color: #FFFFFF; font-weight: 800; font-size: 0.9rem;
      display: inline-flex; align-items: center; justify-content: center;
      box-shadow: 0 4px 10px rgba(249, 115, 22, 0.22);
    }
    .card-title { font-weight: 800; font-size: 1rem; margin: 0; letter-spacing: -0.01em; }
    .muted { color: var(--text-muted); font-size: 0.82rem; }
    .slot-list { display: flex; flex-direction: column; gap: 6px; }
    .slot-row {
      display: flex; justify-content: space-between; align-items: center; gap: 6px;
      padding: 7px 10px; border-radius: 12px; background: var(--bg-input);
      border: 1px solid var(--border-subtle); font-size: 0.82rem;
    }
    .slot-empty { border-style: dashed; opacity: 0.85; }
    .card-foot {
      margin-top: auto; padding-top: 10px; border-top: 1px solid var(--border-subtle);
      display: flex; flex-wrap: wrap; gap: 8px; justify-content: space-between; align-items: center;
    }

    /* Exclude District Pills */
    .chip-wrap { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
    .chip {
      padding: 4px 10px; border-radius: 999px; font-size: 0.74rem; cursor: pointer; font-weight: 600;
      border: 1px solid var(--border); background: var(--bg-input); color: var(--text-muted);
    }
    .chip.active { background: var(--rose-bg); color: var(--rose); border-color: rgba(225, 29, 72, 0.4); }

    /* Modals */
    .modal-backdrop {
      position: fixed; inset: 0; background: rgba(28, 25, 23, 0.48); backdrop-filter: blur(4px);
      display: none; align-items: center; justify-content: center; padding: 14px; z-index: 50;
      overflow-y: auto;
    }
    .modal-backdrop.open { display: flex; }
    .modal {
      width: 100%; max-width: 650px; max-height: 92vh; overflow-y: auto;
      background: var(--bg-elev); border: 1px solid var(--border);
      border-radius: 22px; padding: 20px; box-shadow: 0 28px 65px rgba(28, 25, 23, 0.25);
    }
    .modal-wide { max-width: 1000px; }
    .modal-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; gap: 10px; }
    .modal-head h2 { margin: 0; font-size: 1.15rem; font-weight: 800; letter-spacing: -0.01em; }
    .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 10px; }
    .alert {
      padding: 10px 14px; border-radius: 14px; font-size: 0.84rem; margin-top: 10px; font-weight: 500;
    }
    .alert-ok { background: var(--emerald-bg); border: 1px solid rgba(5, 150, 105, 0.3); color: var(--emerald); }
    .alert-err { background: var(--rose-bg); border: 1px solid rgba(225, 29, 72, 0.3); color: var(--rose); }
    .alert-warn { background: var(--amber-bg); border: 1px solid rgba(217, 119, 6, 0.3); color: var(--amber); }

    /* Tables for Rep/Admin */
    .table-wrap { overflow-x: auto; margin-top: 12px; border: 1px solid var(--border); border-radius: 16px; background: var(--bg-card); }
    table { width: 100%; border-collapse: collapse; font-size: 0.82rem; }
    th, td { padding: 10px 12px; border-bottom: 1px solid var(--border-subtle); text-align: left; vertical-align: top; }
    th { background: var(--bg-input); color: var(--text-muted); font-weight: 700; }

    /* Toast */
    .toast {
      position: fixed; bottom: 20px; right: 20px; z-index: 90;
      padding: 11px 18px; border-radius: 14px; background: var(--bg-elev);
      border: 1.5px solid var(--accent); box-shadow: var(--shadow);
      font-size: 0.86rem; font-weight: 700; display: none; max-width: 350px;
    }
    .toast.show { display: block; }
    .hidden { display: none !important; }
    .tabs-shell::-webkit-scrollbar { display: none; }
    .member-editor-row { margin-bottom: 8px; align-items: end; }
    .index-hint { font-size: 0.74rem; font-weight: 600; margin-top: 2px; }
    .index-hint.ok { color: var(--emerald); }
    .index-hint.err { color: var(--rose); }
    .profile-chip {
      padding: 10px 14px; border-radius: 14px; background: var(--accent-soft);
      border: 1px solid rgba(249, 115, 22, 0.25); font-size: 0.84rem;
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px;
      margin-bottom: 12px;
    }
    @media (max-width: 640px) {
      .container { padding: 12px 12px 72px; }
      .topbar { padding: 12px; gap: 10px; border-radius: 18px; }
      .brand-sub .domain-suffix { display: none; }
      .topbar .btn-row { width: 100%; }
      .topbar .btn-row .btn { flex: 1 1 auto; min-height: 40px; }
      .hero { padding: 20px 4px 12px; }
      .hero-ctas { flex-direction: column; }
      .hero-ctas .btn { width: 100%; min-height: 46px; }
      .vista-strip { grid-template-columns: repeat(2, 1fr); padding: 14px 12px; gap: 12px 8px; }
      .vista-metric-val { font-size: 1.5rem; }
      .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; }
      .stat-card { padding: 12px; }
      .tabs-shell { -webkit-overflow-scrolling: touch; scrollbar-width: none; }
      .tab-btn { min-height: 40px; padding: 8px 13px; }
      input, select, textarea, .input { font-size: 16px; min-height: 44px; }
      .filter-box { padding: 12px; }
      .filter-box .field { min-width: 100%; }
      .modal-backdrop { padding: 8px; align-items: flex-end; }
      .modal { max-height: 92dvh; border-radius: 22px 22px 14px 14px; padding: 16px; }
      .toast { left: 12px; right: 12px; bottom: 12px; max-width: none; text-align: center; }
      .member-editor-row {
        padding: 10px; border-radius: 14px; background: var(--bg-input);
        border: 1px solid var(--border-subtle);
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <header class="topbar">
      <div class="brand">
        <img class="brand-logo" src="/icon.png" alt="UoM FIT B26 Logo" width="38" height="38" />
        <div>
          <h2 class="brand-title">UoM FIT B26</h2>
          <div class="brand-sub">Microcontroller Group Finder<span class="domain-suffix"> &middot; fit26-groups.paulrajeevannimal.workers.dev</span></div>
        </div>
      </div>
      <div class="btn-row">
        <button class="btn btn-sm btn-primary" id="studentProfileNavBtn" type="button">Create Profile / Sign In</button>
        <a class="btn btn-sm" id="formLinkBtn" href="https://forms.gle/rF1bxH19BKzWCPiD6" target="_blank" rel="noopener">Official Form</a>
        <a class="btn btn-sm" id="sheetLinkBtn" href="https://docs.google.com/spreadsheets/d/1LygRY5hyvoYGmAEKZdYoGP9ahyx0F54JyNPIJg7tChI/edit?usp=sharing" target="_blank" rel="noopener">Official Sheet</a>
        <button class="btn btn-sm" id="themeBtn" type="button">Dark Mode</button>
        <button class="btn btn-sm" id="authBtn" type="button">Rep / Admin Login</button>
        <button class="btn btn-sm btn-primary hidden" id="panelBtn" type="button">Management Panel</button>
        <button class="btn btn-sm btn-danger hidden" id="logoutBtn" type="button">Logout</button>
      </div>
    </header>

    <section class="hero">
      <div class="hero-pills">
        <span class="pill pill-accent">IS1901 / IN1901</span>
        <span class="pill" id="deadlinePill">Deadline: ...</span>
        <span class="pill pill-emerald" id="postingStatusPill">Posting Open</span>
      </div>
      <h1>Find your microcontroller team, effortlessly matched.</h1>
      <p class="hero-sub">
        Form rule-compliant 5-member Batch 26 teams across at least <strong id="minDistHero">3</strong> Sri Lankan districts.
        Approved combos: <strong>A</strong> (2 IT M, 1 IT F, 1 ITM M, 1 ITM F) &middot; <strong>B</strong> (2 IT M, 2 IT F, 1 ITM F) &middot; <strong>C</strong> (3 IT M, 1 IT F, 1 ITM F).
      </p>
      <div class="hero-ctas">
        <button class="btn btn-lg btn-primary" id="openSoloModalBtn" type="button">+ I Need a Group (Solo)</button>
        <button class="btn btn-lg btn-emerald" id="openGroupModalBtn" type="button">+ My Group Needs Members</button>
      </div>
      <div id="activeRequestBanner" class="alert alert-warn hidden" style="text-align:left; margin-top:14px;">
        <div class="btn-row" style="justify-content:space-between;">
          <span id="activeRequestBannerText">You have an active request in progress. New request buttons stay locked until it is completed or cancelled.</span>
          <button class="btn btn-sm btn-primary" id="goMyProfileBannerBtn" type="button">Open My Profile to Complete / Manage</button>
        </div>
      </div>
    </section>

    <section class="banner">
      <div class="banner-text">
        <strong>Pinned Notice:</strong> <span id="announcementText">Loading latest rules...</span>
      </div>
      <div class="muted" id="comboLegend">
        Min <span id="minDistLabel">3</span> distinct districts required per 5-member team
      </div>
    </section>

    <section class="vista-strip" id="vistaMetricsStrip">
      <div>
        <div class="vista-metric-val" id="vmOpenGroups">0</div>
        <div class="vista-metric-lbl">Open Groups Seeking Members</div>
      </div>
      <div>
        <div class="vista-metric-val" id="vmSoloLooking">0</div>
        <div class="vista-metric-lbl">Solo Students Looking</div>
      </div>
      <div>
        <div class="vista-metric-val" id="vmMerges">0</div>
        <div class="vista-metric-lbl">Smart Group Merges Ready</div>
      </div>
      <div>
        <div class="vista-metric-val" id="vmFullGroups">0</div>
        <div class="vista-metric-lbl">Complete / Submitted Teams</div>
      </div>
    </section>

    <section class="stats-grid" id="statsGrid"></section>

    <nav class="tabs-shell tabs" role="tablist">
      <button class="tab-btn active" data-tab="groups" type="button">Open Groups (<span id="tabCountGroups">0</span>)</button>
      <button class="tab-btn" data-tab="students" type="button">Solo Students (<span id="tabCountStudents">0</span>)</button>
      <button class="tab-btn" data-tab="merges" type="button">Smart Merge Finder (<span id="tabCountMerges">0</span>)</button>
      <button class="tab-btn" data-tab="checker" type="button">Rule Checker &amp; Builder</button>
      <button class="tab-btn" data-tab="completed" type="button">Full / Submitted (<span id="tabCountFull">0</span>)</button>
      <button class="tab-btn" data-tab="profile" type="button">My Profile <span id="profileTabDot" class="hidden" style="color:var(--emerald);">&bull;</span></button>
    </nav>

    <!-- TAB: OPEN GROUPS -->
    <section id="tab-groups">
      <div class="filter-box">
        <div class="field">
          <label>My Role (Smart Match)</label>
          <select id="grpFilterMyRole">
            <option value="">All Roles</option>
            <option value="IT_M">IT Boy</option>
            <option value="IT_F">IT Girl</option>
            <option value="ITM_M">ITM Boy</option>
            <option value="ITM_F">ITM Girl</option>
          </select>
        </div>
        <div class="field">
          <label>My District</label>
          <select id="grpFilterMyDistrict"><option value="">Any District</option></select>
        </div>
        <div class="field">
          <label>Search Team / Leader / District</label>
          <input class="input" id="grpSearch" placeholder="e.g. Moratuwa, Colombo, Arduino..." />
        </div>
        <div class="field" style="flex:0 0 auto; min-width:auto;">
          <label style="display:flex; align-items:center; gap:6px; cursor:pointer; padding-bottom:8px;">
            <input type="checkbox" id="grpOnlyCompat" checked style="width:auto;" /> Only compatible matches
          </label>
        </div>
      </div>
      <div class="cards-grid" id="groupsList"></div>
    </section>

    <!-- TAB: SOLO STUDENTS -->
    <section id="tab-students" class="hidden">
      <div class="filter-box">
        <div class="field">
          <label>Needed Role</label>
          <select id="stuFilterRole">
            <option value="">All Roles</option>
            <option value="IT_M">IT Boy</option>
            <option value="IT_F">IT Girl</option>
            <option value="ITM_M">ITM Boy</option>
            <option value="ITM_F">ITM Girl</option>
          </select>
        </div>
        <div class="field">
          <label>Only District</label>
          <select id="stuFilterDistrict"><option value="">All Districts</option></select>
        </div>
        <div class="field">
          <label>Search Name / Skills / Note</label>
          <input class="input" id="stuSearch" placeholder="e.g. ESP32, C++, Soldering..." />
        </div>
        <div style="width:100%;">
          <div class="muted">Exclude Districts (click districts your group already has, if you need a new district):</div>
          <div class="chip-wrap" id="excludeDistrictChips"></div>
        </div>
      </div>
      <div class="cards-grid" id="studentsList"></div>
    </section>

    <!-- TAB: SMART MERGE FINDER -->
    <section id="tab-merges" class="hidden">
      <div class="alert alert-ok" style="margin-top:14px;">
        Smart Merge automatically finds pairs of incomplete open groups whose combined members satisfy Combo A, B, or C and the district diversity rule.
      </div>
      <div class="cards-grid" id="mergesList"></div>
    </section>

    <!-- TAB: RULE CHECKER & BUILDER -->
    <section id="tab-checker" class="hidden">
      <div class="card" style="margin-top:14px;">
        <div class="card-head">
          <div>
            <h3 class="card-title">Interactive 5-Slot Rule Simulator</h3>
            <div class="muted">Test a team combination before posting or submitting the Official Google Form.</div>
          </div>
          <div class="btn-row">
            <button class="btn btn-sm" id="checkerClearBtn" type="button">Reset</button>
            <button class="btn btn-sm" id="checkerCopyBtn" type="button">Copy Summary</button>
            <button class="btn btn-sm btn-primary" id="checkerPostBtn" type="button">Post This Group Live</button>
          </div>
        </div>
        <div id="checkerSlots"></div>
        <button class="btn btn-sm" id="checkerAddSlotBtn" type="button" style="align-self:flex-start;">+ Add Member Slot</button>
        <div id="checkerResult"></div>
      </div>
    </section>

    <!-- TAB: COMPLETED GROUPS -->
    <section id="tab-completed" class="hidden">
      <div class="cards-grid" id="completedList"></div>
    </section>

    <!-- TAB: MY PROFILE & REQUESTS -->
    <section id="tab-profile" class="hidden" style="margin-top:14px;">
      <div id="profileLoggedOutView" class="card">
        <div class="card-head">
          <div class="card-ident">
            <img class="brand-logo" src="/icon.png" alt="UoM FIT B26 Logo" width="38" height="38" />
            <div>
              <h3 class="card-title">Student Profile Required</h3>
              <div class="muted">Create your Batch 26 profile (with index number format <code>26XXXXA</code>) to post Solo or Group requests and manage them here.</div>
            </div>
          </div>
        </div>
        <div id="profTabRegClosedNotice" class="alert alert-warn hidden" style="margin-top:0; margin-bottom:10px;">New student profile creation is currently blocked by Admin. Existing students can still sign in below.</div>
        <div class="btn-row">
          <button class="btn btn-primary" id="profTabRegBtn" type="button">Create Student Profile</button>
          <button class="btn btn-emerald" id="profTabLoginBtn" type="button">Sign In with Index No &amp; PIN</button>
        </div>
      </div>

      <div id="profileLoggedInView" class="hidden">
        <div class="card">
          <div class="card-head">
            <div class="card-ident">
              <span class="avatar" id="myProfAvatar">U</span>
              <div>
                <h3 class="card-title" id="myProfDisplayName">Student Name</h3>
                <div class="muted">
                  <span class="pill pill-accent" id="myProfIndexPill">26XXXXA</span>
                  <span id="myProfRoleBadge"></span>
                  <span id="myProfMetaText"></span>
                </div>
              </div>
            </div>
            <button class="btn btn-sm btn-danger" id="studentSignOutBtn" type="button">Sign Out</button>
          </div>

          <form id="editProfileForm" style="margin-top:8px;">
            <div class="form-grid">
              <div class="field">
                <label>Index Number (Immutable)</label>
                <input class="input" id="editProfIndex" disabled />
              </div>
              <div class="field">
                <label>Full Name *</label>
                <input class="input" id="editProfName" required maxlength="80" />
              </div>
              <div class="field">
                <label>Stream &amp; Gender *</label>
                <select id="editProfRole" required>
                  <option value="IT_M">IT Boy</option>
                  <option value="IT_F">IT Girl</option>
                  <option value="ITM_M">ITM Boy</option>
                  <option value="ITM_F">ITM Girl</option>
                </select>
              </div>
              <div class="field">
                <label>District *</label>
                <select id="editProfDistrict" required></select>
              </div>
              <div class="field">
                <label>WhatsApp Number *</label>
                <input class="input" id="editProfWa" required />
              </div>
              <div class="field">
                <label>Skills (Optional)</label>
                <input class="input" id="editProfSkills" maxlength="140" placeholder="Arduino, ESP32, C, PCB..." />
              </div>
              <div class="field">
                <label>Current 4-Digit PIN (Only to change PIN)</label>
                <input class="input" id="editProfCurrPin" maxlength="4" inputmode="numeric" placeholder="Leave blank to keep PIN" />
              </div>
              <div class="field">
                <label>New 4-Digit PIN (Optional)</label>
                <input class="input" id="editProfNewPin" maxlength="4" inputmode="numeric" placeholder="New 4 digits" />
              </div>
            </div>
            <div id="editProfErr" class="alert alert-err hidden"></div>
            <div class="btn-row" style="margin-top:12px; justify-content:flex-end;">
              <button class="btn btn-primary btn-sm" id="editProfSaveBtn" type="submit">Save Profile Changes</button>
            </div>
          </form>
        </div>

        <div class="card" style="margin-top:14px;">
          <div class="card-head">
            <div>
              <h3 class="card-title">My Requests (<span id="myRequestsCount">0</span>)</h3>
              <div style="margin-top:4px;"><span class="pill" id="myReqLockPill">Ready to Post</span></div>
            </div>
            <div class="btn-row">
              <button class="btn btn-sm btn-primary" id="myNewSoloBtn" type="button">+ New Solo Request</button>
              <button class="btn btn-sm btn-emerald" id="myNewGroupBtn" type="button">+ New Group Request</button>
            </div>
          </div>
          <div class="cards-grid" id="myRequestsList" style="margin-top:8px;"></div>
        </div>
      </div>
    </section>
  </div>

  <!-- MODAL: STUDENT PROFILE REGISTER / SIGN IN -->
  <div class="modal-backdrop" id="studentAuthModal">
    <div class="modal" style="max-width:560px;">
      <div class="modal-head">
        <div class="card-ident">
          <img class="brand-logo" src="/icon.png" alt="UoM FIT B26 Logo" width="34" height="34" />
          <h2>Student Profile</h2>
        </div>
        <button class="btn btn-sm" onclick="closeModal('studentAuthModal')" type="button">Close</button>
      </div>
      <div id="studentAuthPromptBanner" class="alert alert-warn hidden" style="margin-top:0; margin-bottom:10px;">
        Create or sign in to your Student Profile first so you can post and manage your requests.
      </div>
      <nav class="tabs-shell" style="margin-top:0; margin-bottom:12px;">
        <button class="tab-btn active" data-satab="register" type="button">Create Student Profile</button>
        <button class="tab-btn" data-satab="login" type="button">Sign In</button>
      </nav>
      <div id="studentRegClosedBanner" class="alert alert-warn hidden" style="margin-top:0; margin-bottom:10px;">New student profile creation is currently blocked by Admin. Existing students can sign in with their Index Number &amp; PIN.</div>

      <form id="studentRegForm">
        <div class="form-grid">
          <div class="field">
            <label>Index Number * (e.g. 264123A)</label>
            <input class="input" id="regIndex" required maxlength="7" placeholder="264123A" autocomplete="off" />
            <div class="index-hint" id="regIndexHint">Format: 26 + 4 digits + 1 CAPITAL letter</div>
          </div>
          <div class="field">
            <label>Full Name *</label>
            <input class="input" id="regName" required maxlength="80" placeholder="e.g. Kasun Perera" />
          </div>
          <div class="field">
            <label>Stream &amp; Gender *</label>
            <select id="regRole" required>
              <option value="IT_M">IT Boy</option>
              <option value="IT_F">IT Girl</option>
              <option value="ITM_M">ITM Boy</option>
              <option value="ITM_F">ITM Girl</option>
            </select>
          </div>
          <div class="field">
            <label>District *</label>
            <select id="regDistrict" required></select>
          </div>
          <div class="field">
            <label>WhatsApp Number *</label>
            <input class="input" id="regWa" required placeholder="0771234567" />
          </div>
          <div class="field">
            <label>Create 4-Digit PIN *</label>
            <input class="input" id="regPin" required pattern="\\d{4}" maxlength="4" inputmode="numeric" placeholder="e.g. 4829" />
          </div>
        </div>
        <div class="field" style="margin-top:10px;">
          <label>Skills (Optional)</label>
          <input class="input" id="regSkills" maxlength="140" placeholder="Arduino, ESP32, C, PCB, UI, Docs..." />
        </div>
        <div id="studentRegErr" class="alert alert-err hidden"></div>
        <div class="btn-row" style="margin-top:14px; justify-content:flex-end;">
          <button class="btn" onclick="closeModal('studentAuthModal')" type="button">Cancel</button>
          <button class="btn btn-primary" id="regSubmitBtn" type="submit">Create Profile &amp; Continue</button>
        </div>
      </form>

      <form id="studentLoginForm" class="hidden">
        <div class="form-grid">
          <div class="field">
            <label>Index Number * (e.g. 264123A)</label>
            <input class="input" id="loginIndex" required maxlength="7" placeholder="264123A" autocomplete="off" />
            <div class="index-hint" id="loginIndexHint">Format: 26 + 4 digits + 1 CAPITAL letter</div>
          </div>
          <div class="field">
            <label>4-Digit PIN *</label>
            <input class="input" id="loginPin" required pattern="\\d{4}" maxlength="4" inputmode="numeric" placeholder="Enter your 4-digit PIN" />
          </div>
        </div>
        <div id="studentLoginErr" class="alert alert-err hidden"></div>
        <div class="btn-row" style="margin-top:14px; justify-content:flex-end;">
          <button class="btn" onclick="closeModal('studentAuthModal')" type="button">Cancel</button>
          <button class="btn btn-primary" id="loginSubmitBtn" type="submit">Sign In</button>
        </div>
      </form>
    </div>
  </div>

  <!-- MODAL: SOLO STUDENT CREATE / EDIT -->
  <div class="modal-backdrop" id="soloModal">
    <div class="modal">
      <div class="modal-head">
        <h2 id="soloModalTitle">Create Solo Request (I Need a Group)</h2>
        <button class="btn btn-sm" onclick="closeModal('soloModal')" type="button">Close</button>
      </div>
      <div id="soloProfileBanner" class="profile-chip hidden">
        <span id="soloProfileSummary">Signed in as ...</span>
        <button class="btn btn-sm" id="soloGoProfileBtn" type="button">Edit in My Profile</button>
      </div>
      <form id="soloForm">
        <input type="hidden" id="soloEditId" />
        <div id="soloLegacyFields" class="form-grid">
          <div class="field">
            <label>Your Name *</label>
            <input class="input" id="soloName" maxlength="80" placeholder="e.g. Kasun Perera" />
          </div>
          <div class="field">
            <label>Index No * (26XXXXA)</label>
            <input class="input" id="soloIndex" maxlength="7" placeholder="e.g. 264012A" />
          </div>
          <div class="field">
            <label>Stream &amp; Gender *</label>
            <select id="soloRole">
              <option value="IT_M">IT Boy</option>
              <option value="IT_F">IT Girl</option>
              <option value="ITM_M">ITM Boy</option>
              <option value="ITM_F">ITM Girl</option>
            </select>
          </div>
          <div class="field">
            <label>District *</label>
            <select id="soloDistrict"></select>
          </div>
          <div class="field">
            <label>WhatsApp Number *</label>
            <input class="input" id="soloWa" placeholder="0771234567" />
          </div>
          <div class="field" id="soloPinWrap">
            <label>4-Digit Edit PIN *</label>
            <input class="input" id="soloPin" pattern="\\d{4}" maxlength="4" inputmode="numeric" placeholder="e.g. 4829" />
          </div>
        </div>
        <div class="form-grid" style="margin-top:10px;">
          <div class="field">
            <label>Skills (Optional)</label>
            <input class="input" id="soloSkills" maxlength="140" placeholder="Arduino, ESP32, C, PCB, UI, Docs..." />
          </div>
          <div class="field hidden" id="soloStatusWrap">
            <label>Request Status</label>
            <select id="soloStatus">
              <option value="looking">Still Looking (Active)</option>
              <option value="matched">Completed (Got a Group)</option>
            </select>
          </div>
        </div>
        <div class="field" style="margin-top:10px;">
          <label>Short Note (Optional)</label>
          <textarea class="input" id="soloNote" rows="2" maxlength="250" placeholder="Available for 5th wildcard slot, living in hostel..."></textarea>
        </div>
        <div id="soloFormErr" class="alert alert-err hidden"></div>
        <div class="btn-row" style="margin-top:14px; justify-content:space-between;">
          <button class="btn btn-danger hidden" id="soloDeleteBtn" type="button">Cancel Request</button>
          <div class="btn-row" style="margin-left:auto;">
            <button class="btn" onclick="closeModal('soloModal')" type="button">Cancel</button>
            <button class="btn btn-primary" type="submit" id="soloSubmitBtn">Save &amp; Publish</button>
          </div>
        </div>
      </form>
    </div>
  </div>

  <!-- MODAL: GROUP CREATE / EDIT -->
  <div class="modal-backdrop" id="groupModal">
    <div class="modal">
      <div class="modal-head">
        <h2 id="groupModalTitle">Create Group Request (Need Members)</h2>
        <button class="btn btn-sm" onclick="closeModal('groupModal')" type="button">Close</button>
      </div>
      <div id="grpProfileBanner" class="profile-chip hidden">
        <span id="grpProfileSummary">Creating with profile ...</span>
      </div>
      <form id="groupForm">
        <input type="hidden" id="grpEditId" />
        <div class="form-grid">
          <div class="field">
            <label>Team Name *</label>
            <input class="input" id="grpTeamName" required maxlength="80" placeholder="e.g. Team VoltX" />
          </div>
          <div class="field">
            <label>Leader Name *</label>
            <input class="input" id="grpLeaderName" required maxlength="80" placeholder="e.g. Tharindu Silva" />
          </div>
          <div class="field">
            <label>Leader WhatsApp *</label>
            <input class="input" id="grpLeaderWa" required placeholder="0771234567" />
          </div>
          <div class="field" id="grpPinWrap">
            <label>4-Digit Edit PIN *</label>
            <input class="input" id="grpPin" pattern="\\d{4}" maxlength="4" inputmode="numeric" placeholder="e.g. 1234" />
          </div>
        </div>
        <div class="field" style="margin-top:10px;">
          <label>Current Members (1 to 5)</label>
          <div id="grpMembersEditor"></div>
          <button class="btn btn-sm" id="grpAddMemberBtn" type="button" style="align-self:flex-start; margin-top:6px;">+ Add Member</button>
        </div>
        <div id="grpLiveValidation"></div>
        <div class="form-grid" style="margin-top:10px;">
          <div class="field">
            <label>Note / Requirements (Optional)</label>
            <input class="input" id="grpNote" maxlength="280" placeholder="e.g. Need 1 ITM Girl outside Colombo" />
          </div>
          <div class="field hidden" id="grpStatusWrap">
            <label>Group Status</label>
            <select id="grpStatus">
              <option value="open">Open (Needs Members)</option>
              <option value="full">Full (5/5 Ready)</option>
              <option value="submitted">Submitted Google Form</option>
            </select>
          </div>
        </div>
        <div id="grpFormErr" class="alert alert-err hidden"></div>
        <div class="btn-row" style="margin-top:14px; justify-content:space-between;">
          <button class="btn btn-danger hidden" id="grpDeleteBtn" type="button">Cancel Group</button>
          <div class="btn-row" style="margin-left:auto;">
            <button class="btn" onclick="closeModal('groupModal')" type="button">Cancel</button>
            <button class="btn btn-primary" type="submit" id="grpSubmitBtn">Publish Group</button>
          </div>
        </div>
      </form>
    </div>
  </div>

  <!-- MODAL: AUTH LOGIN -->
  <div class="modal-backdrop" id="authModal">
    <div class="modal" style="max-width:420px;">
      <div class="modal-head">
        <h2>Student Rep / Admin Login</h2>
        <button class="btn btn-sm" onclick="closeModal('authModal')" type="button">Close</button>
      </div>
      <form id="authForm">
        <div class="field">
          <label>Role</label>
          <select id="authRole">
            <option value="rep">Student Batch Rep</option>
            <option value="admin">Super Admin</option>
          </select>
        </div>
        <div class="field" style="margin-top:10px;">
          <label>Passcode</label>
          <input class="input" id="authPasscode" type="password" required placeholder="Enter passcode..." />
        </div>
        <div id="authErr" class="alert alert-err hidden"></div>
        <div class="btn-row" style="margin-top:14px; justify-content:flex-end;">
          <button class="btn" onclick="closeModal('authModal')" type="button">Cancel</button>
          <button class="btn btn-primary" type="submit">Sign In</button>
        </div>
      </form>
    </div>
  </div>

  <!-- MODAL: REP & ADMIN PANEL -->
  <div class="modal-backdrop" id="panelModal">
    <div class="modal modal-wide">
      <div class="modal-head">
        <div class="card-ident">
          <img class="brand-logo" src="/icon.png" alt="UoM FIT B26 Logo" width="38" height="38" />
          <div>
            <h2 id="panelTitle">Management Panel</h2>
            <div class="muted" id="panelSub">Signed in</div>
          </div>
        </div>
        <div class="btn-row">
          <a class="btn btn-sm" id="exportGroupsBtn" href="#">Export Groups CSV</a>
          <a class="btn btn-sm" id="exportStudentsBtn" href="#">Export Students CSV</a>
          <button class="btn btn-sm" onclick="closeModal('panelModal')" type="button">Close</button>
        </div>
      </div>

      <nav class="tabs-shell" style="margin-top:4px;">
        <button class="tab-btn active" data-ptab="assign" type="button">Quick Assign &amp; Merge</button>
        <button class="tab-btn" data-ptab="pprofiles" type="button">Profiles</button>
        <button class="tab-btn" data-ptab="pstudents" type="button">All Students</button>
        <button class="tab-btn" data-ptab="pgroups" type="button">All Groups</button>
        <button class="tab-btn admin-only hidden" data-ptab="preps" type="button">Batch Reps</button>
        <button class="tab-btn admin-only hidden" data-ptab="psettings" type="button">Settings &amp; Rules</button>
        <button class="tab-btn admin-only hidden" data-ptab="paudit" type="button">Audit Logs</button>
      </nav>

      <div id="ptab-assign" style="margin-top:12px;">
        <div class="card">
          <h3 class="card-title">Assign Solo Student to Open Group</h3>
          <div class="form-grid" style="margin-top:8px;">
            <div class="field">
              <label>Select Looking Student</label>
              <select id="assignStudentSel"></select>
            </div>
            <div class="field">
              <label>Select Compatible Open Group</label>
              <select id="assignGroupSel"></select>
            </div>
          </div>
          <div id="assignCompatPreview" class="muted"></div>
          <button class="btn btn-primary btn-sm" id="doAssignBtn" type="button" style="align-self:flex-start;">Assign Student to Group</button>
        </div>
        <div class="card" style="margin-top:12px;">
          <h3 class="card-title">1-Click Smart Merges</h3>
          <div id="panelMergesList"></div>
        </div>
      </div>

      <div id="ptab-pprofiles" class="hidden" style="margin-top:12px;">
        <div class="filter-box" style="margin-top:0;">
          <div class="field">
            <label>Search Profiles</label>
            <input class="input" id="pProfSearch" placeholder="Name, index no (26...), district..." />
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Name / Index No</th><th>Role / District</th><th>WhatsApp</th><th>Skills</th><th>Actions</th></tr>
            </thead>
            <tbody id="pProfilesBody"></tbody>
          </table>
        </div>
      </div>

      <div id="ptab-pstudents" class="hidden" style="margin-top:12px;">
        <div class="filter-box" style="margin-top:0;">
          <div class="field">
            <label>Search</label>
            <input class="input" id="pStuSearch" placeholder="Name, index, district..." />
          </div>
          <div class="field">
            <label>Status</label>
            <select id="pStuStatus">
              <option value="">All</option>
              <option value="looking">Looking</option>
              <option value="matched">Matched</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Name</th><th>Role / District</th><th>WhatsApp</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody id="pStudentsBody"></tbody>
          </table>
        </div>
      </div>

      <div id="ptab-pgroups" class="hidden" style="margin-top:12px;">
        <div class="filter-box" style="margin-top:0;">
          <div class="field">
            <label>Search</label>
            <input class="input" id="pGrpSearch" placeholder="Team or leader..." />
          </div>
          <div class="field">
            <label>Status</label>
            <select id="pGrpStatus">
              <option value="">All</option>
              <option value="open">Open</option>
              <option value="full">Full</option>
              <option value="submitted">Submitted</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Team / Leader</th><th>Members</th><th>Validation</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody id="pGroupsBody"></tbody>
          </table>
        </div>
      </div>

      <div id="ptab-preps" class="hidden" style="margin-top:12px;">
        <form id="addRepForm" class="card">
          <h3 class="card-title">Add Student Batch Rep</h3>
          <div class="form-grid">
            <div class="field"><label>Rep Name *</label><input class="input" id="newRepName" required /></div>
            <div class="field">
              <label>Stream</label>
              <select id="newRepStream"><option value="ALL">ALL</option><option value="IT">IT</option><option value="ITM">ITM</option></select>
            </div>
            <div class="field"><label>Rep Passcode *</label><input class="input" id="newRepCode" required minlength="4" placeholder="Min 4 chars" /></div>
          </div>
          <button class="btn btn-primary btn-sm" type="submit" style="align-self:flex-start;">Create Rep Account</button>
        </form>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Stream</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody id="pRepsBody"></tbody>
          </table>
        </div>
      </div>

      <div id="ptab-psettings" class="hidden" style="margin-top:12px;">
        <form id="settingsForm" class="card">
          <h3 class="card-title">Platform Settings &amp; Rules</h3>
          <div class="field"><label>Pinned Announcement</label><textarea class="input" id="setAnnouncement" rows="2"></textarea></div>
          <div class="form-grid">
            <div class="field"><label>Official Google Form URL</label><input class="input" id="setFormUrl" /></div>
            <div class="field"><label>Official Google Sheet URL</label><input class="input" id="setSheetUrl" /></div>
            <div class="field"><label>Deadline Text</label><input class="input" id="setDeadline" /></div>
            <div class="field"><label>Min Distinct Districts (1-5)</label><input class="input" id="setMinDist" type="number" min="1" max="5" /></div>
            <div class="field">
              <label>Public Posting</label>
              <select id="setPosting"><option value="true">Open (Students can post)</option><option value="false">Paused (Read-only)</option></select>
            </div>
            <div class="field">
              <label>New Profile Creation</label>
              <select id="setRegistration"><option value="true">Open (New students can create profiles)</option><option value="false">Blocked (Existing profiles sign in only)</option></select>
            </div>
          </div>
          <button class="btn btn-primary btn-sm" type="submit" style="align-self:flex-start;">Save Settings</button>
        </form>
      </div>

      <div id="ptab-paudit" class="hidden" style="margin-top:12px;">
        <div class="table-wrap">
          <table>
            <thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Details</th></tr></thead>
            <tbody id="pAuditBody"></tbody>
          </table>
        </div>
      </div>
    </div>
  </div>

  <!-- MODAL: PIN / REP QUICK EDIT -->
  <div class="modal-backdrop" id="manageEditModal">
    <div class="modal" style="max-width:460px;">
      <div class="modal-head">
        <h2 id="manageEditTitle">Edit Record</h2>
        <button class="btn btn-sm" onclick="closeModal('manageEditModal')" type="button">Close</button>
      </div>
      <div id="manageEditBody"></div>
    </div>
  </div>

  <div class="toast" id="toast"></div>

  <script>
    var DISTRICTS = [
      'Ampara','Anuradhapura','Badulla','Batticaloa','Colombo','Galle','Gampaha','Hambantota',
      'Jaffna','Kalutara','Kandy','Kegalle','Kilinochchi','Kurunegala','Mannar','Matale',
      'Matara','Monaragala','Mullaitivu','Nuwara Eliya','Polonnaruwa','Puttalam','Ratnapura',
      'Trincomalee','Vavuniya'
    ];
    var ROLES = {
      IT_M: { label: 'IT Boy', short: 'IT (M)' },
      IT_F: { label: 'IT Girl', short: 'IT (F)' },
      ITM_M: { label: 'ITM Boy', short: 'ITM (M)' },
      ITM_F: { label: 'ITM Girl', short: 'ITM (F)' }
    };
    var ROLE_KEYS = ['IT_M','IT_F','ITM_M','ITM_F'];
    var COMBOS = [
      { id: 'COMBO_A', name: 'Combo A (3M:2F)', counts: { IT_M: 2, IT_F: 1, ITM_M: 1, ITM_F: 1 } },
      { id: 'COMBO_B', name: 'Combo B (2M:3F)', counts: { IT_M: 2, IT_F: 2, ITM_M: 0, ITM_F: 1 } },
      { id: 'COMBO_C', name: 'Combo C (3M:2F, No ITM Boy)', counts: { IT_M: 3, IT_F: 1, ITM_M: 0, ITM_F: 1 } }
    ];

    var state = {
      settings: { min_districts: '3', posting_enabled: 'true', registration_enabled: 'false', official_form_url: '', official_sheet_url: '', announcement: '', deadline_text: '' },
      stats: null,
      students: [],
      groups: [],
      merges: [],
      excludedDistricts: [],
      checkerMembers: [
        { name: 'Member 1', role: 'IT_M', district: 'Colombo' },
        { name: 'Member 2', role: 'IT_F', district: 'Galle' }
      ],
      grpEditorMembers: [],
      auth: loadStoredAuth(),
      studentAuth: loadStoredStudentAuth(),
      myData: null,
      pendingAction: null,
      overview: null
    };

    var INDEX_NO_RE = /^26\\d{4}[A-Z]$/;

    function loadStoredAuth() {
      try {
        var raw = localStorage.getItem('fit26_auth');
        return raw ? JSON.parse(raw) : null;
      } catch (e) { return null; }
    }

    function loadStoredStudentAuth() {
      try {
        var raw = localStorage.getItem('fit26_student_auth');
        return raw ? JSON.parse(raw) : null;
      } catch (e) { return null; }
    }

    function esc(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function initials(name) {
      var parts = String(name || 'U').trim().split(/\\s+/);
      return ((parts[0] ? parts[0][0] : 'U') + (parts[1] ? parts[1][0] : '')).toUpperCase();
    }

    function showToast(msg) {
      var el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.add('show');
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(function() { el.classList.remove('show'); }, 3500);
    }

    function openModal(id) { document.getElementById(id).classList.add('open'); }
    function closeModal(id) { document.getElementById(id).classList.remove('open'); }

    function checkIndexNoInput(inputEl, hintEl) {
      var val = String(inputEl.value || '').trim();
      if (!val) {
        if (hintEl) {
          hintEl.textContent = 'Format: 26 + 4 digits + 1 CAPITAL letter';
          hintEl.className = 'index-hint';
        }
        return false;
      }
      if (INDEX_NO_RE.test(val)) {
        if (hintEl) {
          hintEl.textContent = 'Valid format (26XXXXA)';
          hintEl.className = 'index-hint ok';
        }
        return true;
      }
      if (hintEl) {
        if (/^26\\d{4}[a-z]$/.test(val)) {
          hintEl.textContent = 'Last letter must be CAPITAL (e.g. ' + val.slice(0, 6) + val.slice(6).toUpperCase() + ')';
        } else {
          hintEl.textContent = 'Must start with 26, have 4 digits, and end with 1 CAPITAL letter (e.g. 264123A)';
        }
        hintEl.className = 'index-hint err';
      }
      return false;
    }

    async function withButtonBusy(btn, busyLabel, fn) {
      if (!btn) return await fn();
      var prevText = btn.textContent;
      var prevDisabled = btn.disabled;
      btn.disabled = true;
      btn.classList.add('btn-locked');
      if (busyLabel) btn.textContent = busyLabel;
      try {
        return await fn();
      } finally {
        btn.textContent = prevText;
        btn.disabled = prevDisabled;
        if (!prevDisabled) btn.classList.remove('btn-locked');
        syncRequestLockUi();
      }
    }

    function switchMainTab(tabName) {
      document.querySelectorAll('.tabs [data-tab]').forEach(function(b) {
        b.classList.toggle('active', b.getAttribute('data-tab') === tabName);
      });
      ['groups', 'students', 'merges', 'checker', 'completed', 'profile'].forEach(function(t) {
        var sec = document.getElementById('tab-' + t);
        if (sec) sec.classList.toggle('hidden', t !== tabName);
      });
    }

    function districtOptionsHtml(selected) {
      return DISTRICTS.map(function(d) {
        return '<option value="' + esc(d) + '"' + (d === selected ? ' selected' : '') + '>' + esc(d) + '</option>';
      }).join('');
    }

    function roleOptionsHtml(selected) {
      return ROLE_KEYS.map(function(r) {
        return '<option value="' + r + '"' + (r === selected ? ' selected' : '') + '>' + esc(ROLES[r].label) + '</option>';
      }).join('');
    }

    function roleBadgeHtml(role) {
      var label = ROLES[role] ? ROLES[role].label : role;
      return '<span class="role-badge role-' + esc(role) + '">' + esc(label) + '</span>';
    }

    function validateClientMembers(members, minDistricts) {
      var minD = Math.max(1, Math.min(5, Number(minDistricts) || 3));
      var errors = [];
      if (!members || members.length === 0) errors.push('Add at least 1 member.');
      if (members.length > 5) errors.push('Maximum 5 members allowed.');
      var counts = { IT_M: 0, IT_F: 0, ITM_M: 0, ITM_F: 0 };
      var dSet = {};
      members.forEach(function(m, idx) {
        if (!String(m.name || '').trim()) errors.push('Member ' + (idx + 1) + ' needs a name.');
        if (counts[m.role] !== undefined) counts[m.role]++;
        if (m.district) dSet[m.district] = true;
      });
      var uniqueDistricts = Object.keys(dSet);
      var remaining = Math.max(0, 5 - members.length);
      var distNeeded = Math.max(0, minD - uniqueDistricts.length);
      var distOk = distNeeded <= remaining;
      if (!distOk) errors.push('District rule impossible: ' + uniqueDistricts.length + ' district(s) with ' + remaining + ' slot(s) left.');

      var reachable = [];
      var neededUnion = { IT_M: 0, IT_F: 0, ITM_M: 0, ITM_F: 0 };
      COMBOS.forEach(function(c) {
        var fits = true;
        ROLE_KEYS.forEach(function(r) { if (counts[r] > c.counts[r]) fits = false; });
        if (fits) {
          reachable.push(c.id);
          ROLE_KEYS.forEach(function(r) {
            var diff = c.counts[r] - counts[r];
            if (diff > neededUnion[r]) neededUnion[r] = diff;
          });
        }
      });
      if (reachable.length === 0) errors.push('Member roles exceed Combo A, B, and C limits.');
      return {
        isValidPartial: errors.length === 0 && reachable.length > 0 && distOk,
        isCompleteValid: errors.length === 0 && members.length === 5 && reachable.length > 0 && uniqueDistricts.length >= minD,
        errors: errors,
        uniqueDistricts: uniqueDistricts,
        remainingSlots: remaining,
        districtsNeeded: distNeeded,
        mustBeNewDistrict: remaining > 0 && distNeeded === remaining,
        reachableCombos: reachable,
        neededRolesUnion: neededUnion
      };
    }

    function checkStudentForGroup(role, district, group) {
      if (!role && !district) return { compatible: true, reason: '' };
      var members = group.members.slice();
      var testRole = role || 'IT_M';
      if (role && !district) {
        var allowed = (group.validation.neededRolesUnion[role] || 0) > 0;
        return { compatible: allowed, reason: allowed ? 'Matches needed role' : 'Role slot full' };
      }
      var res = validateClientMembers(members.concat([{ name: 'You', role: testRole, district: district }]), state.settings.min_districts);
      if (!role && district) {
        if (group.validation.mustBeNewDistrict && group.validation.uniqueDistricts.indexOf(district) !== -1) {
          return { compatible: false, reason: 'Needs a district outside ' + group.validation.uniqueDistricts.join(', ') };
        }
        return { compatible: true, reason: 'District fits' };
      }
      return {
        compatible: res.isValidPartial,
        reason: res.isValidPartial ? (res.isCompleteValid ? 'Completes 5/5 team!' : 'Compatible slot') : (res.errors[0] || 'Incompatible')
      };
    }

    function waLink(phone, msg) {
      return 'https://wa.me/' + encodeURIComponent(phone) + '?text=' + encodeURIComponent(msg);
    }

    async function apiFetch(path, opts) {
      opts = opts || {};
      var headers = Object.assign({ 'Content-Type': 'application/json' }, opts.headers || {});
      var isManagePath = path.indexOf('/api/manage/') === 0 || path.indexOf('/api/admin/') === 0 || path === '/api/auth/me';
      if (isManagePath) {
        if (state.auth && state.auth.token) headers['Authorization'] = 'Bearer ' + state.auth.token;
      } else if (state.studentAuth && state.studentAuth.token) {
        headers['Authorization'] = 'Bearer ' + state.studentAuth.token;
      }
      var res = await fetch(path, Object.assign({}, opts, { headers: headers }));
      var ct = res.headers.get('Content-Type') || '';
      var data = ct.indexOf('application/json') !== -1 ? await res.json() : await res.text();
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          if (isManagePath) {
            state.auth = null;
            localStorage.removeItem('fit26_auth');
            updateAuthUi();
          } else if (res.status === 401 && path.indexOf('/api/my/') === 0) {
            state.studentAuth = null;
            state.myData = null;
            localStorage.removeItem('fit26_student_auth');
            updateStudentAuthUi();
            renderProfileTab();
            syncRequestLockUi();
          }
        }
        throw new Error((data && data.error) ? data.error : ('Request failed (' + res.status + ')'));
      }
      return data;
    }

    async function loadMyProfile() {
      if (!state.studentAuth || !state.studentAuth.token) {
        state.myData = null;
        updateStudentAuthUi();
        renderProfileTab();
        syncRequestLockUi();
        return null;
      }
      try {
        var data = await apiFetch('/api/my/profile');
        state.myData = data;
        state.studentAuth.profile = data.profile;
        localStorage.setItem('fit26_student_auth', JSON.stringify(state.studentAuth));
        updateStudentAuthUi();
        renderProfileTab();
        syncRequestLockUi();
        renderGroups();
        renderStudents();
        renderCompleted();
        return data;
      } catch (e) {
        updateStudentAuthUi();
        renderProfileTab();
        syncRequestLockUi();
        return null;
      }
    }

    function isRegistrationOpen() {
      return state.settings.registration_enabled === 'true';
    }

    function syncRegistrationUi() {
      var regOpen = isRegistrationOpen();
      var profRegBtn = document.getElementById('profTabRegBtn');
      var profClosedNotice = document.getElementById('profTabRegClosedNotice');
      var saRegTab = document.querySelector('[data-satab="register"]');
      var saClosedBanner = document.getElementById('studentRegClosedBanner');
      if (profRegBtn) profRegBtn.classList.toggle('hidden', !regOpen);
      if (profClosedNotice) profClosedNotice.classList.toggle('hidden', regOpen);
      if (saRegTab) saRegTab.classList.toggle('hidden', !regOpen);
      if (saClosedBanner) saClosedBanner.classList.toggle('hidden', regOpen);
      var regForm = document.getElementById('studentRegForm');
      if (!regOpen && regForm && !regForm.classList.contains('hidden')) {
        switchStudentAuthTab('login');
      }
    }

    function updateStudentAuthUi() {
      var btn = document.getElementById('studentProfileNavBtn');
      var dot = document.getElementById('profileTabDot');
      var prof = (state.myData && state.myData.profile) || (state.studentAuth && state.studentAuth.profile);
      if (state.studentAuth && state.studentAuth.token && prof) {
        btn.textContent = 'My Profile (' + prof.index_no + ')';
        btn.className = 'btn btn-sm btn-emerald';
        dot.classList.remove('hidden');
      } else {
        btn.textContent = isRegistrationOpen() ? 'Create Profile / Sign In' : 'Sign In';
        btn.className = 'btn btn-sm btn-primary';
        dot.classList.add('hidden');
      }
      syncRegistrationUi();
    }

    function syncRequestLockUi() {
      var hasActive = Boolean(state.myData && state.myData.hasActiveRequest);
      var lockTargets = ['openSoloModalBtn', 'openGroupModalBtn', 'checkerPostBtn', 'myNewSoloBtn', 'myNewGroupBtn'];
      lockTargets.forEach(function(id) {
        var el = document.getElementById(id);
        if (!el) return;
        el.disabled = hasActive;
        el.classList.toggle('btn-locked', hasActive);
        if (hasActive) {
          el.title = 'Complete or cancel your active request in My Profile before creating a new request.';
        } else {
          el.removeAttribute('title');
        }
      });
      var banner = document.getElementById('activeRequestBanner');
      if (banner) {
        banner.classList.toggle('hidden', !hasActive);
        if (hasActive && state.myData.activeRequest) {
          document.getElementById('activeRequestBannerText').textContent =
            'Active request in progress: ' + state.myData.activeRequest.label + '. New request buttons are locked until this request is completed or cancelled.';
        }
      }
      var lockPill = document.getElementById('myReqLockPill');
      if (lockPill) {
        if (hasActive) {
          lockPill.textContent = 'Active Request In Progress - New Requests Locked';
          lockPill.className = 'pill pill-amber';
        } else {
          lockPill.textContent = 'Ready to Post a Request';
          lockPill.className = 'pill pill-emerald';
        }
      }
    }

    async function loadBootstrap() {
      try {
        var data = await apiFetch('/api/bootstrap');
        state.settings = data.settings || state.settings;
        state.stats = data.stats;
        state.students = data.students || [];
        state.groups = data.groups || [];
        state.merges = data.merges || [];
        renderAll();
      } catch (e) {
        showToast('Failed to load live data: ' + e.message);
      }
    }

    function renderAll() {
      document.getElementById('announcementText').textContent = state.settings.announcement || '';
      document.getElementById('deadlinePill').textContent = 'Deadline: ' + (state.settings.deadline_text || 'TBD');
      document.getElementById('minDistLabel').textContent = state.settings.min_districts || '3';
      document.getElementById('minDistHero').textContent = state.settings.min_districts || '3';
      document.getElementById('formLinkBtn').href = state.settings.official_form_url || '#';
      document.getElementById('sheetLinkBtn').href = state.settings.official_sheet_url || '#';
      var postPill = document.getElementById('postingStatusPill');
      if (state.settings.posting_enabled === 'true') {
        postPill.textContent = 'Posting Open';
        postPill.className = 'pill pill-emerald';
      } else {
        postPill.textContent = 'Posting Paused';
        postPill.className = 'pill pill-rose';
      }

      renderStats();
      renderGroups();
      renderStudents();
      renderMerges();
      renderCompleted();
      renderChecker();
      renderProfileTab();
      updateStudentAuthUi();
      syncRequestLockUi();
      updateAuthUi();
    }

    function renderStats() {
      var st = state.stats || { soloByRole: {}, demandByRole: {}, openGroups: 0, fullOrSubmittedGroups: 0, soloLookingTotal: 0, matchedStudents: 0 };
      document.getElementById('vmOpenGroups').textContent = st.openGroups || 0;
      document.getElementById('vmSoloLooking').textContent = st.soloLookingTotal || 0;
      document.getElementById('vmMerges').textContent = (state.merges || []).length;
      document.getElementById('vmFullGroups').textContent = st.fullOrSubmittedGroups || 0;

      var cards = [
        { label: 'IT Boys Looking', code: 'IT M', role: 'IT_M', solo: st.soloByRole.IT_M || 0, demand: st.demandByRole.IT_M || 0 },
        { label: 'IT Girls Looking', code: 'IT F', role: 'IT_F', solo: st.soloByRole.IT_F || 0, demand: st.demandByRole.IT_F || 0 },
        { label: 'ITM Boys Looking', code: 'ITM M', role: 'ITM_M', solo: st.soloByRole.ITM_M || 0, demand: st.demandByRole.ITM_M || 0 },
        { label: 'ITM Girls Looking', code: 'ITM F', role: 'ITM_F', solo: st.soloByRole.ITM_F || 0, demand: st.demandByRole.ITM_F || 0 }
      ];
      var html = cards.map(function(c) {
        return '<div class="stat-card">' +
          '<div class="stat-top"><span class="stat-icon">' + esc(c.code) + '</span>' +
          '<span class="pill pill-accent">Need ~' + c.demand + '</span></div>' +
          '<div class="stat-label">' + esc(c.label) + '</div>' +
          '<div class="stat-val">' + c.solo + '</div>' +
          '<div class="stat-sub">' + roleBadgeHtml(c.role) + '</div></div>';
      }).join('');
      document.getElementById('statsGrid').innerHTML = html;

      var openCount = state.groups.filter(function(g) { return g.status === 'open'; }).length;
      var fullCount = state.groups.filter(function(g) { return g.status === 'full' || g.status === 'submitted'; }).length;
      var lookCount = state.students.filter(function(s) { return s.status === 'looking'; }).length;
      document.getElementById('tabCountGroups').textContent = openCount;
      document.getElementById('tabCountStudents').textContent = lookCount;
      document.getElementById('tabCountMerges').textContent = state.merges.length;
      document.getElementById('tabCountFull').textContent = fullCount;
    }

    function renderGroupCard(g, compatInfo) {
      var v = g.validation || {};
      var neededBadges = ROLE_KEYS.filter(function(r) { return (v.neededRolesUnion && v.neededRolesUnion[r] > 0); })
        .map(function(r) { return roleBadgeHtml(r) + ' x' + v.neededRolesUnion[r]; }).join(' ');

      var slotsHtml = g.members.map(function(m) {
        return '<div class="slot-row"><span><strong>' + esc(m.name) + '</strong> <span class="muted">(' + esc(m.district) + ')</span></span>' + roleBadgeHtml(m.role) + '</div>';
      }).join('');
      for (var i = g.members.length; i < 5; i++) {
        slotsHtml += '<div class="slot-row slot-empty"><span class="muted">Open Slot ' + (i + 1) + '</span><span class="muted">' +
          (v.mustBeNewDistrict ? 'New District Req.' : 'Any allowed role') + '</span></div>';
      }

      var distText = (v.uniqueDistricts || []).length + '/' + (state.settings.min_districts || 3) + ' Districts (' + (v.uniqueDistricts || []).join(', ') + ')';
      var warnHtml = v.mustBeNewDistrict ? '<span class="pill pill-amber">Must NOT be from: ' + esc(v.uniqueDistricts.join(', ')) + '</span>' : '';
      var compatBadge = (compatInfo && compatInfo.show) ? '<span class="pill pill-emerald">' + esc(compatInfo.reason) + '</span>' : '';
      var verifiedBadge = g.verified_by_rep ? '<span class="pill pill-accent">Rep Verified</span>' : '';

      var waMsg = 'Hi ' + g.leader_name + ', I saw "' + g.team_name + '" on the UoM FIT B26 Group Finder. Is there an open slot?';

      var myProfId = state.studentAuth && state.studentAuth.profile ? state.studentAuth.profile.id : null;
      var canManage = (g.profile_id && myProfId && g.profile_id === myProfId) || !g.profile_id;
      var manageLabel = g.profile_id ? 'Manage' : 'Manage (PIN)';

      return '<article class="card' + (compatInfo && compatInfo.highlight ? ' highlight-match' : '') + '">' +
        '<div class="card-head"><div class="card-ident"><span class="avatar">' + esc(initials(g.team_name)) + '</span><div><h3 class="card-title">' + esc(g.team_name) + '</h3>' +
        '<div class="muted">Leader: ' + esc(g.leader_name) + (g.leader_index_no ? ' (' + esc(g.leader_index_no) + ')' : '') + ' &middot; ' + g.members.length + '/5 members</div></div></div>' +
        '<div class="btn-row">' + verifiedBadge + '<span class="pill">' + esc(g.status.toUpperCase()) + '</span></div></div>' +
        '<div class="btn-row">' + compatBadge + warnHtml + '</div>' +
        '<div class="muted"><strong>Districts:</strong> ' + esc(distText) + '</div>' +
        (neededBadges ? '<div class="muted"><strong>Can take:</strong> ' + neededBadges + '</div>' : '') +
        '<div class="slot-list">' + slotsHtml + '</div>' +
        (g.note ? '<div class="muted">"' + esc(g.note) + '"</div>' : '') +
        '<div class="card-foot">' +
        '<a class="btn btn-sm btn-wa" href="' + waLink(g.leader_whatsapp, waMsg) + '" target="_blank" rel="noopener">WhatsApp Leader</a>' +
        (canManage ? '<button class="btn btn-sm" onclick="openEditGroupModal(\\'' + esc(g.id) + '\\')" type="button">' + manageLabel + '</button>' : '') +
        '</div></article>';
    }

    function renderGroups() {
      var myRole = document.getElementById('grpFilterMyRole').value;
      var myDist = document.getElementById('grpFilterMyDistrict').value;
      var q = document.getElementById('grpSearch').value.trim().toLowerCase();
      var onlyCompat = document.getElementById('grpOnlyCompat').checked;

      var openGroups = state.groups.filter(function(g) { return g.status === 'open'; });
      var list = [];
      openGroups.forEach(function(g) {
        if (q) {
          var hay = (g.team_name + ' ' + g.leader_name + ' ' + g.note + ' ' + g.members.map(function(m){return m.name+' '+m.district;}).join(' ')).toLowerCase();
          if (hay.indexOf(q) === -1) return;
        }
        var chk = checkStudentForGroup(myRole, myDist, g);
        if ((myRole || myDist) && onlyCompat && !chk.compatible) return;
        list.push({ g: g, chk: chk });
      });

      var el = document.getElementById('groupsList');
      if (list.length === 0) {
        el.innerHTML = '<div class="card"><div class="muted">No matching open groups right now. Try clearing filters, posting your Solo profile, or checking Smart Merge!</div></div>';
        return;
      }
      el.innerHTML = list.map(function(item) {
        return renderGroupCard(item.g, {
          show: Boolean(myRole || myDist) && item.chk.compatible,
          highlight: Boolean(myRole || myDist) && item.chk.compatible,
          reason: item.chk.reason
        });
      }).join('');
    }

    function renderCompleted() {
      var done = state.groups.filter(function(g) { return g.status === 'full' || g.status === 'submitted'; });
      var el = document.getElementById('completedList');
      if (done.length === 0) {
        el.innerHTML = '<div class="card"><div class="muted">No full or submitted groups posted yet.</div></div>';
        return;
      }
      el.innerHTML = done.map(function(g) { return renderGroupCard(g, null); }).join('');
    }

    function renderStudents() {
      var role = document.getElementById('stuFilterRole').value;
      var dist = document.getElementById('stuFilterDistrict').value;
      var q = document.getElementById('stuSearch').value.trim().toLowerCase();
      var excl = state.excludedDistricts;

      var filtered = state.students.filter(function(s) {
        if (s.status !== 'looking') return false;
        if (role && s.role !== role) return false;
        if (dist && s.district !== dist) return false;
        if (excl.indexOf(s.district) !== -1) return false;
        if (q) {
          var hay = (s.name + ' ' + s.index_no + ' ' + s.district + ' ' + s.skills + ' ' + s.note).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      var el = document.getElementById('studentsList');
      if (filtered.length === 0) {
        el.innerHTML = '<div class="card"><div class="muted">No solo students match these filters right now.</div></div>';
        return;
      }
      var myProfId = state.studentAuth && state.studentAuth.profile ? state.studentAuth.profile.id : null;
      el.innerHTML = filtered.map(function(s) {
        var waMsg = 'Hi ' + s.name + ', we saw your profile (' + (ROLES[s.role] ? ROLES[s.role].label : s.role) + ', ' + s.district + ') on the UoM FIT B26 Group Finder. Would you like to join our Microcontroller project group?';
        var canManage = (s.profile_id && myProfId && s.profile_id === myProfId) || !s.profile_id;
        var manageLabel = s.profile_id ? 'Manage' : 'Manage (PIN)';
        return '<article class="card">' +
          '<div class="card-head"><div class="card-ident"><span class="avatar">' + esc(initials(s.name)) + '</span><div><h3 class="card-title">' + esc(s.name) + (s.index_no ? ' <span class="muted">(' + esc(s.index_no) + ')</span>' : '') + '</h3>' +
          '<div class="muted">District: <strong>' + esc(s.district) + '</strong></div></div></div>' +
          '<div class="btn-row">' + (s.verified_by_rep ? '<span class="pill pill-accent">Rep Verified</span>' : '') + roleBadgeHtml(s.role) + '</div></div>' +
          (s.skills ? '<div><span class="muted"><strong>Skills:</strong> ' + esc(s.skills) + '</span></div>' : '') +
          (s.note ? '<div class="muted">"' + esc(s.note) + '"</div>' : '') +
          '<div class="card-foot">' +
          '<a class="btn btn-sm btn-wa" href="' + waLink(s.whatsapp, waMsg) + '" target="_blank" rel="noopener">WhatsApp DM</a>' +
          (canManage ? '<button class="btn btn-sm" onclick="openEditSoloModal(\\'' + esc(s.id) + '\\')" type="button">' + manageLabel + '</button>' : '') +
          '</div></article>';
      }).join('');
    }

    function renderMerges() {
      var el = document.getElementById('mergesList');
      if (!state.merges || state.merges.length === 0) {
        el.innerHTML = '<div class="card"><div class="muted">No compatible group merges detected yet. Once open groups post, compatible 5-member or 4-member merges appear here automatically.</div></div>';
        return;
      }
      el.innerHTML = state.merges.map(function(m) {
        var msgA = 'Hi ' + m.groupA.leader_name + ', our team "' + m.groupB.team_name + '" matches with "' + m.groupA.team_name + '" on the B26 Group Finder (' + m.matchedCombos.join('/') + ')! Want to merge?';
        var msgB = 'Hi ' + m.groupB.leader_name + ', our team "' + m.groupA.team_name + '" matches with "' + m.groupB.team_name + '" on the B26 Group Finder (' + m.matchedCombos.join('/') + ')! Want to merge?';
        return '<article class="card highlight-match">' +
          '<div class="card-head"><h3 class="card-title">' + esc(m.groupA.team_name) + ' + ' + esc(m.groupB.team_name) + '</h3>' +
          '<span class="pill ' + (m.type === 'COMPLETE_5' ? 'pill-emerald' : 'pill-amber') + '">' +
          (m.type === 'COMPLETE_5' ? 'Complete 5/5 Team' : '4/5 (Needs 1 more)') + '</span></div>' +
          '<div class="muted"><strong>Valid Combos:</strong> ' + esc(m.matchedCombos.join(', ')) + '</div>' +
          '<div class="muted"><strong>Combined Districts (' + m.uniqueDistricts.length + '):</strong> ' + esc(m.uniqueDistricts.join(', ')) + '</div>' +
          '<div class="muted">' + esc(m.groupA.team_name) + ' (' + m.groupA.memberCount + ') led by ' + esc(m.groupA.leader_name) + ' &bull; ' +
          esc(m.groupB.team_name) + ' (' + m.groupB.memberCount + ') led by ' + esc(m.groupB.leader_name) + '</div>' +
          '<div class="card-foot">' +
          '<a class="btn btn-sm btn-wa" href="' + waLink(m.groupA.leader_whatsapp, msgA) + '" target="_blank" rel="noopener">DM ' + esc(m.groupA.leader_name) + '</a>' +
          '<a class="btn btn-sm btn-wa" href="' + waLink(m.groupB.leader_whatsapp, msgB) + '" target="_blank" rel="noopener">DM ' + esc(m.groupB.leader_name) + '</a>' +
          '</div></article>';
      }).join('');
    }

    function renderChecker() {
      var wrap = document.getElementById('checkerSlots');
      wrap.innerHTML = state.checkerMembers.map(function(m, idx) {
        return '<div class="form-grid member-editor-row">' +
          '<div class="field"><label>Member ' + (idx + 1) + ' Name</label>' +
          '<input class="input" value="' + esc(m.name) + '" onchange="updateCheckerMember(' + idx + ', \\'name\\', this.value)" /></div>' +
          '<div class="field"><label>Role</label>' +
          '<select onchange="updateCheckerMember(' + idx + ', \\'role\\', this.value)">' + roleOptionsHtml(m.role) + '</select></div>' +
          '<div class="field"><label>District</label>' +
          '<select onchange="updateCheckerMember(' + idx + ', \\'district\\', this.value)">' + districtOptionsHtml(m.district) + '</select></div>' +
          '<button class="btn btn-sm btn-danger" onclick="removeCheckerMember(' + idx + ')" type="button">Remove</button></div>';
      }).join('');
      var res = validateClientMembers(state.checkerMembers, state.settings.min_districts);
      var out = document.getElementById('checkerResult');
      if (res.isCompleteValid) {
        out.innerHTML = '<div class="alert alert-ok"><strong>VALID 5-MEMBER TEAM!</strong> Matches ' + esc(res.reachableCombos.join(', ')) + ' across ' + res.uniqueDistricts.length + ' districts (' + esc(res.uniqueDistricts.join(', ')) + '). Ready for the Official Google Form!</div>';
      } else if (res.isValidPartial) {
        var needs = ROLE_KEYS.filter(function(r) { return res.neededRolesUnion[r] > 0; }).map(function(r) { return ROLES[r].label + ' (up to ' + res.neededRolesUnion[r] + ')'; }).join(', ');
        out.innerHTML = '<div class="alert alert-warn"><strong>Valid Partial Team (' + state.checkerMembers.length + '/5).</strong> Reachable: ' + esc(res.reachableCombos.join(', ')) + '. Still can add: ' + esc(needs) + '. ' + (res.mustBeNewDistrict ? 'Remaining slots MUST be from new districts!' : '') + '</div>';
      } else {
        out.innerHTML = '<div class="alert alert-err"><strong>Invalid Combination:</strong> ' + esc(res.errors.join(' ')) + '</div>';
      }
    }

    window.updateCheckerMember = function(idx, key, val) {
      state.checkerMembers[idx][key] = val;
      renderChecker();
    };
    window.removeCheckerMember = function(idx) {
      if (state.checkerMembers.length <= 1) return;
      state.checkerMembers.splice(idx, 1);
      renderChecker();
    };

    function renderGroupMembersEditor() {
      var wrap = document.getElementById('grpMembersEditor');
      wrap.innerHTML = state.grpEditorMembers.map(function(m, idx) {
        return '<div class="form-grid member-editor-row">' +
          '<div class="field"><label>Member ' + (idx + 1) + ' Name *</label>' +
          '<input class="input" required value="' + esc(m.name) + '" oninput="updateGrpMember(' + idx + ', \\'name\\', this.value)" placeholder="Member name" /></div>' +
          '<div class="field"><label>Role</label>' +
          '<select onchange="updateGrpMember(' + idx + ', \\'role\\', this.value)">' + roleOptionsHtml(m.role) + '</select></div>' +
          '<div class="field"><label>District</label>' +
          '<select onchange="updateGrpMember(' + idx + ', \\'district\\', this.value)">' + districtOptionsHtml(m.district) + '</select></div>' +
          '<button class="btn btn-sm btn-danger" onclick="removeGrpMember(' + idx + ')" type="button">X</button></div>';
      }).join('');
      var res = validateClientMembers(state.grpEditorMembers, state.settings.min_districts);
      var box = document.getElementById('grpLiveValidation');
      if (res.isCompleteValid) {
        box.innerHTML = '<div class="alert alert-ok">Complete 5/5 valid team (' + esc(res.reachableCombos.join(', ')) + ').</div>';
      } else if (res.isValidPartial) {
        box.innerHTML = '<div class="alert alert-ok">Valid partial group (' + state.grpEditorMembers.length + '/5). Reachable: ' + esc(res.reachableCombos.join(', ')) + '.</div>';
      } else {
        box.innerHTML = '<div class="alert alert-err">' + esc(res.errors.join(' ')) + '</div>';
      }
    }

    window.updateGrpMember = function(idx, key, val) {
      state.grpEditorMembers[idx][key] = val;
      renderGroupMembersEditor();
    };
    window.removeGrpMember = function(idx) {
      if (state.grpEditorMembers.length <= 1) return;
      state.grpEditorMembers.splice(idx, 1);
      renderGroupMembersEditor();
    };

    function switchStudentAuthTab(tabName) {
      if (tabName === 'register' && !isRegistrationOpen()) {
        tabName = 'login';
      }
      document.querySelectorAll('[data-satab]').forEach(function(b) {
        b.classList.toggle('active', b.getAttribute('data-satab') === tabName);
      });
      document.getElementById('studentRegForm').classList.toggle('hidden', tabName !== 'register');
      document.getElementById('studentLoginForm').classList.toggle('hidden', tabName !== 'login');
    }

    function openStudentAuthModal(defaultTab, promptMsg) {
      document.getElementById('studentRegForm').reset();
      document.getElementById('studentLoginForm').reset();
      document.getElementById('studentRegErr').classList.add('hidden');
      document.getElementById('studentLoginErr').classList.add('hidden');
      document.getElementById('regIndexHint').textContent = 'Format: 26 + 4 digits + 1 CAPITAL letter';
      document.getElementById('regIndexHint').className = 'index-hint';
      document.getElementById('loginIndexHint').textContent = 'Format: 26 + 4 digits + 1 CAPITAL letter';
      document.getElementById('loginIndexHint').className = 'index-hint';
      var banner = document.getElementById('studentAuthPromptBanner');
      if (promptMsg) {
        banner.textContent = promptMsg;
        banner.classList.remove('hidden');
      } else {
        banner.classList.add('hidden');
      }
      syncRegistrationUi();
      var effectiveTab = isRegistrationOpen() ? (defaultTab || 'register') : 'login';
      switchStudentAuthTab(effectiveTab);
      openModal('studentAuthModal');
    }

    async function runPendingActionAfterAuth() {
      var act = state.pendingAction;
      state.pendingAction = null;
      if (!act) return;
      if (state.myData && state.myData.hasActiveRequest) {
        switchMainTab('profile');
        showToast('You already have an active request in progress. Manage or complete it here first.');
        return;
      }
      if (act === 'solo') openCreateSoloModal();
      else if (act === 'group') openCreateGroupModalWithMembers();
      else if (act === 'checkerGroup') openCreateGroupModalWithMembers(JSON.parse(JSON.stringify(state.checkerMembers)));
    }

    document.getElementById('studentProfileNavBtn').onclick = function() {
      if (state.studentAuth && state.studentAuth.token) {
        switchMainTab('profile');
        document.getElementById('tab-profile').scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        state.pendingAction = null;
        openStudentAuthModal(isRegistrationOpen() ? 'register' : 'login', '');
      }
    };
    document.getElementById('profTabRegBtn').onclick = function() {
      state.pendingAction = null;
      if (!isRegistrationOpen()) {
        showToast('New profile creation is currently blocked by Admin.');
        openStudentAuthModal('login', '');
      } else {
        openStudentAuthModal('register', '');
      }
    };
    document.getElementById('profTabLoginBtn').onclick = function() { state.pendingAction = null; openStudentAuthModal('login', ''); };
    document.getElementById('goMyProfileBannerBtn').onclick = function() { switchMainTab('profile'); };
    document.getElementById('soloGoProfileBtn').onclick = function() { closeModal('soloModal'); switchMainTab('profile'); };

    document.getElementById('studentSignOutBtn').onclick = function() {
      state.studentAuth = null;
      state.myData = null;
      localStorage.removeItem('fit26_student_auth');
      updateStudentAuthUi();
      renderProfileTab();
      syncRequestLockUi();
      renderGroups();
      renderStudents();
      renderCompleted();
      showToast('Signed out of Student Profile.');
    };

    document.getElementById('studentRegForm').onsubmit = async function(e) {
      e.preventDefault();
      var errEl = document.getElementById('studentRegErr');
      errEl.classList.add('hidden');
      if (!isRegistrationOpen()) {
        errEl.textContent = 'New profile creation is currently blocked by Admin. Existing students can still sign in.';
        errEl.classList.remove('hidden');
        return;
      }
      var regIdxEl = document.getElementById('regIndex');
      if (!checkIndexNoInput(regIdxEl, document.getElementById('regIndexHint'))) {
        errEl.textContent = 'Index number is mandatory and must match 26XXXXA (last character MUST be a CAPITAL letter, e.g. 264123A).';
        errEl.classList.remove('hidden');
        return;
      }
      var btn = document.getElementById('regSubmitBtn');
      await withButtonBusy(btn, 'Creating Profile...', async function() {
        try {
          var res = await apiFetch('/api/student-auth/register', {
            method: 'POST',
            body: JSON.stringify({
              index_no: regIdxEl.value.trim(),
              name: document.getElementById('regName').value,
              role: document.getElementById('regRole').value,
              district: document.getElementById('regDistrict').value,
              whatsapp: document.getElementById('regWa').value,
              skills: document.getElementById('regSkills').value,
              pin: document.getElementById('regPin').value
            })
          });
          state.studentAuth = res;
          localStorage.setItem('fit26_student_auth', JSON.stringify(res));
          closeModal('studentAuthModal');
          await loadMyProfile();
          showToast('Student Profile created (' + res.profile.index_no + ')!');
          await runPendingActionAfterAuth();
        } catch (err) {
          errEl.textContent = err.message;
          errEl.classList.remove('hidden');
        }
      });
    };

    document.getElementById('studentLoginForm').onsubmit = async function(e) {
      e.preventDefault();
      var errEl = document.getElementById('studentLoginErr');
      errEl.classList.add('hidden');
      var loginIdxEl = document.getElementById('loginIndex');
      if (!checkIndexNoInput(loginIdxEl, document.getElementById('loginIndexHint'))) {
        errEl.textContent = 'Index number must match 26XXXXA (last character MUST be a CAPITAL letter).';
        errEl.classList.remove('hidden');
        return;
      }
      var btn = document.getElementById('loginSubmitBtn');
      await withButtonBusy(btn, 'Signing In...', async function() {
        try {
          var res = await apiFetch('/api/student-auth/login', {
            method: 'POST',
            body: JSON.stringify({
              index_no: loginIdxEl.value.trim(),
              pin: document.getElementById('loginPin').value
            })
          });
          state.studentAuth = res;
          localStorage.setItem('fit26_student_auth', JSON.stringify(res));
          closeModal('studentAuthModal');
          await loadMyProfile();
          showToast('Welcome back, ' + res.profile.name + '!');
          await runPendingActionAfterAuth();
        } catch (err) {
          errEl.textContent = err.message;
          errEl.classList.remove('hidden');
        }
      });
    };

    document.getElementById('editProfileForm').onsubmit = async function(e) {
      e.preventDefault();
      var errEl = document.getElementById('editProfErr');
      errEl.classList.add('hidden');
      var btn = document.getElementById('editProfSaveBtn');
      await withButtonBusy(btn, 'Saving...', async function() {
        try {
          var payload = {
            name: document.getElementById('editProfName').value,
            role: document.getElementById('editProfRole').value,
            district: document.getElementById('editProfDistrict').value,
            whatsapp: document.getElementById('editProfWa').value,
            skills: document.getElementById('editProfSkills').value
          };
          var newPin = document.getElementById('editProfNewPin').value.trim();
          if (newPin) {
            payload.current_pin = document.getElementById('editProfCurrPin').value.trim();
            payload.new_pin = newPin;
          }
          await apiFetch('/api/my/profile', { method: 'PATCH', body: JSON.stringify(payload) });
          document.getElementById('editProfCurrPin').value = '';
          document.getElementById('editProfNewPin').value = '';
          showToast('Profile updated!');
          await Promise.all([loadMyProfile(), loadBootstrap()]);
        } catch (err) {
          errEl.textContent = err.message;
          errEl.classList.remove('hidden');
        }
      });
    };

    function statusPillForRequest(kind, status) {
      if (kind === 'solo') {
        if (status === 'looking') return '<span class="pill pill-amber">Looking (Active)</span>';
        if (status === 'matched') return '<span class="pill pill-emerald">Completed (Matched)</span>';
        return '<span class="pill">Cancelled</span>';
      }
      if (status === 'open') return '<span class="pill pill-amber">Open (Active)</span>';
      if (status === 'full') return '<span class="pill pill-emerald">Full (5/5)</span>';
      if (status === 'submitted') return '<span class="pill pill-emerald">Submitted</span>';
      return '<span class="pill">Cancelled</span>';
    }

    function renderProfileTab() {
      var outEl = document.getElementById('profileLoggedOutView');
      var inEl = document.getElementById('profileLoggedInView');
      if (!state.studentAuth || !state.studentAuth.token || !state.myData || !state.myData.profile) {
        outEl.classList.remove('hidden');
        inEl.classList.add('hidden');
        return;
      }
      outEl.classList.add('hidden');
      inEl.classList.remove('hidden');

      var p = state.myData.profile;
      document.getElementById('myProfAvatar').textContent = initials(p.name);
      document.getElementById('myProfDisplayName').textContent = p.name;
      document.getElementById('myProfIndexPill').textContent = p.index_no;
      document.getElementById('myProfRoleBadge').innerHTML = roleBadgeHtml(p.role);
      document.getElementById('myProfMetaText').textContent = ' · ' + p.district + ' · ' + p.whatsapp;

      document.getElementById('editProfIndex').value = p.index_no;
      document.getElementById('editProfName').value = p.name;
      document.getElementById('editProfRole').value = p.role;
      document.getElementById('editProfDistrict').value = p.district;
      document.getElementById('editProfWa').value = p.whatsapp;
      document.getElementById('editProfSkills').value = p.skills || '';

      var combined = [];
      (state.myData.soloRequests || []).forEach(function(s) {
        combined.push({ kind: 'solo', created_at: s.created_at, item: s });
      });
      (state.myData.groupRequests || []).forEach(function(g) {
        combined.push({ kind: 'group', created_at: g.created_at, item: g });
      });
      combined.sort(function(a, b) {
        return String(b.created_at || '').localeCompare(String(a.created_at || ''));
      });

      document.getElementById('myRequestsCount').textContent = combined.length;
      var listEl = document.getElementById('myRequestsList');
      if (combined.length === 0) {
        listEl.innerHTML = '<div class="card"><div class="muted">You have not created any Solo or Group requests yet. Use the buttons above when ready!</div></div>';
        syncRequestLockUi();
        return;
      }

      listEl.innerHTML = combined.map(function(entry) {
        var isSolo = entry.kind === 'solo';
        var item = entry.item;
        var dateText = (entry.created_at || '').slice(0, 10);
        if (isSolo) {
          var isActSolo = item.status === 'looking';
          return '<article class="card' + (isActSolo ? ' highlight-match' : '') + '">' +
            '<div class="card-head"><div><span class="pill pill-accent">Solo Request</span> <span class="muted">' + esc(dateText) + '</span>' +
            '<h3 class="card-title" style="margin-top:6px;">Looking for a 5-Member Group</h3></div>' +
            statusPillForRequest('solo', item.status) + '</div>' +
            (item.skills ? '<div class="muted"><strong>Skills:</strong> ' + esc(item.skills) + '</div>' : '') +
            (item.note ? '<div class="muted">"' + esc(item.note) + '"</div>' : '') +
            (isActSolo ? '<div class="card-foot">' +
              '<button class="btn btn-sm" onclick="openEditSoloModal(\\'' + esc(item.id) + '\\')" type="button">Edit Note</button>' +
              '<button class="btn btn-sm btn-primary" onclick="markMySoloCompleted(\\'' + esc(item.id) + '\\', this)" type="button">Mark Completed (Got a Group)</button>' +
              '<button class="btn btn-sm btn-danger" onclick="cancelMySoloRequest(\\'' + esc(item.id) + '\\', this)" type="button">Cancel Request</button>' +
            '</div>' : '') +
            '</article>';
        }
        var g = item;
        var v = g.validation || {};
        var isOpen = g.status === 'open';
        var isFull = g.status === 'full';
        var membersLine = (g.members || []).map(function(m) { return esc(m.name) + ' (' + esc(m.district) + ')'; }).join(', ');
        return '<article class="card' + (isOpen ? ' highlight-match' : '') + '">' +
          '<div class="card-head"><div><span class="pill pill-accent">Group Request</span> <span class="muted">' + esc(dateText) + '</span>' +
          '<h3 class="card-title" style="margin-top:6px;">' + esc(g.team_name) + '</h3></div>' +
          statusPillForRequest('group', g.status) + '</div>' +
          '<div class="muted"><strong>Members (' + (g.members || []).length + '/5):</strong> ' + membersLine + '</div>' +
          '<div class="muted"><strong>Districts:</strong> ' + esc((v.uniqueDistricts || []).join(', ')) + '</div>' +
          (g.note ? '<div class="muted">"' + esc(g.note) + '"</div>' : '') +
          ((isOpen || isFull) ? '<div class="card-foot">' +
            (isOpen ? '<button class="btn btn-sm" onclick="openEditGroupModal(\\'' + esc(g.id) + '\\')" type="button">Edit Team / Members</button>' : '') +
            (isOpen && v.isCompleteValid ? '<button class="btn btn-sm btn-primary" onclick="markMyGroupSubmitted(\\'' + esc(g.id) + '\\', this)" type="button">Mark Completed (Submitted)</button>' : '') +
            (isFull ? '<button class="btn btn-sm btn-primary" onclick="markMyGroupSubmitted(\\'' + esc(g.id) + '\\', this)" type="button">Mark Submitted (Google Form)</button>' : '') +
            (isOpen ? '<button class="btn btn-sm btn-danger" onclick="cancelMyGroupRequest(\\'' + esc(g.id) + '\\', this)" type="button">Cancel Request</button>' : '') +
          '</div>' : '') +
          '</article>';
      }).join('');
      syncRequestLockUi();
    }

    window.markMySoloCompleted = async function(id, btn) {
      await withButtonBusy(btn, 'Updating...', async function() {
        try {
          await apiFetch('/api/students/' + id, { method: 'PATCH', body: JSON.stringify({ status: 'matched' }) });
          showToast('Solo request marked completed! Request buttons are now unlocked.');
          await Promise.all([loadMyProfile(), loadBootstrap()]);
        } catch (err) { showToast(err.message); }
      });
    };

    window.cancelMySoloRequest = async function(id, btn) {
      if (!confirm('Cancel this Solo request?')) return;
      await withButtonBusy(btn, 'Cancelling...', async function() {
        try {
          await apiFetch('/api/students/' + id, { method: 'DELETE', body: JSON.stringify({}) });
          showToast('Solo request cancelled.');
          await Promise.all([loadMyProfile(), loadBootstrap()]);
        } catch (err) { showToast(err.message); }
      });
    };

    window.markMyGroupSubmitted = async function(id, btn) {
      await withButtonBusy(btn, 'Updating...', async function() {
        try {
          await apiFetch('/api/groups/' + id, { method: 'PATCH', body: JSON.stringify({ status: 'submitted' }) });
          showToast('Group marked Submitted!');
          await Promise.all([loadMyProfile(), loadBootstrap()]);
        } catch (err) { showToast(err.message); }
      });
    };

    window.cancelMyGroupRequest = async function(id, btn) {
      if (!confirm('Cancel this Group request?')) return;
      await withButtonBusy(btn, 'Cancelling...', async function() {
        try {
          await apiFetch('/api/groups/' + id, { method: 'DELETE', body: JSON.stringify({}) });
          showToast('Group request cancelled.');
          await Promise.all([loadMyProfile(), loadBootstrap()]);
        } catch (err) { showToast(err.message); }
      });
    };

    function setLegacySoloRequired(isReq) {
      ['soloName', 'soloWa', 'soloPin'].forEach(function(id) {
        var el = document.getElementById(id);
        if (el) el.required = Boolean(isReq);
      });
    }

    function openCreateSoloModal() {
      if (!state.studentAuth || !state.studentAuth.token || !state.myData || !state.myData.profile) {
        state.pendingAction = 'solo';
        openStudentAuthModal(
          isRegistrationOpen() ? 'register' : 'login',
          isRegistrationOpen()
            ? 'Create or sign in to your Student Profile before creating a Solo request.'
            : 'Sign in to your Student Profile before creating a Solo request.'
        );
        return;
      }
      if (state.myData.hasActiveRequest) {
        switchMainTab('profile');
        showToast('Complete or cancel your active request in My Profile first.');
        return;
      }
      var p = state.myData.profile;
      document.getElementById('soloModalTitle').textContent = 'Create Solo Request (I Need a Group)';
      document.getElementById('soloEditId').value = '';
      document.getElementById('soloForm').reset();
      document.getElementById('soloLegacyFields').classList.add('hidden');
      setLegacySoloRequired(false);
      document.getElementById('soloProfileBanner').classList.remove('hidden');
      document.getElementById('soloProfileSummary').textContent = p.name + ' · ' + p.index_no + ' · ' + (ROLES[p.role] ? ROLES[p.role].label : p.role) + ' · ' + p.district;
      document.getElementById('soloSkills').value = p.skills || '';
      document.getElementById('soloStatusWrap').classList.add('hidden');
      document.getElementById('soloDeleteBtn').classList.add('hidden');
      document.getElementById('soloFormErr').classList.add('hidden');
      openModal('soloModal');
    }

    document.getElementById('openSoloModalBtn').onclick = openCreateSoloModal;
    document.getElementById('myNewSoloBtn').onclick = openCreateSoloModal;

    window.openEditSoloModal = function(id) {
      var s = state.students.find(function(x) { return x.id === id; }) ||
        ((state.myData && state.myData.soloRequests) || []).find(function(x) { return x.id === id; });
      if (!s) return;
      var myProfId = state.studentAuth && state.studentAuth.profile ? state.studentAuth.profile.id : null;
      var owned = Boolean(s.profile_id && myProfId && s.profile_id === myProfId);

      document.getElementById('soloModalTitle').textContent = owned ? 'Manage Solo Request' : 'Manage Legacy Solo Listing (PIN)';
      document.getElementById('soloEditId').value = s.id;
      document.getElementById('soloSkills').value = s.skills || '';
      document.getElementById('soloNote').value = s.note || '';
      document.getElementById('soloStatus').value = s.status;
      document.getElementById('soloStatusWrap').classList.remove('hidden');
      document.getElementById('soloDeleteBtn').classList.remove('hidden');
      document.getElementById('soloFormErr').classList.add('hidden');

      if (owned) {
        document.getElementById('soloLegacyFields').classList.add('hidden');
        setLegacySoloRequired(false);
        document.getElementById('soloProfileBanner').classList.remove('hidden');
        document.getElementById('soloProfileSummary').textContent = s.name + ' · ' + s.index_no + ' · ' + s.district;
      } else {
        document.getElementById('soloProfileBanner').classList.add('hidden');
        document.getElementById('soloLegacyFields').classList.remove('hidden');
        setLegacySoloRequired(true);
        document.getElementById('soloName').value = s.name;
        document.getElementById('soloIndex').value = s.index_no || '';
        document.getElementById('soloRole').value = s.role;
        document.getElementById('soloDistrict').value = s.district;
        document.getElementById('soloWa').value = s.whatsapp;
        document.getElementById('soloPin').value = '';
        document.getElementById('soloPin').placeholder = 'Enter your 4-digit PIN';
      }
      openModal('soloModal');
    };

    document.getElementById('soloForm').onsubmit = async function(e) {
      e.preventDefault();
      var errEl = document.getElementById('soloFormErr');
      errEl.classList.add('hidden');
      var editId = document.getElementById('soloEditId').value;
      var legacyVisible = !document.getElementById('soloLegacyFields').classList.contains('hidden');
      var payload = {
        skills: document.getElementById('soloSkills').value,
        note: document.getElementById('soloNote').value
      };
      if (legacyVisible) {
        payload.name = document.getElementById('soloName').value;
        payload.index_no = document.getElementById('soloIndex').value.trim();
        payload.role = document.getElementById('soloRole').value;
        payload.district = document.getElementById('soloDistrict').value;
        payload.whatsapp = document.getElementById('soloWa').value;
        payload.pin = document.getElementById('soloPin').value;
      }
      if (editId) payload.status = document.getElementById('soloStatus').value;

      var btn = document.getElementById('soloSubmitBtn');
      await withButtonBusy(btn, 'Saving...', async function() {
        try {
          if (editId) {
            await apiFetch('/api/students/' + editId, { method: 'PATCH', body: JSON.stringify(payload) });
            showToast('Solo request updated!');
          } else {
            await apiFetch('/api/students', { method: 'POST', body: JSON.stringify(payload) });
            showToast('Solo request published! Manage or mark completed anytime in My Profile.');
          }
          closeModal('soloModal');
          await Promise.all([loadMyProfile(), loadBootstrap()]);
        } catch (err) {
          errEl.textContent = err.message;
          errEl.classList.remove('hidden');
        }
      });
    };

    document.getElementById('soloDeleteBtn').onclick = async function() {
      var editId = document.getElementById('soloEditId').value;
      var legacyVisible = !document.getElementById('soloLegacyFields').classList.contains('hidden');
      var pin = document.getElementById('soloPin').value;
      var errEl = document.getElementById('soloFormErr');
      if (legacyVisible && !/^\\d{4}$/.test(pin)) {
        errEl.textContent = 'Enter your 4-digit PIN to remove this listing.';
        errEl.classList.remove('hidden');
        return;
      }
      var btn = document.getElementById('soloDeleteBtn');
      await withButtonBusy(btn, 'Cancelling...', async function() {
        try {
          await apiFetch('/api/students/' + editId, { method: 'DELETE', body: JSON.stringify(legacyVisible ? { pin: pin } : {}) });
          closeModal('soloModal');
          showToast('Solo request cancelled.');
          await Promise.all([loadMyProfile(), loadBootstrap()]);
        } catch (err) {
          errEl.textContent = err.message;
          errEl.classList.remove('hidden');
        }
      });
    };

    function openCreateGroupModalWithMembers(members) {
      if (!state.studentAuth || !state.studentAuth.token || !state.myData || !state.myData.profile) {
        state.pendingAction = members ? 'checkerGroup' : 'group';
        openStudentAuthModal(
          isRegistrationOpen() ? 'register' : 'login',
          isRegistrationOpen()
            ? 'Create or sign in to your Student Profile before creating a Group request.'
            : 'Sign in to your Student Profile before creating a Group request.'
        );
        return;
      }
      if (state.myData.hasActiveRequest) {
        switchMainTab('profile');
        showToast('Complete or cancel your active request in My Profile first.');
        return;
      }
      var p = state.myData.profile;
      document.getElementById('groupModalTitle').textContent = 'Create Group Request (Need Members)';
      document.getElementById('grpEditId').value = '';
      document.getElementById('groupForm').reset();
      document.getElementById('grpLeaderName').value = p.name;
      document.getElementById('grpLeaderWa').value = p.whatsapp;
      document.getElementById('grpProfileBanner').classList.remove('hidden');
      document.getElementById('grpProfileSummary').textContent = 'Creating with profile: ' + p.name + ' (' + p.index_no + ')';
      document.getElementById('grpPinWrap').classList.add('hidden');
      document.getElementById('grpPin').required = false;
      document.getElementById('grpStatusWrap').classList.add('hidden');
      document.getElementById('grpDeleteBtn').classList.add('hidden');
      document.getElementById('grpFormErr').classList.add('hidden');
      state.grpEditorMembers = members || [{ name: p.name, role: p.role, district: p.district }];
      renderGroupMembersEditor();
      openModal('groupModal');
    }

    document.getElementById('openGroupModalBtn').onclick = function() { openCreateGroupModalWithMembers(); };
    document.getElementById('myNewGroupBtn').onclick = function() { openCreateGroupModalWithMembers(); };
    document.getElementById('checkerPostBtn').onclick = function() {
      openCreateGroupModalWithMembers(JSON.parse(JSON.stringify(state.checkerMembers)));
    };
    document.getElementById('grpAddMemberBtn').onclick = function() {
      if (state.grpEditorMembers.length >= 5) return showToast('Max 5 members per group.');
      state.grpEditorMembers.push({ name: '', role: 'ITM_F', district: 'Kandy' });
      renderGroupMembersEditor();
    };

    window.openEditGroupModal = function(id) {
      var g = state.groups.find(function(x) { return x.id === id; }) ||
        ((state.myData && state.myData.groupRequests) || []).find(function(x) { return x.id === id; });
      if (!g) return;
      var myProfId = state.studentAuth && state.studentAuth.profile ? state.studentAuth.profile.id : null;
      var owned = Boolean(g.profile_id && myProfId && g.profile_id === myProfId);

      document.getElementById('groupModalTitle').textContent = owned ? 'Manage Group Request' : 'Manage Legacy Group (Enter 4-Digit PIN)';
      document.getElementById('grpEditId').value = g.id;
      document.getElementById('grpTeamName').value = g.team_name;
      document.getElementById('grpLeaderName').value = g.leader_name;
      document.getElementById('grpLeaderWa').value = g.leader_whatsapp;
      document.getElementById('grpNote').value = g.note || '';
      document.getElementById('grpStatus').value = g.status;
      document.getElementById('grpStatusWrap').classList.remove('hidden');
      document.getElementById('grpDeleteBtn').classList.remove('hidden');
      document.getElementById('grpFormErr').classList.add('hidden');

      if (owned) {
        document.getElementById('grpProfileBanner').classList.remove('hidden');
        document.getElementById('grpProfileSummary').textContent = 'Signed in owner · ' + (g.leader_index_no || '');
        document.getElementById('grpPinWrap').classList.add('hidden');
        document.getElementById('grpPin').required = false;
      } else {
        document.getElementById('grpProfileBanner').classList.add('hidden');
        document.getElementById('grpPinWrap').classList.remove('hidden');
        document.getElementById('grpPin').required = true;
        document.getElementById('grpPin').value = '';
        document.getElementById('grpPin').placeholder = 'Enter your 4-digit PIN';
      }

      state.grpEditorMembers = JSON.parse(JSON.stringify(g.members || []));
      renderGroupMembersEditor();
      openModal('groupModal');
    };

    document.getElementById('groupForm').onsubmit = async function(e) {
      e.preventDefault();
      var errEl = document.getElementById('grpFormErr');
      errEl.classList.add('hidden');
      var editId = document.getElementById('grpEditId').value;
      var pinVisible = !document.getElementById('grpPinWrap').classList.contains('hidden');
      var payload = {
        team_name: document.getElementById('grpTeamName').value,
        leader_name: document.getElementById('grpLeaderName').value,
        leader_whatsapp: document.getElementById('grpLeaderWa').value,
        note: document.getElementById('grpNote').value,
        members: state.grpEditorMembers
      };
      if (pinVisible) payload.pin = document.getElementById('grpPin').value;
      if (editId) payload.status = document.getElementById('grpStatus').value;

      var btn = document.getElementById('grpSubmitBtn');
      await withButtonBusy(btn, 'Saving...', async function() {
        try {
          if (editId) {
            await apiFetch('/api/groups/' + editId, { method: 'PATCH', body: JSON.stringify(payload) });
            showToast('Group updated!');
          } else {
            await apiFetch('/api/groups', { method: 'POST', body: JSON.stringify(payload) });
            showToast('Group request published!');
          }
          closeModal('groupModal');
          await Promise.all([loadMyProfile(), loadBootstrap()]);
        } catch (err) {
          errEl.textContent = err.message;
          errEl.classList.remove('hidden');
        }
      });
    };

    document.getElementById('grpDeleteBtn').onclick = async function() {
      var editId = document.getElementById('grpEditId').value;
      var pinVisible = !document.getElementById('grpPinWrap').classList.contains('hidden');
      var pin = document.getElementById('grpPin').value;
      var errEl = document.getElementById('grpFormErr');
      if (pinVisible && !/^\\d{4}$/.test(pin)) {
        errEl.textContent = 'Enter your 4-digit PIN to cancel this group.';
        errEl.classList.remove('hidden');
        return;
      }
      var btn = document.getElementById('grpDeleteBtn');
      await withButtonBusy(btn, 'Cancelling...', async function() {
        try {
          await apiFetch('/api/groups/' + editId, { method: 'DELETE', body: JSON.stringify(pinVisible ? { pin: pin } : {}) });
          closeModal('groupModal');
          showToast('Group request cancelled.');
          await Promise.all([loadMyProfile(), loadBootstrap()]);
        } catch (err) {
          errEl.textContent = err.message;
          errEl.classList.remove('hidden');
        }
      });
    };

    function updateAuthUi() {
      var isAuthed = Boolean(state.auth && state.auth.token);
      document.getElementById('authBtn').classList.toggle('hidden', isAuthed);
      document.getElementById('panelBtn').classList.toggle('hidden', !isAuthed);
      document.getElementById('logoutBtn').classList.toggle('hidden', !isAuthed);
      if (isAuthed) {
        var isAdmin = state.auth.role === 'admin';
        document.getElementById('panelBtn').textContent = isAdmin ? 'Admin Panel' : 'Rep Panel';
        document.getElementById('panelTitle').textContent = isAdmin ? 'Super Admin & Rep Management Panel' : 'Student Batch Rep Panel';
        document.getElementById('panelSub').textContent = 'Signed in as ' + state.auth.name + ' (' + state.auth.role.toUpperCase() + ')';
        document.querySelectorAll('.admin-only').forEach(function(el) {
          el.classList.toggle('hidden', !isAdmin);
        });
      }
    }

    document.getElementById('authBtn').onclick = function() {
      document.getElementById('authErr').classList.add('hidden');
      document.getElementById('authForm').reset();
      openModal('authModal');
    };
    document.getElementById('logoutBtn').onclick = function() {
      state.auth = null;
      localStorage.removeItem('fit26_auth');
      closeModal('panelModal');
      updateAuthUi();
      showToast('Logged out.');
    };
    document.getElementById('authForm').onsubmit = async function(e) {
      e.preventDefault();
      var errEl = document.getElementById('authErr');
      errEl.classList.add('hidden');
      try {
        var res = await apiFetch('/api/auth/login', {
          method: 'POST',
          body: JSON.stringify({
            role: document.getElementById('authRole').value,
            passcode: document.getElementById('authPasscode').value
          })
        });
        state.auth = res;
        localStorage.setItem('fit26_auth', JSON.stringify(res));
        closeModal('authModal');
        updateAuthUi();
        showToast('Welcome, ' + res.name + '!');
        await openManagementPanel();
      } catch (err) {
        errEl.textContent = err.message;
        errEl.classList.remove('hidden');
      }
    };

    document.getElementById('panelBtn').onclick = openManagementPanel;

    async function downloadProtectedCsv(type) {
      try {
        var res = await fetch('/api/manage/export.csv?type=' + type, {
          headers: { 'Authorization': 'Bearer ' + state.auth.token }
        });
        if (!res.ok) throw new Error('Export failed');
        var blob = await res.blob();
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'fit26-' + type + '.csv';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      } catch (e) { showToast(e.message); }
    }
    document.getElementById('exportGroupsBtn').onclick = function(e) { e.preventDefault(); downloadProtectedCsv('groups'); };
    document.getElementById('exportStudentsBtn').onclick = function(e) { e.preventDefault(); downloadProtectedCsv('students'); };

    async function openManagementPanel() {
      openModal('panelModal');
      await refreshManagementData();
    }

    async function refreshManagementData() {
      try {
        var ov = await apiFetch('/api/manage/overview');
        state.overview = ov;
        renderPanelAssign();
        renderPanelProfiles();
        renderPanelStudents();
        renderPanelGroups();
        if (state.auth && state.auth.role === 'admin') {
          var s = ov.settings || {};
          document.getElementById('setAnnouncement').value = s.announcement || '';
          document.getElementById('setFormUrl').value = s.official_form_url || '';
          document.getElementById('setSheetUrl').value = s.official_sheet_url || '';
          document.getElementById('setDeadline').value = s.deadline_text || '';
          document.getElementById('setMinDist').value = s.min_districts || '3';
          document.getElementById('setPosting').value = s.posting_enabled || 'true';
          document.getElementById('setRegistration').value = s.registration_enabled || 'false';
          var [repsData, logsData] = await Promise.all([
            apiFetch('/api/admin/reps'),
            apiFetch('/api/admin/audit-logs')
          ]);
          renderPanelReps(repsData.reps || []);
          renderPanelAudit(logsData.logs || []);
        }
      } catch (e) {
        showToast(e.message);
      }
    }

    function renderPanelAssign() {
      var ov = state.overview;
      if (!ov) return;
      var looking = (ov.students || []).filter(function(s) { return s.status === 'looking'; });
      var openGrps = (ov.groups || []).filter(function(g) { return g.status === 'open'; });
      document.getElementById('assignStudentSel').innerHTML = looking.length
        ? looking.map(function(s) { return '<option value="' + esc(s.id) + '">' + esc(s.name + ' (' + ROLES[s.role].label + ', ' + s.district + ')') + '</option>'; }).join('')
        : '<option value="">No looking students</option>';
      document.getElementById('assignGroupSel').innerHTML = openGrps.length
        ? openGrps.map(function(g) { return '<option value="' + esc(g.id) + '">' + esc(g.team_name + ' (' + g.members.length + '/5 - ' + g.leader_name + ')') + '</option>'; }).join('')
        : '<option value="">No open groups</option>';

      var mEl = document.getElementById('panelMergesList');
      if (!state.merges || state.merges.length === 0) {
        mEl.innerHTML = '<div class="muted">No merge suggestions available.</div>';
      } else {
        mEl.innerHTML = state.merges.map(function(m) {
          return '<div class="slot-row" style="margin-top:6px;">' +
            '<span><strong>' + esc(m.groupA.team_name) + '</strong> + <strong>' + esc(m.groupB.team_name) + '</strong> (' + esc(m.matchedCombos.join('/')) + ')</span>' +
            '<button class="btn btn-sm btn-primary" onclick="execPanelMerge(\\'' + esc(m.groupA.id) + '\\',\\'' + esc(m.groupB.id) + '\\')" type="button">Execute Merge</button></div>';
        }).join('');
      }
    }

    document.getElementById('doAssignBtn').onclick = async function() {
      var sid = document.getElementById('assignStudentSel').value;
      var gid = document.getElementById('assignGroupSel').value;
      if (!sid || !gid) return showToast('Select both a student and a group.');
      try {
        await apiFetch('/api/manage/assign', { method: 'POST', body: JSON.stringify({ studentId: sid, groupId: gid }) });
        showToast('Student assigned to group!');
        await Promise.all([loadBootstrap(), refreshManagementData()]);
      } catch (e) { showToast(e.message); }
    };

    window.execPanelMerge = async function(aId, bId) {
      if (!confirm('Merge these two groups into one? The second group will be archived.')) return;
      try {
        await apiFetch('/api/manage/merge', { method: 'POST', body: JSON.stringify({ primaryGroupId: aId, secondaryGroupId: bId }) });
        showToast('Groups merged!');
        await Promise.all([loadBootstrap(), refreshManagementData()]);
      } catch (e) { showToast(e.message); }
    };

    function renderPanelProfiles() {
      var ov = state.overview;
      if (!ov) return;
      var q = document.getElementById('pProfSearch').value.trim().toLowerCase();
      var rows = (ov.profiles || []).filter(function(p) {
        if (q && (p.name + ' ' + p.index_no + ' ' + p.district).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      var isAdmin = state.auth && state.auth.role === 'admin';
      document.getElementById('pProfilesBody').innerHTML = rows.length ? rows.map(function(p) {
        return '<tr><td><div class="card-ident"><span class="avatar" style="width:30px;height:30px;font-size:0.75rem;">' + esc(initials(p.name)) + '</span><div><strong>' + esc(p.name) + '</strong><div class="muted">' + esc(p.index_no) + '</div></div></div></td>' +
          '<td>' + roleBadgeHtml(p.role) + '<div class="muted">' + esc(p.district) + '</div></td>' +
          '<td>' + esc(p.whatsapp) + '</td>' +
          '<td class="muted">' + esc(p.skills || '-') + '</td>' +
          '<td class="btn-row">' +
          '<button class="btn btn-sm" onclick="repEditProf(\\'' + esc(p.id) + '\\')" type="button">Edit / PIN</button>' +
          (isAdmin ? '<button class="btn btn-sm btn-danger" onclick="adminDelProf(\\'' + esc(p.id) + '\\')" type="button">Delete</button>' : '') +
          '</td></tr>';
      }).join('') : '<tr><td colspan="5" class="muted">No student profiles registered yet.</td></tr>';
    }

    window.repEditProf = function(id) {
      var p = (state.overview.profiles || []).find(function(x) { return x.id === id; });
      if (!p) return;
      document.getElementById('manageEditTitle').textContent = 'Edit Profile: ' + p.name;
      document.getElementById('manageEditBody').innerHTML =
        '<div class="form-grid">' +
        '<div class="field"><label>Index No (26XXXXA)</label><input class="input" id="reProfIdx" maxlength="7" value="' + esc(p.index_no) + '"/></div>' +
        '<div class="field"><label>Name</label><input class="input" id="reProfName" value="' + esc(p.name) + '"/></div>' +
        '<div class="field"><label>Role</label><select id="reProfRole">' + roleOptionsHtml(p.role) + '</select></div>' +
        '<div class="field"><label>District</label><select id="reProfDist">' + districtOptionsHtml(p.district) + '</select></div>' +
        '<div class="field"><label>WhatsApp</label><input class="input" id="reProfWa" value="' + esc(p.whatsapp) + '"/></div>' +
        '<div class="field"><label>Reset 4-Digit PIN (Optional)</label><input class="input" id="reProfPin" maxlength="4" placeholder="Leave blank to keep"/></div></div>' +
        '<div class="field" style="margin-top:8px;"><label>Skills</label><input class="input" id="reProfSkills" value="' + esc(p.skills || '') + '"/></div>' +
        '<div class="btn-row" style="margin-top:12px; justify-content:flex-end;">' +
        '<button class="btn btn-primary btn-sm" onclick="saveRepProf(\\'' + esc(p.id) + '\\')" type="button">Save Changes</button></div>';
      openModal('manageEditModal');
    };

    window.saveRepProf = async function(id) {
      try {
        await apiFetch('/api/manage/profiles/' + id, {
          method: 'PATCH',
          body: JSON.stringify({
            index_no: document.getElementById('reProfIdx').value.trim(),
            name: document.getElementById('reProfName').value,
            role: document.getElementById('reProfRole').value,
            district: document.getElementById('reProfDist').value,
            whatsapp: document.getElementById('reProfWa').value,
            skills: document.getElementById('reProfSkills').value,
            new_pin: document.getElementById('reProfPin').value
          })
        });
        closeModal('manageEditModal');
        showToast('Profile updated.');
        await Promise.all([loadBootstrap(), refreshManagementData()]);
      } catch (e) { showToast(e.message); }
    };

    window.adminDelProf = async function(id) {
      if (!confirm('Permanently delete this student profile?')) return;
      await apiFetch('/api/admin/profiles/' + id, { method: 'DELETE' });
      showToast('Profile permanently deleted.');
      await Promise.all([loadBootstrap(), refreshManagementData()]);
    };

    function renderPanelStudents() {
      var ov = state.overview;
      if (!ov) return;
      var q = document.getElementById('pStuSearch').value.trim().toLowerCase();
      var st = document.getElementById('pStuStatus').value;
      var rows = (ov.students || []).filter(function(s) {
        if (st && s.status !== st) return false;
        if (q && (s.name + ' ' + s.index_no + ' ' + s.district).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      var isAdmin = state.auth && state.auth.role === 'admin';
      document.getElementById('pStudentsBody').innerHTML = rows.map(function(s) {
        return '<tr><td><div class="card-ident"><span class="avatar" style="width:30px;height:30px;font-size:0.75rem;">' + esc(initials(s.name)) + '</span><div><strong>' + esc(s.name) + '</strong><div class="muted">' + esc(s.index_no) + '</div></div></div></td>' +
          '<td>' + roleBadgeHtml(s.role) + '<div class="muted">' + esc(s.district) + '</div></td>' +
          '<td>' + esc(s.whatsapp) + '</td>' +
          '<td><span class="pill">' + esc(s.status) + '</span>' + (s.verified_by_rep ? ' <span class="pill pill-accent">Verified</span>' : '') + '</td>' +
          '<td class="btn-row">' +
          '<button class="btn btn-sm" onclick="repToggleStuVerify(\\'' + esc(s.id) + '\\',' + (!s.verified_by_rep) + ')" type="button">' + (s.verified_by_rep ? 'Unverify' : 'Verify') + '</button>' +
          '<button class="btn btn-sm" onclick="repEditStu(\\'' + esc(s.id) + '\\')" type="button">Edit / PIN</button>' +
          (isAdmin ? '<button class="btn btn-sm btn-danger" onclick="adminDelStu(\\'' + esc(s.id) + '\\')" type="button">Delete</button>' : '') +
          '</td></tr>';
      }).join('');
    }

    function renderPanelGroups() {
      var ov = state.overview;
      if (!ov) return;
      var q = document.getElementById('pGrpSearch').value.trim().toLowerCase();
      var st = document.getElementById('pGrpStatus').value;
      var rows = (ov.groups || []).filter(function(g) {
        if (st && g.status !== st) return false;
        if (q && (g.team_name + ' ' + g.leader_name).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      var isAdmin = state.auth && state.auth.role === 'admin';
      document.getElementById('pGroupsBody').innerHTML = rows.map(function(g) {
        return '<tr><td><strong>' + esc(g.team_name) + '</strong><div class="muted">' + esc(g.leader_name) + ' (' + esc(g.leader_whatsapp) + ')</div></td>' +
          '<td>' + g.members.length + '/5<div class="muted">' + esc(g.validation.uniqueDistricts.join(', ')) + '</div></td>' +
          '<td>' + (g.validation.isCompleteValid ? '<span class="pill pill-emerald">Valid 5/5</span>' : (g.validation.isValidPartial ? '<span class="pill pill-amber">Open Path</span>' : '<span class="pill pill-rose">Invalid</span>')) + '</td>' +
          '<td><span class="pill">' + esc(g.status) + '</span>' + (g.verified_by_rep ? ' <span class="pill pill-accent">Verified</span>' : '') + '</td>' +
          '<td class="btn-row">' +
          '<button class="btn btn-sm" onclick="repToggleGrpVerify(\\'' + esc(g.id) + '\\',' + (!g.verified_by_rep) + ')" type="button">' + (g.verified_by_rep ? 'Unverify' : 'Verify') + '</button>' +
          '<button class="btn btn-sm" onclick="repEditGrp(\\'' + esc(g.id) + '\\')" type="button">Edit / PIN</button>' +
          (isAdmin ? '<button class="btn btn-sm btn-danger" onclick="adminDelGrp(\\'' + esc(g.id) + '\\')" type="button">Delete</button>' : '') +
          '</td></tr>';
      }).join('');
    }

    window.repToggleStuVerify = async function(id, val) {
      await apiFetch('/api/manage/students/' + id, { method: 'PATCH', body: JSON.stringify({ verified_by_rep: val }) });
      await Promise.all([loadBootstrap(), refreshManagementData()]);
    };
    window.repToggleGrpVerify = async function(id, val) {
      await apiFetch('/api/manage/groups/' + id, { method: 'PATCH', body: JSON.stringify({ verified_by_rep: val }) });
      await Promise.all([loadBootstrap(), refreshManagementData()]);
    };

    window.repEditStu = function(id) {
      var s = (state.overview.students || []).find(function(x) { return x.id === id; });
      if (!s) return;
      document.getElementById('manageEditTitle').textContent = 'Rep Edit Student: ' + s.name;
      document.getElementById('manageEditBody').innerHTML =
        '<div class="field"><label>Name</label><input class="input" id="reStuName" value="' + esc(s.name) + '"/></div>' +
        '<div class="form-grid" style="margin-top:8px;">' +
        '<div class="field"><label>Role</label><select id="reStuRole">' + roleOptionsHtml(s.role) + '</select></div>' +
        '<div class="field"><label>District</label><select id="reStuDist">' + districtOptionsHtml(s.district) + '</select></div></div>' +
        '<div class="form-grid" style="margin-top:8px;">' +
        '<div class="field"><label>Status</label><select id="reStuStatus">' +
        '<option value="looking"' + (s.status==='looking'?' selected':'') + '>looking</option>' +
        '<option value="matched"' + (s.status==='matched'?' selected':'') + '>matched</option>' +
        '<option value="archived"' + (s.status==='archived'?' selected':'') + '>archived</option></select></div>' +
        '<div class="field"><label>Reset 4-Digit PIN (Optional)</label><input class="input" id="reStuPin" maxlength="4" placeholder="Leave blank to keep"/></div></div>' +
        '<div class="btn-row" style="margin-top:12px; justify-content:flex-end;">' +
        '<button class="btn btn-primary btn-sm" onclick="saveRepStu(\\'' + esc(s.id) + '\\')" type="button">Save Changes</button></div>';
      openModal('manageEditModal');
    };

    window.saveRepStu = async function(id) {
      try {
        await apiFetch('/api/manage/students/' + id, {
          method: 'PATCH',
          body: JSON.stringify({
            name: document.getElementById('reStuName').value,
            role: document.getElementById('reStuRole').value,
            district: document.getElementById('reStuDist').value,
            status: document.getElementById('reStuStatus').value,
            new_pin: document.getElementById('reStuPin').value
          })
        });
        closeModal('manageEditModal');
        showToast('Student updated.');
        await Promise.all([loadBootstrap(), refreshManagementData()]);
      } catch (e) { showToast(e.message); }
    };

    window.repEditGrp = function(id) {
      var g = (state.overview.groups || []).find(function(x) { return x.id === id; });
      if (!g) return;
      document.getElementById('manageEditTitle').textContent = 'Rep Edit Group: ' + g.team_name;
      document.getElementById('manageEditBody').innerHTML =
        '<div class="field"><label>Team Name</label><input class="input" id="reGrpName" value="' + esc(g.team_name) + '"/></div>' +
        '<div class="form-grid" style="margin-top:8px;">' +
        '<div class="field"><label>Status</label><select id="reGrpStatus">' +
        '<option value="open"' + (g.status==='open'?' selected':'') + '>open</option>' +
        '<option value="full"' + (g.status==='full'?' selected':'') + '>full</option>' +
        '<option value="submitted"' + (g.status==='submitted'?' selected':'') + '>submitted</option>' +
        '<option value="archived"' + (g.status==='archived'?' selected':'') + '>archived</option></select></div>' +
        '<div class="field"><label>Reset 4-Digit PIN (Optional)</label><input class="input" id="reGrpPin" maxlength="4" placeholder="Leave blank to keep"/></div></div>' +
        '<div class="field" style="margin-top:8px;"><label>Members JSON (Advanced Rep Repair)</label>' +
        '<textarea class="input" id="reGrpMembers" rows="5">' + esc(JSON.stringify(g.members, null, 2)) + '</textarea></div>' +
        '<div class="btn-row" style="margin-top:12px; justify-content:flex-end;">' +
        '<button class="btn btn-primary btn-sm" onclick="saveRepGrp(\\'' + esc(g.id) + '\\')" type="button">Save Changes</button></div>';
      openModal('manageEditModal');
    };

    window.saveRepGrp = async function(id) {
      try {
        var members = JSON.parse(document.getElementById('reGrpMembers').value);
        await apiFetch('/api/manage/groups/' + id, {
          method: 'PATCH',
          body: JSON.stringify({
            team_name: document.getElementById('reGrpName').value,
            status: document.getElementById('reGrpStatus').value,
            new_pin: document.getElementById('reGrpPin').value,
            members: members,
            force: true
          })
        });
        closeModal('manageEditModal');
        showToast('Group updated.');
        await Promise.all([loadBootstrap(), refreshManagementData()]);
      } catch (e) { showToast(e.message); }
    };

    window.adminDelStu = async function(id) {
      if (!confirm('Permanently delete this student record?')) return;
      await apiFetch('/api/admin/students/' + id, { method: 'DELETE' });
      showToast('Student permanently deleted.');
      await Promise.all([loadBootstrap(), refreshManagementData()]);
    };
    window.adminDelGrp = async function(id) {
      if (!confirm('Permanently delete this group record?')) return;
      await apiFetch('/api/admin/groups/' + id, { method: 'DELETE' });
      showToast('Group permanently deleted.');
      await Promise.all([loadBootstrap(), refreshManagementData()]);
    };

    function renderPanelReps(reps) {
      document.getElementById('pRepsBody').innerHTML = reps.length ? reps.map(function(r) {
        return '<tr><td><strong>' + esc(r.name) + '</strong></td><td>' + esc(r.stream) + '</td>' +
          '<td><span class="pill ' + (r.active ? 'pill-emerald' : 'pill-rose') + '">' + (r.active ? 'Active' : 'Disabled') + '</span></td>' +
          '<td class="btn-row">' +
          '<button class="btn btn-sm" onclick="toggleRepActive(\\'' + esc(r.id) + '\\',' + (!r.active) + ')" type="button">' + (r.active ? 'Disable' : 'Enable') + '</button>' +
          '<button class="btn btn-sm btn-danger" onclick="deleteRep(\\'' + esc(r.id) + '\\')" type="button">Delete</button></td></tr>';
      }).join('') : '<tr><td colspan="4" class="muted">No named reps added yet (master REP_PASSCODE still works).</td></tr>';
    }

    document.getElementById('addRepForm').onsubmit = async function(e) {
      e.preventDefault();
      try {
        await apiFetch('/api/admin/reps', {
          method: 'POST',
          body: JSON.stringify({
            name: document.getElementById('newRepName').value,
            stream: document.getElementById('newRepStream').value,
            passcode: document.getElementById('newRepCode').value
          })
        });
        document.getElementById('addRepForm').reset();
        showToast('Rep account created.');
        await refreshManagementData();
      } catch (err) { showToast(err.message); }
    };
    window.toggleRepActive = async function(id, active) {
      await apiFetch('/api/admin/reps/' + id, { method: 'PATCH', body: JSON.stringify({ active: active }) });
      await refreshManagementData();
    };
    window.deleteRep = async function(id) {
      if (!confirm('Delete this rep account?')) return;
      await apiFetch('/api/admin/reps/' + id, { method: 'DELETE' });
      await refreshManagementData();
    };

    document.getElementById('settingsForm').onsubmit = async function(e) {
      e.preventDefault();
      try {
        await apiFetch('/api/admin/settings', {
          method: 'PUT',
          body: JSON.stringify({
            announcement: document.getElementById('setAnnouncement').value,
            official_form_url: document.getElementById('setFormUrl').value,
            official_sheet_url: document.getElementById('setSheetUrl').value,
            deadline_text: document.getElementById('setDeadline').value,
            min_districts: document.getElementById('setMinDist').value,
            posting_enabled: document.getElementById('setPosting').value,
            registration_enabled: document.getElementById('setRegistration').value
          })
        });
        showToast('Settings saved!');
        await loadBootstrap();
      } catch (err) { showToast(err.message); }
    };

    function renderPanelAudit(logs) {
      document.getElementById('pAuditBody').innerHTML = logs.map(function(l) {
        return '<tr><td class="muted">' + esc((l.created_at || '').slice(0, 19).replace('T', ' ')) + '</td>' +
          '<td>' + esc(l.actor_name) + ' (' + esc(l.actor_role) + ')</td>' +
          '<td>' + esc(l.action) + '</td><td>' + esc(l.details) + '</td></tr>';
      }).join('');
    }

    function initStaticControls() {
      var optAll = '<option value="">Any District</option>' + districtOptionsHtml('');
      document.getElementById('grpFilterMyDistrict').innerHTML = optAll;
      document.getElementById('stuFilterDistrict').innerHTML = '<option value="">All Districts</option>' + districtOptionsHtml('');
      document.getElementById('soloDistrict').innerHTML = districtOptionsHtml('Colombo');
      document.getElementById('regDistrict').innerHTML = districtOptionsHtml('Colombo');
      document.getElementById('editProfDistrict').innerHTML = districtOptionsHtml('Colombo');

      document.getElementById('regIndex').addEventListener('input', function() {
        checkIndexNoInput(this, document.getElementById('regIndexHint'));
      });
      document.getElementById('loginIndex').addEventListener('input', function() {
        checkIndexNoInput(this, document.getElementById('loginIndexHint'));
      });

      document.querySelectorAll('[data-satab]').forEach(function(btn) {
        btn.onclick = function() {
          switchStudentAuthTab(btn.getAttribute('data-satab'));
        };
      });

      document.getElementById('excludeDistrictChips').innerHTML = DISTRICTS.map(function(d) {
        return '<button class="chip" type="button" onclick="toggleExcludeDistrict(\\'' + esc(d) + '\\', this)">' + esc(d) + '</button>';
      }).join('');

      document.querySelectorAll('.tabs [data-tab]').forEach(function(btn) {
        btn.onclick = function() {
          switchMainTab(btn.getAttribute('data-tab'));
        };
      });

      document.querySelectorAll('[data-ptab]').forEach(function(btn) {
        btn.onclick = function() {
          document.querySelectorAll('[data-ptab]').forEach(function(b) { b.classList.remove('active'); });
          btn.classList.add('active');
          ['assign','pprofiles','pstudents','pgroups','preps','psettings','paudit'].forEach(function(t) {
            document.getElementById('ptab-' + t).classList.toggle('hidden', t !== btn.getAttribute('data-ptab'));
          });
        };
      });

      ['grpFilterMyRole','grpFilterMyDistrict','grpSearch','grpOnlyCompat'].forEach(function(id) {
        document.getElementById(id).addEventListener('input', renderGroups);
        document.getElementById(id).addEventListener('change', renderGroups);
      });
      ['stuFilterRole','stuFilterDistrict','stuSearch'].forEach(function(id) {
        document.getElementById(id).addEventListener('input', renderStudents);
        document.getElementById(id).addEventListener('change', renderStudents);
      });
      document.getElementById('pProfSearch').addEventListener('input', renderPanelProfiles);
      document.getElementById('pStuSearch').addEventListener('input', renderPanelStudents);
      document.getElementById('pStuStatus').addEventListener('change', renderPanelStudents);
      document.getElementById('pGrpSearch').addEventListener('input', renderPanelGroups);
      document.getElementById('pGrpStatus').addEventListener('change', renderPanelGroups);

      document.getElementById('checkerAddSlotBtn').onclick = function() {
        if (state.checkerMembers.length >= 5) return showToast('A team has max 5 members.');
        state.checkerMembers.push({ name: 'Member ' + (state.checkerMembers.length + 1), role: 'ITM_F', district: 'Kandy' });
        renderChecker();
      };
      document.getElementById('checkerClearBtn').onclick = function() {
        state.checkerMembers = [{ name: 'Member 1', role: 'IT_M', district: 'Colombo' }];
        renderChecker();
      };
      document.getElementById('checkerCopyBtn').onclick = function() {
        var res = validateClientMembers(state.checkerMembers, state.settings.min_districts);
        var lines = state.checkerMembers.map(function(m, i) {
          return (i + 1) + '. ' + m.name + ' - ' + (ROLES[m.role] ? ROLES[m.role].label : m.role) + ' - ' + m.district;
        });
        lines.push('Districts (' + res.uniqueDistricts.length + '): ' + res.uniqueDistricts.join(', '));
        lines.push('Combos: ' + (res.reachableCombos.join(' / ') || 'None'));
        navigator.clipboard.writeText(lines.join('\\n')).then(function() { showToast('Team summary copied!'); });
      };

      function applyTheme(theme) {
        var html = document.documentElement;
        var t = theme === 'dark' ? 'dark' : 'light';
        html.setAttribute('data-theme', t);
        document.getElementById('themeBtn').textContent = t === 'light' ? 'Dark Mode' : 'Light Mode';
        var m = document.querySelector('meta[name="theme-color"]');
        if (m) m.setAttribute('content', t === 'dark' ? '#120F0D' : '#EA7B20');
        try { localStorage.setItem('fit26_theme', t); } catch (e) {}
      }
      var initialTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      document.getElementById('themeBtn').textContent = initialTheme === 'light' ? 'Dark Mode' : 'Light Mode';
      document.getElementById('themeBtn').onclick = function() {
        var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        applyTheme(cur === 'light' ? 'dark' : 'light');
      };
    }

    window.toggleExcludeDistrict = function(d, btn) {
      var idx = state.excludedDistricts.indexOf(d);
      if (idx === -1) { state.excludedDistricts.push(d); btn.classList.add('active'); }
      else { state.excludedDistricts.splice(idx, 1); btn.classList.remove('active'); }
      renderStudents();
    };

    initStaticControls();
    loadBootstrap();
    loadMyProfile();
  </script>
</body>
</html>`;
}
