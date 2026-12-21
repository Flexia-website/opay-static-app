// Format balance to display decimals properly
function formatBalance(balance) {
  if (typeof balance !== 'number') balance = parseFloat(balance) || 0;
  const isDecimal = balance % 1 !== 0;
  if (isDecimal) {
    return balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  return Math.floor(balance).toLocaleString();
}

function renderDashboard(container) {
  const { balance } = Stores.balance.get();
  const { primaryColor, buttonImages, profilePhoto, profilePhotoSize } = Stores.customization.get();
  const { transactions } = Stores.transaction.get();
  let showBalance = localStorage.getItem("opay-show-balance") === "1"; // hidden by default, like the OPay app

  const quickActions = [
    { icon: "send", label: "To OPay", path: "/to-opay", key: "toopay" },
    { icon: "building-2", label: "To Bank", path: "/to-bank", key: "tobank" },
    { icon: "arrow-up-right", label: "Withdraw", path: "/withdraw", key: "withdraw" },
  ];

  const services = [
    { icon: "activity", label: "Airtime", path: "/airtime", key: "airtime" },
    { icon: "smartphone", label: "Data", path: "/data", key: "data" },
    { icon: "circle", label: "Betting", path: "/betting", key: "betting" },
    { icon: "play", label: "TV", path: "/tv", key: "tv" },
    { icon: "credit-card", label: "SafeBox", path: "/safebox", key: "safebox" },
    { icon: "hand-heart", label: "Loan", badge: "Hot", path: "/loan", key: "loan" },
    { icon: "megaphone", label: "Invitation", badge: "₦5,600", path: "/invitation", key: "invitation" },
    { icon: "more-horizontal", label: "More", path: "/more", key: "more" },
  ];

  // Filled default icons (used when no custom image is set), drawn like the OPay app.
  const MINT = "#e6f7f0";
  const FILLED = {
    toopay: `<path d="M5 3h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-4l-3 3.2L9 17H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><circle cx="12" cy="8.3" r="2.2" fill="${MINT}"/><path d="M7.8 13.2c.5-2 2.2-3 4.2-3s3.7 1 4.2 3z" fill="${MINT}"/>`,
    tobank: `<path d="M12 2 2 7v2h20V7z"/><path d="M4 10.5h3v7H4zM10.5 10.5h3v7h-3zM17 10.5h3v7h-3zM2 19.5h20V22H2z"/>`,
    withdraw: `<rect x="3" y="3" width="18" height="18" rx="4.5"/><path d="M9 15l6-6M10 9h5v5" stroke="${MINT}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    airtime: `<rect x="5.5" y="2" width="13" height="20" rx="2.6"/><rect x="9" y="12.5" width="1.7" height="3.5" rx=".6" fill="${MINT}"/><rect x="11.2" y="10" width="1.7" height="6" rx=".6" fill="${MINT}"/><rect x="13.4" y="7.5" width="1.7" height="8.5" rx=".6" fill="${MINT}"/><rect x="10" y="18.6" width="4" height="1.2" rx=".6" fill="${MINT}"/>`,
    data: `<rect x="5.5" y="2" width="13" height="20" rx="2.6"/><path d="M10 15.5V8.5M8.3 10.2 10 8.5l1.7 1.7M14 8.5v7M12.3 13.8l1.7 1.7 1.7-1.7" stroke="${MINT}" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="10" y="18.6" width="4" height="1.2" rx=".6" fill="${MINT}"/>`,
    betting: `<circle cx="12" cy="12" r="10"/><path d="M12 6.2 15.8 9l-1.4 4.5h-4.8L8.2 9z" fill="${MINT}"/><path d="M12 2.2v4M12 17.8v4M3 9.3l3.6 1.3M17.4 13.4 21 14.7M3 14.7l3.6-1.3M17.4 10.6 21 9.3" stroke="${MINT}" stroke-width="1.3" stroke-linecap="round"/>`,
    tv: `<rect x="2.5" y="7.5" width="19" height="14" rx="3"/><path d="M8 3l4 3.8L16 3" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.2 11v6.4l5.4-3.2z" fill="${MINT}"/>`,
    safebox: `<path d="M4 5h13a3 3 0 0 1 3 3H5a1 1 0 0 1 0-2z"/><rect x="2" y="7" width="20" height="14" rx="3"/><rect x="14" y="11.5" width="8" height="5" rx="2.5" fill="${MINT}"/><circle cx="17.2" cy="14" r="1.1"/>`,
    loan: `<circle cx="12" cy="7" r="5.2"/><path d="M9.8 9.5V4.6l4.4 4.9V4.6M9.2 6.2h5.6M9.2 7.8h5.6" stroke="${MINT}" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 15.5l4.2-2 5 1.6h3.3l5.7-2.6 2 2-8.2 6.2H8.2L2 19z"/>`,
    invitation: `<path d="M3 9.5v5a1.2 1.2 0 0 0 1.2 1.2H6l8.2 4.8V3.5L6 8.3H4.2A1.2 1.2 0 0 0 3 9.5z"/><path d="M17.3 8.6a4.6 4.6 0 0 1 0 6.8" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M9.2 10.2v2.8M11.4 9.2v4.6" stroke="${MINT}" stroke-width="1.4" stroke-linecap="round"/>`,
    more: `<path d="M12 2.5 2 7.2l10 4.6 8-3.7v5.3h1.6V7.2z"/><path d="M6 10.8v3.4c0 1.4 2.7 2.8 6 2.8s6-1.4 6-2.8v-3.4l-6 2.8z"/><circle cx="18.5" cy="18.3" r="4.4" fill="#fff"/><circle cx="18.5" cy="18.3" r="4.4" fill="${MINT}" opacity=".55"/><path d="M17 16.1v4.4l3.6-2.2z"/>`
  };
  const HEADER_ICONS = {
    help: `<path d="M4.5 14v-2.2a7.5 7.5 0 0 1 15 0V14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><rect x="2.8" y="13" width="3.8" height="6" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.9"/><rect x="17.4" y="13" width="3.8" height="6" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M19.3 19.2c0 1.7-2 2.6-4.6 2.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>`,
    qrcode: `<path d="M4 8.5V6a2 2 0 0 1 2-2h2.5M15.5 4H18a2 2 0 0 1 2 2v2.5M20 15.5V18a2 2 0 0 1-2 2h-2.5M8.5 20H6a2 2 0 0 1-2-2v-2.5M3.5 12h17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>`
  };

  function iconOrImage(iconName, key, size = 22, color) {
    const img = buttonImages[key];
    if (img) {
      return `<img src="${img}" alt="${key}" style="width:${size}px;height:${size}px;object-fit:cover;border-radius:9999px;" />`;
    }
    const svg = FILLED[key] || HEADER_ICONS[key];
    if (svg) {
      const fill = HEADER_ICONS[key] ? "none" : "currentColor";
      return `<span style="color:${color || primaryColor};display:flex;"><svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" aria-hidden="true">${svg}</svg></span>`;
    }
    return `<span style="color:${color || primaryColor};display:flex;">${Icon(iconName, { size, strokeWidth: 2 })}</span>`;
  }

  function renderBalanceCard() {
    const balanceDisplay = showBalance ? "₦" + formatBalance(balance) : "****";
    const balanceFontSize = balanceDisplay.length > 14 ? "1.05rem" : balanceDisplay.length > 11 ? "1.25rem" : balanceDisplay.length > 9 ? "1.4rem" : "1.6rem";
    return `
    <div style="background:${primaryColor};padding:0.95rem 1rem;border-radius:1rem;color:white;">
      <div class="flex justify-between items-center" style="margin-bottom:0.45rem;">
        <div class="flex items-center" style="gap:4px;min-width:0;flex:1 1 auto;overflow:hidden;">
          ${iconOrImage("shield-check", "balance-shield", 16, "white")}
          <span style="font-size:clamp(0.7rem,3.5vw,0.82rem);font-weight:600;white-space:nowrap;">Available Balance</span>
          <button id="toggle-balance" aria-label="Show or hide balance" style="display:flex;align-items:center;justify-content:center;border:none;background:none;color:rgba(255,255,255,0.9);padding:0 8px 0 2px;">
            ${Icon(showBalance ? "eye" : "eye-off", { size: 15 })}
          </button>
        </div>
        <span id="tx-history-link" style="font-size:clamp(0.7rem,3.5vw,0.82rem);font-weight:600;cursor:pointer;display:flex;align-items:center;gap:2px;white-space:nowrap;flex-shrink:0;">Transaction History ${Icon("chevron-right", { size: 15 })}</span>
      </div>
      <div class="flex justify-between items-center">
        <h2 id="balance-amount" style="font-size:${balanceFontSize};font-weight:800;margin:0;display:flex;align-items:center;gap:6px;white-space:nowrap;">${balanceDisplay} ${Icon("chevron-right", { size: 18 })}</h2>
        <button id="add-money-btn" style="background:white;color:${primaryColor};padding:0.5rem 1rem;border-radius:9999px;font-size:0.875rem;font-weight:700;white-space:nowrap;border:none;display:flex;align-items:center;gap:4px;flex-shrink:0;">
          ${iconOrImage("plus", "add-money", 15)} Add Money
        </button>
      </div>
    </div>`;
  }

  function renderTransactionsCard() {
    if (!showBalance) return "";
    const recent = transactions.slice(0, 2);
    if (recent.length === 0) return "";
    return `
    <div style="background:white;margin:0;padding:0.8rem 1rem;border-radius:1rem;">
      <div class="flex justify-between items-center" style="margin-bottom:0.35rem;">
        <h3 style="font-size:0.8rem;font-weight:600;margin:0;">Recent</h3>
        <button id="tx-view-all" style="font-size:0.7rem;color:${primaryColor};background:none;border:none;font-weight:600;">View All</button>
      </div>
      ${recent
        .map(
          (t, i) => `
        <div style="display:flex;align-items:center;justify-content:space-between;padding:0.35rem 0;${
          i < recent.length - 1 ? "border-bottom:0.5px solid #f3f4f6;" : ""
        }">
          <div class="flex items-center" style="gap:0.5rem;">
            <div style="width:1.75rem;height:1.75rem;border-radius:9999px;background:var(--opay-accent);display:flex;align-items:center;justify-content:center;color:${primaryColor};">
              ${Icon(t.icon || "user", { size: 14 })}
            </div>
            <div style="min-width:0;">
              <p style="font-weight:500;font-size:0.75rem;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${t.type}</p>
              <p style="font-size:0.65rem;color:#9ca3af;margin:0;">${t.date}</p>
            </div>
          </div>
          <div style="text-align:right;margin-left:0.5rem;">
            <p style="font-size:0.75rem;font-weight:600;margin:0;color:${t.amount.startsWith("+") ? "#16a34a" : "#111827"};">${t.amount}</p>
            <p style="font-size:0.65rem;color:#16a34a;margin:0;">${t.status}</p>
          </div>
        </div>`
        )
        .join("")}
    </div>`;
  }

  function fullHtml() {
    return `
    <div class="pb-nav-safe" style="height:100vh;background:#f5f6f8;width:100%;overflow:hidden;display:flex;flex-direction:column;">
      <header class="app-header dash-header">
        <div class="dash-hl">
          <button id="profile-btn" class="dash-avatar" aria-label="Profile">
            ${
              profilePhoto
                ? `<img src="${profilePhoto}" alt="Profile" style="width:100%;height:100%;object-fit:cover;border-radius:9999px;" />`
                : `<span style="color:#fff;display:flex;">${Icon("user", { size: Math.round(20 * (profilePhotoSize || 1)) })}</span>`
            }
            <svg class="dash-medal" width="22" height="27" viewBox="0 0 24 29" aria-label="Tier 1"><defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd9bb"/><stop offset="1" stop-color="#e8a877"/></linearGradient></defs><path d="M9 3h6v4.6l-3 2-3-2z" fill="#d99a68"/><path d="M12 9.2 23.8 15 12 20.8 .2 15z" fill="url(#mg)" stroke="#fff1e2" stroke-width="1.1"/><circle cx="12" cy="15" r="5.8" fill="url(#mg)" stroke="#fff1e2" stroke-width="1.1"/><text x="12" y="18.3" text-anchor="middle" font-size="10" font-weight="800" font-family="Arial,sans-serif" fill="#8a5a33">1</text></svg>
          </button>
          <h1 class="dash-greet">Hi, CLINTON</h1>
        </div>
        <div class="dash-hr">
          <button id="help-btn" class="dash-ic" aria-label="Help">
            ${iconOrImage("headphones", "help", 26, "#1f2937")}
            <span class="dash-tag">HELP</span>
          </button>
          <button id="qr-btn" class="dash-ic" aria-label="Scan">${iconOrImage("qr-code", "qrcode", 26, "#1f2937")}</button>
          <button id="notif-btn" class="dash-ic" aria-label="Notifications">
            ${iconOrImage("bell", "notifications", 26, "#1f2937")}
            <span id="notif-count" class="dash-badge">99+</span>
          </button>
        </div>
      </header>
      <div id="notif-pop" class="notif-pop" role="status" hidden></div>

      <div style="flex:1;overflow-y:auto;overflow-x:hidden;padding:0.25rem 1rem 3.5rem;display:flex;flex-direction:column;gap:0.75rem;">
        <div id="balance-card-wrap">${renderBalanceCard()}</div>

        <div class="d-card" style="padding:1.1rem 0.5rem;">
          <div class="grid" style="grid-template-columns:repeat(3,1fr);gap:0.3rem;">
            ${quickActions
              .map(
                (a) => `
              <button data-nav="${a.path}" class="d-item">
                <div class="d-circle">${iconOrImage(a.icon, a.key, 24)}</div>
                <span class="d-label">${a.label}</span>
              </button>`
              )
              .join("")}
          </div>
        </div>

        <div class="d-card" style="display:flex;align-items:center;gap:0.75rem;padding:0.9rem 0.9rem;">
          <div style="flex-shrink:0;display:flex;">
            ${
              buttonImages["stay-informed"]
                ? `<img src="${buttonImages["stay-informed"]}" alt="" style="width:56px;height:42px;object-fit:contain;" />`
                : `<svg width="52" height="42" viewBox="0 0 56 44" aria-hidden="true"><rect x="3" y="9" width="46" height="32" rx="5" fill="#5b86f5"/><path d="M4 12l22 17L48 12" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/><circle cx="46" cy="9" r="7" fill="#f5a524"/><path d="M46 5v4.5M46 12.2v.1" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`
            }
          </div>
          <div style="min-width:0;flex:1;">
            <h3 style="font-weight:700;font-size:1rem;margin:0;line-height:1.25;color:#111827;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Take Control, Stay Informed</h3>
            <p style="font-size:0.82rem;color:#6b7280;margin:3px 0 0;line-height:1.25;">Add your email, get the latest from OPay</p>
          </div>
        </div>

        <div class="d-card" style="padding:1.1rem 0.4rem;">
          <div class="grid" style="grid-template-columns:repeat(4,1fr);gap:0.3rem;row-gap:1rem;">
            ${services
              .map(
                (s) => `
              <button data-nav="${s.path}" class="d-item">
                <div style="position:relative;">
                  <div class="d-circle">${iconOrImage(s.icon, s.key, 24)}</div>
                  ${s.badge ? `<span class="d-badge">${s.badge}</span>` : ""}
                </div>
                <span class="d-label">${s.label}</span>
              </button>`
              )
              .join("")}
          </div>
        </div>

        <div class="d-refer">
          <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:0.7rem;border-bottom:1.5px dashed rgba(0,184,117,0.35);">
            <h3 style="margin:0;font-size:1.25rem;font-weight:700;color:#111827;">Refer &amp; Earn</h3>
            <svg width="38" height="26" viewBox="0 0 38 26" aria-hidden="true"><rect x="2" y="6" width="30" height="16" rx="2" fill="#2fa84f" transform="rotate(-12 17 14)"/><rect x="5" y="8" width="30" height="16" rx="2" fill="#46c86a" transform="rotate(-4 20 16)"/><circle cx="20" cy="16" r="4" fill="#d9f5e0"/></svg>
          </div>
          <div style="display:flex;align-items:center;gap:0.8rem;padding-top:0.8rem;">
            <div style="flex:1;min-width:0;">
              <h4 style="margin:0;font-size:1.25rem;font-weight:700;color:#111827;line-height:1.2;">Cash up for grabs!</h4>
              <p style="margin:4px 0 0;font-size:0.95rem;color:#6b7280;line-height:1.3;">Invite friends and earn up to <span style="color:${primaryColor};font-weight:600;">₦5,600</span></p>
            </div>
            <button data-nav="/invitation" style="background:${primaryColor};color:#fff;border:none;border-radius:9999px;font-weight:700;font-size:1.1rem;padding:0.5rem 2.2rem;flex-shrink:0;">GO</button>
          </div>
        </div>

        <div id="tx-card-wrap">${renderTransactionsCard()}</div>
      </div>

      ${BottomNav("home")}
    </div>`;
  }

  function bind() {
    container.querySelector("#profile-btn").addEventListener("click", () => navigate("/me"));
    container.querySelector("#help-btn").addEventListener("click", () => navigate("/help"));
    container.querySelector("#qr-btn").addEventListener("click", () => navigate("/qr-code"));
    container.querySelector("#notif-btn").addEventListener("click", () => navigate("/notifications"));
    startNotificationSimulation(container);
    container.querySelector("#tx-history-link").addEventListener("click", () => navigate("/transaction-history"));
    const txViewAll = container.querySelector("#tx-view-all");
    if (txViewAll) txViewAll.addEventListener("click", () => navigate("/transaction-history"));

    container.querySelector("#toggle-balance").addEventListener("click", () => {
      showBalance = !showBalance;
      localStorage.setItem("opay-show-balance", showBalance ? "1" : "0");
      container.querySelector("#balance-card-wrap").innerHTML = renderBalanceCard();
      container.querySelector("#tx-card-wrap").innerHTML = renderTransactionsCard();
      rebindDynamic();
    });
    const addMoneyBtn = container.querySelector("#add-money-btn");
    if (addMoneyBtn) addMoneyBtn.addEventListener("click", () => navigate("/me", { openAddMoney: true }));
    container.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => navigate(btn.dataset.nav));
    });
  }

  function rebindDynamic() {
    const toggleBtn = container.querySelector("#toggle-balance");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        showBalance = !showBalance;
        container.querySelector("#balance-card-wrap").innerHTML = renderBalanceCard();
        container.querySelector("#tx-card-wrap").innerHTML = renderTransactionsCard();
        rebindDynamic();
      });
    }
    const addMoneyBtn = container.querySelector("#add-money-btn");
    if (addMoneyBtn) addMoneyBtn.addEventListener("click", () => navigate("/me", { openAddMoney: true }));
    const link = container.querySelector("#tx-history-link");
    if (link) link.addEventListener("click", () => navigate("/transaction-history"));

    const viewAll = container.querySelector("#tx-view-all");
    if (viewAll) viewAll.addEventListener("click", () => navigate("/transaction-history"));
  }

  container.innerHTML = fullHtml();
  bind();
}

