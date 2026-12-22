// ---- Shared top section for Mobile Data and Airtime: header, ad carousel, number row, network + history panels ----
(function () {
  const KEY = "opay-recent-numbers";
  const ME = "0816 0881 049";
  const ME_DISPLAY = "081 6088 1049";

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [
      { number: "091 6831 2821", network: "mtn" },
      { number: "090 3230 4187", network: "mtn" },
      { number: "080 8140 9231", network: "airtel" },
    ];
  }
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
  }
  window.RecentNumbers = {
    MY_NUMBER: ME,
    getAll: () => load().filter((e) => e.number !== ME && e.number !== ME_DISPLAY),
    add(number, networkId) {
      if (number === ME || number === ME_DISPLAY) return;
      const list = load().filter((e) => e.number !== number);
      list.unshift({ number, network: networkId });
      save(list.slice(0, 10));
    },
    remove(number) { save(load().filter((e) => e.number !== number)); },
    clearAll() { save([]); },
  };

  const UI_NETWORKS = ["mtn", "airtel", "glo", "t2mobile"];

  // ---- Network logos (identical everywhere) ----
  function logo(net, size) {
    const imgs = (window.Stores && Stores.customization.get().networkImages) || {};
    if (imgs[net.id]) {
      return `<img src="${imgs[net.id]}" alt="${net.name}" style="width:${size}px;height:${size}px;border-radius:9999px;object-fit:cover;flex-shrink:0;display:block;" />`;
    }
    const art = {
      mtn: `<circle cx="20" cy="20" r="20" fill="#ffcc00"/><ellipse cx="20" cy="20" rx="14.5" ry="8.6" fill="none" stroke="#111" stroke-width="1.7"/><text x="20" y="23.2" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="9" fill="#111">MTN</text>`,
      airtel: `<circle cx="20" cy="20" r="20" fill="#e60000"/><path d="M12.5 15.5c2.4-4.6 8.8-6 13-2.6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><text x="20" y="27.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="9.5" fill="#fff">airtel</text>`,
      glo: `<circle cx="20" cy="20" r="19" fill="#3aa335" stroke="#14532d" stroke-width="2"/><text x="20" y="25.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-style="italic" font-weight="800" font-size="15" fill="#e8ffb0">glo</text>`,
      t2mobile: `<circle cx="20" cy="20" r="20" fill="#fff"/><path d="M11 11c3-3 7-3 9 0" fill="none" stroke="#f26b21" stroke-width="2.4" stroke-linecap="round"/><text x="20" y="28" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="16" fill="#f26b21">T2</text>`,
    }[net.id];
    if (!art) {
      return `<div style="width:${size}px;height:${size}px;border-radius:9999px;background:${net.color};color:${net.textColor};display:flex;align-items:center;justify-content:center;font-size:${size * 0.32}px;font-weight:800;flex-shrink:0;">${net.name.charAt(0)}</div>`;
    }
    return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" style="flex-shrink:0;display:block;">${art}</svg>`;
  }
  window.networkLogoHTML = logo;

  // ---- Ad banners (82px tall, same for both pages) ----
  function dots(n, i, style, off) {
    let h = "";
    for (let k = 0; k < n; k++) {
      const on = k === i;
      h += `<span style="display:inline-block;width:${on ? 7 : 5}px;height:${on ? 7 : 5}px;border-radius:50%;background:${on ? "#00b875" : off};"></span>`;
    }
    return `<div style="position:absolute;display:flex;align-items:center;gap:5px;${style}">${h}</div>`;
  }
  const badgeAD = `<span style="position:absolute;right:6px;bottom:4px;font-size:7px;font-weight:700;color:#fff;background:rgba(0,0,0,.35);padding:0 3px;border-radius:2px;line-height:11px;">AD</span>`;
  const frame = (bg, inner) => `<div style="position:relative;height:82px;border-radius:12px;overflow:hidden;background:${bg};">${inner}</div>`;
  const btn = (txt, bg, extra) => `<button style="border:none;color:#fff;font-weight:800;background:${bg};${extra}">${txt}</button>`;
  const promo = (bg, title, sub, label, btnBg, art) => (n, i) =>
    frame(bg, `
      <div style="position:absolute;left:14px;top:12px;right:110px;">
        <div style="font-size:14px;font-weight:800;color:#111;line-height:1.2;">${title}</div>
        <div style="font-size:11px;color:#374151;margin-top:3px;">${sub}</div>
      </div>
      ${btn(label, btnBg, "position:absolute;left:14px;bottom:10px;font-size:11px;padding:0 14px;height:24px;border-radius:9999px;")}
      <div style="position:absolute;right:14px;top:50%;transform:translateY(-50%);font-size:40px;line-height:1;">${art}</div>
      ${dots(n, i, "left:150px;bottom:8px;", "rgba(0,0,0,.14)")}${badgeAD}`);

  const AD = {
    bangbet: (n, i) =>
      frame("linear-gradient(100deg,#fff300 0%,#ffdc00 60%,#ffc400 100%)", `
        <div style="position:absolute;left:12px;top:7px;display:flex;align-items:center;gap:4px;font-size:9px;font-weight:900;color:#111;">BANGBET<span style="width:7px;height:7px;border-radius:50%;background:#16a34a;"></span><span style="width:1px;height:9px;background:#777;margin:0 2px;"></span><span style="font-size:8px;">OPay</span></div>
        <div style="position:absolute;left:12px;top:19px;font-size:12.5px;font-weight:700;color:#111;line-height:15px;">New users earn up to<br/><span style="color:#16a34a;font-size:16px;font-weight:800;line-height:18px;">₦99,900</span> welcome rewards</div>
        ${btn("Enjoy Now", "#1fa73a", "position:absolute;left:12px;bottom:7px;width:103px;height:22px;border-radius:6px;font-size:11px;")}
        <svg style="position:absolute;right:0;top:0;" width="130" height="82" viewBox="0 0 130 82"><circle cx="40" cy="64" r="9" fill="#f5b700" stroke="#c98a00"/><circle cx="52" cy="70" r="7" fill="#f5b700" stroke="#c98a00"/><rect x="58" y="8" width="62" height="66" rx="10" fill="#e11d2e"/><rect x="63" y="13" width="52" height="40" rx="6" fill="#ffd54a"/><g fill="#fff"><rect x="67" y="18" width="14" height="30" rx="3"/><rect x="83" y="18" width="14" height="30" rx="3"/><rect x="99" y="18" width="14" height="30" rx="3"/></g><g fill="#e11d2e" font-family="Arial" font-weight="900" font-size="18" text-anchor="middle"><text x="74" y="40">7</text><text x="90" y="40">7</text><text x="106" y="40">7</text></g><circle cx="90" cy="63" r="6" fill="#ffd54a"/><path d="M8 18l26-10-4 8 14 2-30 8z" fill="#e11d2e"/></svg>
        <span style="position:absolute;right:5px;top:4px;font-size:6.5px;font-weight:800;color:#111;border:1px solid #111;border-radius:50%;width:11px;height:11px;line-height:9px;text-align:center;">18+</span>
        ${dots(n, i, "left:133px;bottom:8px;", "rgba(255,255,255,.55)")}${badgeAD}`),
    voucher: (n, i) =>
      frame("linear-gradient(100deg,#d6f2e3,#e8f9ef)", `
        <span style="position:absolute;left:6px;top:8px;width:9px;height:5px;background:#f87171;transform:rotate(-30deg);border-radius:1px;"></span>
        <span style="position:absolute;left:68px;top:0;width:7px;height:5px;background:#14b8a6;transform:rotate(30deg);"></span>
        <span style="position:absolute;left:12px;bottom:12px;width:7px;height:7px;background:#fb7185;border-radius:2px;"></span>
        <svg style="position:absolute;left:8px;top:14px;" width="74" height="62" viewBox="0 0 74 62"><g transform="rotate(-10 30 28)"><rect x="12" y="10" width="40" height="32" rx="4" fill="#12b886"/><text x="32" y="22" text-anchor="middle" font-family="Arial" font-size="6" font-weight="700" fill="#d1fae5">VOUCHER</text><text x="32" y="38" text-anchor="middle" font-family="Arial" font-size="14" font-weight="900" fill="#fff">530</text></g><circle cx="50" cy="44" r="12" fill="#f3d2b3"/><circle cx="56" cy="14" r="8" fill="#fbbf24"/></svg>
        <div style="position:absolute;left:80px;top:10px;font-size:12.5px;font-weight:800;color:#111;line-height:1.1;">Claim 15 Discounts with</div>
        <div style="position:absolute;left:80px;top:28px;display:flex;align-items:baseline;gap:4px;color:#111;"><span style="color:#16a34a;font-size:20px;font-weight:800;">₦</span><span style="color:#16a34a;font-size:30px;font-weight:800;line-height:1;">99</span><span style="font-size:13px;font-weight:700;">on any Bill</span></div>
        ${btn("Claim", "linear-gradient(90deg,#00dbbc,#00c2a0)", "position:absolute;right:12px;top:26px;width:68px;height:32px;border-radius:9999px;font-size:15px;font-weight:700;box-shadow:0 3px 6px rgba(0,190,160,.4);")}
        ${dots(n, i, "left:154px;bottom:8px;", "rgba(0,0,0,.14)")}`),
    ilotbet: (n, i) =>
      frame("linear-gradient(100deg,#cfe6ff,#eaf4ff)", `
        <div style="position:absolute;left:12px;top:6px;background:#fff;border-radius:9999px;padding:0 8px;font-size:10px;font-weight:900;font-style:italic;color:#111;line-height:15px;">iLOTBET</div>
        <span style="position:absolute;right:8px;top:6px;background:#fff;border-radius:9999px;padding:0 8px;font-size:10px;font-weight:800;color:#111;line-height:15px;">OPay</span>
        <div style="position:absolute;left:12px;top:25px;font-size:10px;font-weight:800;color:#111;">Get Daily Cashback Up to</div>
        <div style="position:absolute;left:12px;top:34px;display:flex;align-items:center;gap:6px;"><span style="font-size:26px;font-weight:900;font-style:italic;color:#1d4ed8;line-height:1;">20%</span><span style="font-size:8px;color:#111;font-weight:700;line-height:1.2;border-left:1px solid #9ca3af;padding-left:6px;">+ iPhone 18 Pro<br/><span style="font-weight:500;">&amp; other amazing prizes</span></span></div>
        ${btn("View Rewards →", "#0b2a6f", "position:absolute;left:12px;bottom:7px;height:20px;padding:0 10px;border-radius:9999px;font-size:9px;")}
        <div style="position:absolute;right:106px;top:22px;width:56px;height:36px;background:#1f2937;border-radius:3px;color:#fff;font-size:9px;font-weight:800;text-align:center;line-height:36px;">UHD 4K</div>
        <div style="position:absolute;right:34px;bottom:-2px;font-size:50px;line-height:1;">👩🏾</div>
        <div style="position:absolute;right:6px;top:26px;font-size:32px;line-height:1;">📱</div>
        ${dots(n, i, "left:122px;bottom:8px;", "rgba(0,0,0,.14)")}${badgeAD}`),
    saving: (n, i) =>
      frame("linear-gradient(100deg,#d9f7e8,#c6efdc)", `
        <div style="position:absolute;left:12px;top:12px;font-size:14px;font-weight:800;color:#111;">Saving Challenge 2027</div>
        <div style="position:absolute;left:12px;top:32px;font-size:10px;color:#111;font-weight:600;">Up To ₦20,000</div>
        ${btn("Join Now", "#fbbf24", "position:absolute;left:12px;bottom:9px;height:22px;padding:0 14px;border-radius:9999px;font-size:10px;color:#111;")}
        <div style="position:absolute;right:20px;top:8px;font-size:44px;line-height:1;">🏆</div>
        ${dots(n, i, "right:90px;bottom:8px;", "rgba(0,0,0,.14)")}`),
    owealth: promo("linear-gradient(100deg,#e3f1ff,#f1f8ff)", "Earn up to 15% p.a. on OWealth", "Grow your savings daily", "Save Now", "#2563eb", "💰"),
    cashback: promo("linear-gradient(100deg,#ffe9e3,#fff4f0)", "Get cashback on every bill", "Airtime, data, TV and more", "Pay Bills", "#f97316", "🎁"),
    invite: promo("linear-gradient(100deg,#efe6ff,#f7f1ff)", "Invite friends, earn ₦2,000", "Referral rewards, no limit", "Invite Now", "#7c3aed", "🤝"),
  };
  const SETS = {
    data: ["bangbet", "ilotbet", "saving", "voucher", "owealth", "cashback", "invite"],
    airtime: ["voucher", "bangbet", "ilotbet"],
    bank: ["bangbet", "ilotbet", "voucher", "saving", "owealth"],
    opay: ["ilotbet", "bangbet", "voucher", "saving", "owealth", "cashback", "invite"],
  };

  const AVATAR = `<svg width="31" height="31" viewBox="0 0 40 40" style="display:block;"><defs><clipPath id="avc"><circle cx="20" cy="20" r="20"/></clipPath></defs><circle cx="20" cy="20" r="20" fill="#00b875"/><g clip-path="url(#avc)" fill="#fff"><circle cx="20" cy="15" r="6.5"/><path d="M6 40c0-9 6-14 14-14s14 5 14 14z"/></g></svg>`;


  // ---- Shared page header (back arrow, title, History) ----
  window.opayHeader = function (title, color) {
    const p = (window.Stores && Stores.customization.get().primaryColor) || "#00b875";
    return `<header style="position:sticky;top:0;z-index:30;background:#fff;display:flex;align-items:center;justify-content:space-between;height:52px;padding:0 16px 0 20px;box-sizing:border-box;">
      <div style="display:flex;align-items:center;gap:16px;">
        <button data-nav-back style="background:none;border:none;color:#222;padding:0;line-height:0;">${Icon("chevron-left", { size: 22 })}</button>
        <h1 style="font-size:17px;font-weight:400;color:${color || "#555"};margin:0;">${title}</h1>
      </div>
      <button id="history-btn" style="background:none;border:none;color:${p};font-weight:500;font-size:16px;padding:0;">History</button>
    </header>`;
  };

  // ---- Standalone ad carousel (transfer pages) ----
  window.createAdCarousel = function (opts) {
    const uid = "ad" + Math.random().toString(36).slice(2, 8);
    let idx = opts.start || 0;
    let timer = null;
    return {
      html(style) {
        const set = SETS[opts.set];
        return `<div id="${uid}" style="${style || ""}">${AD[set[idx % set.length]](set.length, idx % set.length)}</div>`;
      },
      bind() {
        if (timer) clearInterval(timer);
        timer = setInterval(() => {
          const el = document.getElementById(uid);
          if (!el) { clearInterval(timer); timer = null; return; }
          const set = SETS[opts.set];
          idx = (idx + 1) % set.length;
          el.innerHTML = AD[set[idx]](set.length, idx);
        }, 4000);
      },
    };
  };

  // ---- Amount step shown after the recipient is chosen (transfer pages) ----
  window.showAmountStep = function (o) {
    const p = (window.Stores && Stores.customization.get().primaryColor) || "#00b875";
    const m = document.createElement("div");
    m.style.cssText = "position:fixed;top:0;bottom:0;left:0;right:0;max-width:var(--app-width,430px);margin:0 auto;background:#f5f6f8;z-index:1000;display:flex;flex-direction:column;";
    m.innerHTML = `
      <header style="background:#fff;display:flex;align-items:center;gap:16px;height:52px;padding:0 16px 0 20px;">
        <button id="as-back" style="background:none;border:none;color:#222;padding:0;line-height:0;">${Icon("chevron-left", { size: 22 })}</button>
        <h1 style="font-size:17px;font-weight:400;color:#222;margin:0;">${o.title}</h1>
      </header>
      <div style="padding:16px;">
        <div style="background:#fff;border-radius:14px;padding:18px 16.5px 20px;">
          <div style="font-size:17px;font-weight:700;color:#111;line-height:24px;">${o.heading}</div>
          <div style="font-size:14px;color:#8c9097;margin-top:2px;word-break:break-word;">${o.sub}</div>
          ${o.askName ? `<input id="as-name" class="ph-light" type="text" placeholder="Recipient name" value="${o.name || ""}" style="width:100%;box-sizing:border-box;border:none;border-bottom:1px solid #f0f0f0;outline:none;font-size:17px;height:56px;font-family:inherit;color:#111;margin-top:10px;" />` : ""}
          <div style="display:flex;align-items:center;border-bottom:1px solid #f0f0f0;height:56px;margin-top:${o.askName ? 0 : 10}px;">
            <span style="font-size:20px;font-weight:700;color:#222;margin-right:6px;">₦</span>
            <input id="as-amount" class="ph-light" type="text" inputmode="decimal" autocomplete="off" placeholder="Enter amount" style="flex:1;min-width:0;border:none;outline:none;background:transparent;font-size:20px;font-weight:600;font-family:inherit;color:#111;" />
          </div>
          <button id="as-go" disabled style="margin:22px 25px 0;width:calc(100% - 50px);height:49px;border-radius:9999px;border:none;color:#fff;font-size:19px;font-weight:700;background:#b3ead3;">Continue</button>
        </div>
      </div>`;
    document.body.appendChild(m);
    const amt = m.querySelector("#as-amount");
    const go = m.querySelector("#as-go");
    const upd = () => {
      const ok = parseFloat(String(amt.value).replace(/,/g, "")) > 0;
      go.disabled = !ok;
      go.style.background = ok ? p : "#b3ead3";
    };
    amt.addEventListener("input", upd);
    m.querySelector("#as-back").addEventListener("click", () => m.remove());
    go.addEventListener("click", () => {
      if (go.disabled) return;
      const nm = m.querySelector("#as-name");
      const a = String(amt.value).replace(/,/g, "");
      m.remove();
      o.onContinue(nm ? nm.value.trim() : o.name || "", a);
    });
    setTimeout(() => amt.focus(), 50);
  };

  window.createTopSection = function (opts) {
    const uid = "ts" + Math.random().toString(36).slice(2, 8);
    const container = opts.container;
    let panel = null;
    let idx = 0;
    let timer = null;
    let refocus = false;
    let skipFocus = false;

    const nets = () => window.NETWORKS.filter((n) => UI_NETWORKS.includes(n.id));
    const primary = () => Stores.customization.get().primaryColor || "#00b875";

    function adBlock() {
      const set = SETS[opts.set];
      const k = set[idx % set.length];
      return `<div id="${uid}-ad" style="margin:0 16px;">${AD[k](set.length, idx % set.length)}</div>`;
    }

    function html() {
      const p = primary();
      const list = nets();
      const net = list.find((n) => n.id === opts.getNetwork()) || list[0];
      const open = panel === "network";
      let body = "";

      if (panel === "network") {
        body = `<div style="position:relative;margin:12px 16px 16px;background:#f7f7f7;border-radius:16px;padding:0 13px;">
          <span style="position:absolute;top:-6px;left:48px;width:12px;height:12px;background:#f7f7f7;transform:rotate(45deg);border-radius:2px;"></span>
          ${list.map((n, k) => `
            <button data-${uid}-net="${n.id}" style="width:100%;display:flex;align-items:center;gap:12px;height:56px;background:none;border:none;border-bottom:${k < list.length - 1 ? "1px solid #ebebeb" : "none"};text-align:left;padding:0;position:relative;">
              ${logo(n, 31)}
              <span style="flex:1;font-size:17px;font-weight:600;color:#222;">${n.name}</span>
              ${n.id === net.id
                ? `<span style="width:19px;height:19px;border-radius:50%;background:${p};display:flex;align-items:center;justify-content:center;color:#fff;">${Icon("check", { size: 12 })}</span>`
                : `<span style="width:19px;height:19px;border-radius:50%;border:1.5px solid #d4d4d4;box-sizing:border-box;"></span>`}
            </button>`).join("")}
        </div>`;
      } else if (panel === "history") {
        const entries = RecentNumbers.getAll();
        const rows = [{ number: ME, me: true }, ...entries];
        body = `<div style="margin-top:4px;">
          ${rows.map((e) => {
            const nn = e.network ? list.find((n) => n.id === e.network) || window.NETWORKS.find((n) => n.id === e.network) : null;
            return `
            <div data-${uid}-num="${e.number}" data-net="${e.network || ""}" style="display:flex;align-items:center;justify-content:space-between;height:44px;margin-left:16px;padding-right:16px;border-bottom:1px solid #eee;cursor:pointer;">
              <div style="display:flex;align-items:center;gap:8px;">
                <span style="font-size:19px;font-weight:500;color:#222;">${e.me ? ME_DISPLAY : e.number}</span>
                ${e.me ? `<span style="background:#e3f6ec;color:${p};font-size:15px;font-weight:600;padding:2px 10px;border-radius:12px;">me</span>` : ""}
              </div>
              ${e.me ? "" : `<div style="display:flex;align-items:center;gap:14px;"><span style="font-size:15px;color:#9ca3af;">${nn ? nn.name : ""}</span><button data-${uid}-rm="${e.number}" style="background:none;border:none;color:#6b7280;padding:2px;line-height:0;">${Icon("x", { size: 17 })}</button></div>`}
            </div>`;
          }).join("")}
          ${entries.length ? `<div data-${uid}-clear style="display:flex;align-items:center;justify-content:center;gap:10px;height:48px;color:#9ca3af;font-size:16px;cursor:pointer;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg>Delete All</div>` : `<div style="height:8px;"></div>`}
        </div>`;
      }

      return `
      <header style="position:sticky;top:0;z-index:30;background:#fff;display:flex;align-items:center;justify-content:space-between;height:52px;padding:0 16px 0 20px;box-sizing:border-box;">
        <div style="display:flex;align-items:center;gap:16px;">
          <button data-nav-back style="background:none;border:none;color:#222;padding:0;line-height:0;">${Icon("chevron-left", { size: 22 })}</button>
          <h1 style="font-size:17px;font-weight:400;color:#555;margin:0;">${opts.title}</h1>
        </div>
        <button id="history-btn" style="background:none;border:none;color:${p};font-weight:500;font-size:16px;padding:0;">History</button>
      </header>
      <div style="position:relative;z-index:20;background:#fff;border-radius:0 0 18px 18px;padding:6px 0 ${panel ? "0" : "12px"};">
        ${adBlock()}
        <div style="display:flex;align-items:center;margin:14px 16px 0;padding-bottom:6px;border-bottom:1px solid #eee;">
          <button id="${uid}-net" style="display:flex;align-items:center;gap:7px;background:none;border:none;padding:0;">
            ${logo(net, 31)}
            <span style="width:0;height:0;border-left:4px solid transparent;border-right:4px solid transparent;${open ? `border-bottom:6px solid ${p};` : "border-top:6px solid #9ca3af;"}"></span>
            <span style="width:1px;height:18px;background:#ddd;margin-left:6px;"></span>
          </button>
          <input id="${uid}-phone" type="tel" inputmode="numeric" value="${opts.getPhone()}" placeholder="Phone number" style="flex:1;min-width:0;border:none;outline:none;background:transparent;font-size:22px;font-weight:600;color:#111;padding:0 0 0 9px;font-family:inherit;height:36px;" />
          <button id="${uid}-chev" style="background:none;border:none;color:#9ca3af;padding:0 30px 0 0;line-height:0;">${Icon(panel === "history" ? "chevron-up" : "chevron-down", { size: 20 })}</button>
          <button id="contacts-btn" style="background:none;border:none;padding:0;line-height:0;">${AVATAR}</button>
        </div>
        ${body}
      </div>
      ${panel ? `<div id="${uid}-ov" style="position:fixed;top:0;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:var(--app-width,430px);background:rgba(0,0,0,.6);z-index:15;"></div>` : ""}`;
    }

    function startTimer() {
      if (timer) clearInterval(timer);
      timer = setInterval(() => {
        const el = document.getElementById(uid + "-ad");
        if (!el) { clearInterval(timer); timer = null; return; }
        const set = SETS[opts.set];
        idx = (idx + 1) % set.length;
        el.innerHTML = AD[set[idx]](set.length, idx);
      }, 4000);
    }

    function bind() {
      const q = (s) => container.querySelector(s);
      const set = (p) => { panel = p; opts.rerender(); };

      const netBtn = q(`#${uid}-net`);
      if (netBtn) netBtn.addEventListener("click", () => set(panel === "network" ? null : "network"));
      const chev = q(`#${uid}-chev`);
      if (chev) chev.addEventListener("click", () => set(panel === "history" ? null : "history"));

      const phone = q(`#${uid}-phone`);
      if (phone) {
        phone.addEventListener("input", () => opts.setPhone(phone.value));
        phone.addEventListener("focus", () => {
          if (skipFocus || panel === "history") return;
          refocus = true;
          set("history");
        });
        if (refocus) {
          refocus = false;
          skipFocus = true;
          phone.focus({ preventScroll: true });
          try { phone.setSelectionRange(phone.value.length, phone.value.length); } catch (e) {}
          skipFocus = false;
        }
      }

      container.querySelectorAll(`[data-${uid}-net]`).forEach((b) =>
        b.addEventListener("click", () => {
          opts.setNetwork(b.getAttribute(`data-${uid}-net`));
          set(null);
        })
      );
      container.querySelectorAll(`[data-${uid}-num]`).forEach((row) =>
        row.addEventListener("click", (e) => {
          if (e.target.closest(`[data-${uid}-rm]`)) return;
          opts.setPhone(row.getAttribute(`data-${uid}-num`));
          const nid = row.getAttribute("data-net");
          if (nid) opts.setNetwork(nid);
          set(null);
        })
      );
      container.querySelectorAll(`[data-${uid}-rm]`).forEach((b) =>
        b.addEventListener("click", (e) => {
          e.stopPropagation();
          RecentNumbers.remove(b.getAttribute(`data-${uid}-rm`));
          opts.rerender();
        })
      );
      const clr = q(`[data-${uid}-clear]`);
      if (clr) clr.addEventListener("click", () => { RecentNumbers.clearAll(); opts.rerender(); });
      const ov = q(`#${uid}-ov`);
      if (ov) ov.addEventListener("click", () => set(null));

      startTimer();
    }

    return { html, bind };
  };
})();