function showAddMoneyModal() {
  const { primaryColor } = Stores.customization.get();
  const modal = document.createElement('div');
  modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.5);display:flex;align-items:flex-end;z-index:1000;';
  
  const modalContent = document.createElement('div');
  modalContent.style.cssText = 'background:white;border-radius:1.5rem 1.5rem 0 0;padding:1.5rem;width:100%;max-height:80vh;overflow-y:auto;';
  
  modalContent.innerHTML = `
    <h2 style="font-size:1.25rem;font-weight:700;color:#111827;margin:0 0 1.5rem;">Add Money to OPay</h2>
    
    <div style="margin-bottom:1.5rem;">
      <h3 style="font-size:0.9375rem;font-weight:700;color:#111827;margin:0 0 1rem;">Select Bank</h3>
      <div id="bank-selector" style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;"></div>
    </div>

    <div style="margin-bottom:1.5rem;">
      <label style="font-size:0.8125rem;color:#6b7280;display:block;margin-bottom:0.5rem;">Amount</label>
      <input id="add-amount" type="text" inputmode="numeric" pattern="[0-9]*" placeholder="Enter amount" style="width:100%;padding:0.875rem;border:1px solid #e5e7eb;border-radius:0.75rem;font-size:0.9375rem;font-family:inherit;" />
    </div>

    <button id="add-proceed-btn" style="width:100%;background:${primaryColor};color:white;border:none;padding:0.75rem 1.5rem;border-radius:0.75rem;font-weight:600;font-size:0.9375rem;cursor:pointer;">Proceed</button>
    <button id="add-cancel-btn" style="width:100%;background:none;color:#6b7280;border:1px solid #e5e7eb;border-radius:0.75rem;font-weight:600;padding:0.75rem;margin-top:0.75rem;cursor:pointer;">Cancel</button>
  `;
  
  modal.appendChild(modalContent);
  document.body.appendChild(modal);
  
  const banks = [
    { name: 'GTB', code: 'gtb' },
    { name: 'Access', code: 'access' },
    { name: 'First Bank', code: 'fb' },
    { name: 'UBA', code: 'uba' },
    { name: 'Zenith', code: 'zenith' },
    { name: 'FCMB', code: 'fcmb' }
  ];
  
  let selectedBank = '';
  let amount = '';
  
  const bankSelector = modal.querySelector('#bank-selector');
  banks.forEach(bank => {
    const btn = document.createElement('button');
    btn.style.cssText = `
      padding:1rem;
      border:2px solid #e5e7eb;
      border-radius:0.75rem;
      background:white;
      cursor:pointer;
      font-weight:600;
      font-size:0.875rem;
      transition:all 0.2s;
    `;
    btn.textContent = bank.name;
    btn.addEventListener('click', () => {
      selectedBank = bank;
      bankSelector.querySelectorAll('button').forEach(b => {
        b.style.borderColor = '#e5e7eb';
        b.style.color = '#111827';
      });
      btn.style.borderColor = primaryColor;
      btn.style.color = primaryColor;
    });
    bankSelector.appendChild(btn);
  });
  
  const amountInp = modal.querySelector('#add-amount');
  amountInp.addEventListener('input', (e) => {
    amount = e.target.value;
  });
  
  modal.querySelector('#add-proceed-btn').addEventListener('click', () => {
    if (!selectedBank) {
      alert('Please select a bank');
      return;
    }
    if (!amount) {
      alert('Please enter amount');
      return;
    }
    modal.remove();
    showBankReceiptModal(selectedBank, amount);
  });
  
  modal.querySelector('#add-cancel-btn').addEventListener('click', () => modal.remove());
}

function showBankReceiptModal(bank, amount) {
  const { primaryColor } = Stores.customization.get();
  const modal = document.createElement('div');
  modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.5);display:flex;align-items:flex-end;z-index:1000;';
  
  const modalContent = document.createElement('div');
  modalContent.style.cssText = 'background:white;border-radius:1.5rem 1.5rem 0 0;padding:1.5rem;width:100%;max-height:80vh;overflow-y:auto;';
  
  const bankDetails = {
    gtb: { accountNumber: '0016548974', accountName: 'OPay Limited' },
    access: { accountNumber: '0087654321', accountName: 'OPay Limited' },
    fb: { accountNumber: '0123456789', accountName: 'OPay Limited' },
    uba: { accountNumber: '9876543210', accountName: 'OPay Limited' },
    zenith: { accountNumber: '5432109876', accountName: 'OPay Limited' },
    fcmb: { accountNumber: '1234567890', accountName: 'OPay Limited' }
  };
  
  const details = bankDetails[bank.code] || bankDetails.gtb;
  
  modalContent.innerHTML = `
    <div style="text-align:center;margin-bottom:1.5rem;">
      <h2 style="font-size:1.25rem;font-weight:700;color:#111827;margin:0;margin-bottom:1rem;">Bank Transfer Details</h2>
      <p style="color:#6b7280;font-size:0.875rem;margin:0;">Transfer exactly ₦${formatMoney(amount)} to complete your deposit</p>
    </div>

    <div style="background:#f9fafb;border-radius:0.75rem;padding:1rem;margin-bottom:1.5rem;">
      <div style="display:flex;justify-content:space-between;padding:0.75rem 0;border-bottom:1px solid #e5e7eb;">
        <span style="color:#6b7280;font-size:0.875rem;">Bank Name</span>
        <span style="font-weight:600;color:#111827;">${bank.name}</span>
      </div>
      <div style="display:flex;justify-content:space-between;padding:0.75rem 0;border-bottom:1px solid #e5e7eb;">
        <span style="color:#6b7280;font-size:0.875rem;">Account Name</span>
        <span style="font-weight:600;color:#111827;">${details.accountName}</span>
      </div>
      <div style="display:flex;justify-content:space-between;padding:0.75rem 0;border-bottom:1px solid #e5e7eb;">
        <span style="color:#6b7280;font-size:0.875rem;">Account Number</span>
        <span style="font-weight:600;color:#111827;font-family:monospace;">${details.accountNumber}</span>
      </div>
      <div style="display:flex;justify-content:space-between;padding:0.75rem 0;">
        <span style="color:#6b7280;font-size:0.875rem;">Amount</span>
        <span style="font-weight:700;color:${primaryColor};font-size:1rem;">₦${formatMoney(amount)}</span>
      </div>
    </div>

    <div style="background:#e0f2fe;border-radius:0.75rem;padding:1rem;margin-bottom:1.5rem;font-size:0.875rem;color:#0369a1;">
      <strong>Note:</strong> Your account will be credited automatically after we confirm the bank transfer. This usually takes 5-10 minutes.
    </div>

    <button id="confirm-deposit-btn" style="width:100%;background:${primaryColor};color:white;border:none;padding:0.75rem 1.5rem;border-radius:0.75rem;font-weight:600;font-size:0.9375rem;cursor:pointer;">I Have Sent The Money</button>
    <button id="cancel-deposit-btn" style="width:100%;background:none;color:#6b7280;border:1px solid #e5e7eb;border-radius:0.75rem;font-weight:600;padding:0.75rem;margin-top:0.75rem;cursor:pointer;">Cancel</button>
  `;
  
  modal.appendChild(modalContent);
  document.body.appendChild(modal);
  
  modal.querySelector('#confirm-deposit-btn').addEventListener('click', () => {
    modal.remove();
    const txId = Date.now().toString().slice(-12);
    const sessionId = 'sess_' + Math.random().toString(36).substr(2, 9).toUpperCase();
    const userAccount = Stores.balance.get();
    
    Stores.transaction.addTransaction({
      type: 'Deposit from ' + bank.name,
      amount: `+₦${formatMoney(amount)}`,
      status: 'Successful',
      icon: 'plus-circle'
    });
    Stores.balance.set(s => ({ balance: s.balance + parseFloat(amount) }));
    showTransactionReceipt({
      title: `Deposit from ${bank.name}`,
      amount: `+₦${formatMoney(amount)}`,
      success: true,
      date: new Date().toLocaleString(),
      details: [
        { label: 'Recipient Details', value: `${userAccount.accountName}<br/>${userAccount.bank} | ${userAccount.accountNumber}` },
        { label: 'Transaction No.', value: txId },
        { label: 'Payment Method', value: bank.name },
        { label: 'Transaction Date', value: new Date().toLocaleString() },
        { label: 'Session ID', value: sessionId }
      ],
      variant: 'tracker',
      onClose: () => navigate('/dashboard')
    });
  });
  
  modal.querySelector('#cancel-deposit-btn').addEventListener('click', () => modal.remove());
}

window.renderDashboard = renderDashboard;
window.showAddMoneyModal = showAddMoneyModal;
window.showBankReceiptModal = showBankReceiptModal;

/* ---------- header bell ---------- */
// The bell badge is part of the layout; there is no live notification feed yet.
function startNotificationSimulation() {}
