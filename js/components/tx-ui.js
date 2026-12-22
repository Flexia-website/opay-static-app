// ---- Transaction UI: activity icons, Transaction Details page, Share Receipt ticket ----
(function () {
  const G = "#00b875";
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const ord = (n) => {
    const s = ["th", "st", "nd", "rd"], v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  };
  const p2 = (n) => String(n).padStart(2, "0");
  const hms = (d) => `${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`;

  // "Dec 22nd, 02:30:32"  or with year "Dec 20th, 2026 13:09:46"
  window.fmtTxnDate = (d, withYear) =>
    withYear
      ? `${MON[d.getMonth()]} ${ord(d.getDate())}, ${d.getFullYear()} ${hms(d)}`
      : `${MON[d.getMonth()]} ${ord(d.getDate())}, ${hms(d)}`;

  window.genTxNo = (d) => {
    d = d || new Date();
    let r = "";
    for (let i = 0; i < 18; i++) r += Math.floor(Math.random() * 10);
    return String(d.getFullYear()).slice(2) + p2(d.getMonth() + 1) + p2(d.getDate()) + r;
  };
  window.genSessionId = (d) => {
    d = d || new Date();
    let r = "";
    for (let i = 0; i < 12; i++) r += Math.floor(Math.random() * 10);
    return "100004" + String(d.getFullYear()).slice(2) + p2(d.getMonth() + 1) + p2(d.getDate()) + hms(d).replace(/:/g, "") + r;
  };

  // Best-effort Date from a transaction or a date string (old and new formats)
  function toDate(x) {
    if (x && typeof x === "object" && x.ts) return new Date(x.ts);
    const s = x && typeof x === "object" ? x.date : x;
    if (!s) return new Date();
    const m = String(s).match(/^([A-Z][a-z]{2}) (\d+)(?:st|nd|rd|th),? (?:(\d{4}) )?(\d+):(\d+):(\d+)$/);
    if (m) {
      const mi = MON.indexOf(m[1]);
      if (mi >= 0) return new Date(m[3] ? +m[3] : new Date().getFullYear(), mi, +m[2], +m[4], +m[5], +m[6]);
    }
    const d = new Date(s);
    return isNaN(d.getTime()) ? new Date() : d;
  }
  window.txToDate = toDate;

  const money2 = (n) => Number(Math.abs(n)).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const num = (s) => parseFloat(String(s).replace(/[^0-9.]/g, "")) || 0;

  // ---- Activity icons ----
  const circle = (bg, inner, size) =>
    `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${bg};display:flex;align-items:center;justify-content:center;flex-shrink:0;">${inner}</div>`;
  const svg = (s, body, extra) =>
    `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round" ${extra || ""}>${body}</svg>`;
  const ICON = {
    pct: (s) => svg(s, `<g stroke="#7c5cf0" stroke-width="2"><circle cx="8.5" cy="8.5" r="2.3"/><circle cx="15.5" cy="15.5" r="2.3"/><line x1="17" y1="7" x2="7" y2="17"/><path d="M16 3.5h4.5V8M8 20.5H3.5V16"/></g>`),
    receipt: (s) => svg(s, `<path d="M6 3h12v18l-2-1.5-2 1.5-2-1.5L10 21l-2-1.5L6 21z" fill="${G}" stroke="none"/><g stroke="#fff" stroke-width="1.7"><line x1="9" y1="8" x2="15" y2="8"/><line x1="9" y1="11.5" x2="15" y2="11.5"/><line x1="9" y1="15" x2="13" y2="15"/></g>`),
    gift: (s) => svg(s, `<g stroke="${G}" stroke-width="2"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/></g>`),
    bag: (s) => svg(s, `<g stroke="#f59e0b" stroke-width="1.8"><path d="M9 3h6l-1.4 3h-3.2z"/><path d="M8.5 8.2C5 10.4 4 13 4 15.8 4 19 6.5 21 12 21s8-2 8-5.2c0-2.8-1-5.4-4.5-7.6z"/></g><text x="12" y="17.6" text-anchor="middle" font-family="Arial" font-weight="800" font-size="8" fill="#f59e0b" stroke="none">₦</text>`),
    phone: (s) => svg(s, `<g stroke="${G}" stroke-width="2"><rect x="6" y="2.5" width="12" height="19" rx="2.6"/><path d="M10 17.5v-3M12.5 17.5v-5.5M15 17.5V9"/></g>`),
    down: (s) => svg(s, `<g stroke="${G}" stroke-width="2.2"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="6 13 12 19 18 13"/></g>`),
    person: (s) => svg(s, `<circle cx="12" cy="9" r="4" fill="#fff"/><path d="M4.5 21c0-4.2 3.4-6.5 7.5-6.5s7.5 2.3 7.5 6.5z" fill="#fff"/>`),
    tv: (s) => svg(s, `<g stroke="${G}" stroke-width="2"><rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/></g>`),
    ball: (s) => svg(s, `<g stroke="${G}" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-1.5 5h-5L8 10z"/></g>`),
    out: (s) => svg(s, `<g stroke="${G}" stroke-width="2.2"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="6 11 12 5 18 11"/></g>`),
    headset: (s) => svg(s, `<g stroke="${G}" stroke-width="1.9"><circle cx="12" cy="11.5" r="3.6"/><path d="M6.5 20c.8-3 3-4.6 5.5-4.6s4.7 1.6 5.5 4.6"/><path d="M4 12v-1.5a8 8 0 0 1 16 0V12"/><rect x="2.6" y="11" width="2.8" height="5" rx="1.2"/><rect x="18.6" y="11" width="2.8" height="5" rx="1.2"/><path d="M20 16c0 2-1.5 3-4 3"/></g>`),
  };
  window.TX_ICON = ICON;

  // ---- Real bank logos (from the bank list) with the OPay logo for OPay accounts ----
  const normBank = (x) => String(x || "").toLowerCase().replace(/\(.*?\)/g, "").replace(/\b(bank|plc|nigeria|of|ltd|limited|mfb|digital|services)\b/g, "").replace(/[^a-z0-9]/g, "");
  function findBank(name) {
    const n = normBank(name);
    if (!n) return null;
    const list = window.NIGERIAN_BANKS || [];
    return list.find((b) => normBank(b.name) === n) || list.find((b) => { const bn = normBank(b.name); return bn.length >= 4 && n.length >= 4 && (bn.includes(n) || n.includes(bn)); }) || null;
  }
  function bankLogoHTML(name, size) {
    const n = String(name || "").toLowerCase().trim();
    let src = null;
    if (/^opay|paycom/.test(n)) src = "./assets/opay-logo.png";
    else {
      const b = findBank(name) || (/firstmonie|fbn/.test(n) ? findBank("First Bank of Nigeria") : null);
      if (b) src = b.logo;
    }
    const fb = circle("#e3f6ee", svg(size * 0.55, `<g stroke="${G}" stroke-width="2"><path d="M3 10l9-6 9 6"/><line x1="5" y1="10" x2="5" y2="18"/><line x1="10" y1="10" x2="10" y2="18"/><line x1="14" y1="10" x2="14" y2="18"/><line x1="19" y1="10" x2="19" y2="18"/><line x1="3" y1="20" x2="21" y2="20"/></g>`), size);
    if (!src) return fb;
    return `<div style="position:relative;width:${size}px;height:${size}px;border-radius:50%;background:#fff;border:1px solid #eee;box-sizing:border-box;overflow:hidden;flex-shrink:0;display:flex;align-items:center;justify-content:center;"><img src="${src}" alt="" style="width:100%;height:100%;object-fit:contain;padding:${Math.round(size * 0.1)}px;box-sizing:border-box;" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"/><div style="display:none;position:absolute;inset:0;align-items:center;justify-content:center;">${fb}</div></div>`;
  }
  window.bankLogoHTML = bankLogoHTML;
  const bankBadge = bankLogoHTML;

  function kindOf(type) {
    const t = String(type || "");
    if (/interest/i.test(t)) return "interest";
    if (/^bonus/i.test(t)) return "bonus";
    if (/spend\s*&\s*save/i.test(t)) return "spendsave";
    if (/^transfer to|bank transfer/i.test(t)) return "transfer";
    if (/transfer from|credit alert|received/i.test(t)) return "credit";
    if (/airtime|mobile data|^data|data bundle/i.test(t)) return "telco";
    if (/withdraw/i.test(t)) return "withdraw";
    if (/bet/i.test(t)) return "betting";
    if (/tv|dstv|gotv|startimes/i.test(t)) return "tv";
    return "other";
  }
  window.txKind = kindOf;

  // size: circle diameter. mode "details" uses the outlined gift for bonuses.
  window.txIconHTML = function (t, size, mode) {
    const type = typeof t === "string" ? t : t.type;
    const k = kindOf(type);
    const s = Math.round(size * 0.58);
    switch (k) {
      case "interest": return circle("#ece6ff", ICON.pct(s), size);
      case "bonus": return circle("#e3f6ee", mode === "details" ? ICON.gift(s) : ICON.receipt(s), size);
      case "spendsave": return circle("#fff1e0", ICON.bag(s), size);
      case "telco": return circle("#e3f6ee", ICON.phone(s), size);
      case "credit": return circle("#e3f6ee", ICON.down(s), size);
      case "withdraw": return circle("#e3f6ee", ICON.out(s), size);
      case "betting": return circle("#e3f6ee", ICON.ball(s), size);
      case "tv": return circle("#e3f6ee", ICON.tv(s), size);
      case "transfer": {
        const bn = typeof t === "object" ? t.bank || (t.recipient && /\|/.test(t.recipient) ? t.recipient.split("|")[0].split("<br/>").pop().trim() : "") : "";
        if (bn) return bankLogoHTML(bn, size);
        return circle("#e6e6e8", ICON.person(Math.round(size * 0.7)), size);
      }
      default: return circle("#e3f6ee", `<span style="color:${G};display:flex;">${Icon((typeof t === "object" && t.icon) || "user", { size: s })}</span>`, size);
    }
  };

  // ---- Transaction Details page ----
  const copyIcon = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9aa0a6" stroke-width="2" style="margin-left:2px;flex-shrink:0;"><rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M16 8V5.5A2.5 2.5 0 0 0 13.5 3h-8A2.5 2.5 0 0 0 3 5.5v8A2.5 2.5 0 0 0 5.5 16H8"/></svg>`;
  const chev = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#b6b9bf" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="margin-left:4px;flex-shrink:0;"><polyline points="9 6 15 12 9 18"/></svg>`;
  const tick = (c, s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="${c}"/><polyline points="7 12.5 10.5 16 17 8.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  function rowHTML(r) {
    return `<div style="display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:42px;padding:3px 0;">
      <span style="font-size:15px;color:#9aa0a6;flex-shrink:0;">${r.label}</span>
      <span style="flex:1;min-width:0;display:flex;align-items:center;justify-content:flex-end;text-align:right;font-size:15.5px;color:#222;line-height:18.5px;${r.breakAll ? "word-break:break-all;" : ""}${r.nowrap ? "white-space:nowrap;font-size:14.5px;letter-spacing:-.2px;" : ""}">
        <span>${r.value}</span>${r.copy ? `<span data-copy-value="${String(r.value).replace(/<[^>]*>/g, "")}" style="line-height:0;cursor:pointer;">${copyIcon}</span>` : ""}${r.chevron ? chev : ""}
      </span>
    </div>`;
  }

  // cfg: { icon, title, amount(num), positive, success, timeline:{times:[..]}|null, note, rows, link, bar, onClose, shareArgs }
  window.showTransactionDetails = function (cfg) {
    const ok = cfg.success !== false;
    const sc = ok ? G : "#dc2626";
    const ov = document.createElement("div");
    ov.setAttribute("data-overlay", "true");
    ov.style.cssText = "position:fixed;top:0;bottom:0;left:0;right:0;max-width:var(--app-width,430px);margin:0 auto;background:#f5f6f8;z-index:1000;display:flex;flex-direction:column;";
    const steps = cfg.timeline
      ? ["Payment<br>successful", "Processing<br>by bank", ok ? "Received<br>by bank" : "Failed"].map((l, i) => ({ l, t: cfg.timeline[i] || "" }))
      : null;

    ov.innerHTML = `
      <header style="background:#fff;display:flex;align-items:center;justify-content:space-between;height:52px;padding:0 20px 0 20px;flex-shrink:0;">
        <div style="display:flex;align-items:center;gap:16px;">
          <button id="td-back" style="background:none;border:none;color:#222;padding:0;line-height:0;">${Icon("chevron-left", { size: 22 })}</button>
          <h1 style="font-size:17px;font-weight:400;color:#555;margin:0;">Transaction Details</h1>
        </div>
        <button id="td-help" style="background:none;border:none;padding:0;line-height:0;">${ICON.headset(26)}</button>
      </header>
      <div style="flex:1;overflow-y:auto;padding:0 16px ${cfg.bar ? 100 : 24}px;">
        <div style="position:relative;margin-top:20px;">
          <div style="position:absolute;top:0;left:50%;transform:translate(-50%,0);z-index:2;">${cfg.icon}</div>
          <div style="margin-top:20.5px;background:#fff;border-radius:14px;padding:${steps ? "36px 0 24px" : "36px 0 38px"};text-align:center;">
            <div style="font-size:17px;font-weight:500;color:#222;line-height:24px;padding:0 12px;">${cfg.title}</div>
            <div style="font-size:30px;font-weight:800;color:#222;line-height:40px;margin-top:12px;">₦${money2(cfg.amount)}</div>
            <div style="margin-top:12px;display:flex;align-items:center;justify-content:center;gap:6px;color:${sc};font-size:17px;font-weight:500;line-height:24px;">${steps ? "" : tick(sc, 16)}${ok ? "Successful" : "Failed"}</div>
            ${steps ? `
            <div style="display:flex;justify-content:space-between;position:relative;margin:22px 8px 0;">
              <div style="position:absolute;top:7px;left:16.7%;right:16.7%;height:1px;background:${sc};"></div>
              ${steps.map((s) => `<div style="width:33.3%;display:flex;flex-direction:column;align-items:center;position:relative;"><span style="background:#fff;padding:0 4px;line-height:0;">${tick(sc, 14)}</span><div style="font-size:15px;color:#333;line-height:16.5px;margin-top:8px;">${s.l}</div><div style="font-size:13px;color:#9aa0a6;margin-top:10px;white-space:nowrap;">${s.t}</div></div>`).join("")}
            </div>
            <div style="margin:12px 16.5px 0;background:#f5f6f8;border-radius:12px;padding:8px 8px;text-align:left;font-size:14px;line-height:14px;color:#777;">The recipient account is expected to be credited within 5 minutes, subject to notification by the bank. If you have any questions, you can also <span style="color:${G};">contact the recipient bank &gt;&gt;</span><svg width="13" height="13" viewBox="0 0 24 24" fill="${G}" style="vertical-align:-2px;"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg></div>` : ""}
          </div>
        </div>
        <div style="margin-top:13px;background:#fff;border-radius:14px;padding:18px 16.5px 17px;">
          <div style="font-size:17px;font-weight:700;color:#111;line-height:24px;margin-bottom:11px;">Transaction Details</div>
          ${cfg.rows.map(rowHTML).join("")}
        </div>
        ${cfg.link ? `<div id="td-link" style="margin-top:12.5px;background:#fff;border-radius:14px;height:53px;padding:0 17px;display:flex;align-items:center;justify-content:space-between;font-size:16px;color:#9aa0a6;cursor:pointer;">${cfg.link}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#b6b9bf" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 6 15 12 9 18"/></svg></div>` : ""}
      </div>
      ${cfg.bar ? `<div style="position:absolute;left:0;right:0;bottom:0;background:#fff;padding:12px 24px 16px;display:flex;gap:16px;">
        <button id="td-report" style="flex:1;height:49px;border-radius:9999px;border:none;background:#e3f5ec;color:${sc};font-size:19px;font-weight:700;">Report Issue</button>
        <button id="td-share" style="flex:1;height:49px;border-radius:9999px;border:none;background:${sc};color:#fff;font-size:19px;font-weight:700;">Share Receipt</button>
      </div>` : ""}`;
    document.body.appendChild(ov);
    const close = () => { ov.remove(); if (cfg.onClose) cfg.onClose(); };
    ov.querySelector("#td-back").addEventListener("click", close);
    ov.querySelector("#td-help").addEventListener("click", () => window.toast && toast.success("Connecting you to OPay support..."));
    ov.querySelectorAll("[data-copy-value]").forEach((el) => el.addEventListener("click", () => window.copyToClipboard && copyToClipboard(el.getAttribute("data-copy-value"))));
    const rep = ov.querySelector("#td-report");
    if (rep) rep.addEventListener("click", () => window.toast && toast.success("Issue reported. Our team will review this transaction."));
    const sh = ov.querySelector("#td-share");
    if (sh) sh.addEventListener("click", () => window.txShowShare(cfg.shareArgs));
    const lk = ov.querySelector("#td-link");
    if (lk) lk.addEventListener("click", () => { close(); navigate(/cashback/i.test(cfg.link) ? "/rewards" : "/safebox"); });
  };

  // Build a details config from a stored transaction
  window.txDetailsConfig = function (t) {
    const d = toDate(t);
    const k = kindOf(t.type);
    const amt = num(t.amount);
    const positive = String(t.amount).trim().startsWith("+");
    const dateY = fmtTxnDate(d, true);
    const txNo = t.txNo || window.genTxNo(d);
    const sess = t.sessionId || window.genSessionId(d);
    const base = [
      { label: "Transaction No.", value: txNo, copy: true, breakAll: true },
      { label: "Transaction Date", value: dateY, nowrap: true },
    ];
    const cfg = {
      icon: txIconHTML(t, 41, "details"),
      title: t.type,
      amount: amt,
      positive: false,
      success: t.status === "Successful",
      onClose: null,
    };
    const mmdd = (x) => `${p2(x.getMonth() + 1)}-${p2(x.getDate())} ${hms(x)}`;
    const pm = t.paymentMethod || "OWealth";
    const netName = (window.NETWORKS && (window.NETWORKS.find((n) => n.id === t.network) || {}).name) || "";
    const recip = t.recipient || (t.bank && t.recipientAccount ? `${t.recipientName || ""}<br/>${t.bank} | ${t.recipientAccount}` : t.recipientName || String(t.type).replace(/^transfer to\s*/i, ""));

    if (k === "transfer") {
      cfg.timeline = [mmdd(d), mmdd(d), mmdd(new Date(d.getTime() + 14000))];
      cfg.rows = [
        { label: "Recipient Details", value: recip, breakAll: false },
        { label: "Transaction No.", value: txNo, copy: true, breakAll: true },
        { label: "Payment Method", value: "OWealth", chevron: true },
        { label: "Transaction Date", value: dateY, nowrap: true },
        { label: "Session ID", value: sess, copy: true, breakAll: true },
      ];
      cfg.bar = true;
    } else if (k === "spendsave") {
      cfg.rows = [{ label: "Debited from", value: "OWealth", chevron: true }, ...base, { label: "Remark", value: "You activated Spend &amp; Save, which deducts funds from your account every time you spend or transfer, based on the percentage you set." }];
      cfg.link = "View Spend &amp; Save";
    } else if (k === "bonus") {
      cfg.rows = [{ label: "Credited to", value: "Cashback", chevron: true }, ...base];
      cfg.link = "View Cashback Details";
    } else if (k === "interest") {
      const ss = /spend/i.test(t.type);
      cfg.rows = [{ label: "Credited to", value: ss ? "Spend &amp; Save" : "OWealth", chevron: true }, ...base];
      cfg.link = ss ? "View Spend &amp; Save" : "View OWealth";
    } else if (k === "credit") {
      cfg.rows = [{ label: "Credited to", value: "OWealth", chevron: true }, ...base];
      cfg.bar = true;
    } else if (k === "telco") {
      cfg.rows = [
        ...(netName ? [{ label: "Network", value: netName }] : []),
        ...(t.phone ? [{ label: "Recipient Mobile", value: t.phone }] : []),
        ...(t.plan ? [{ label: "Data Plan", value: t.plan }] : []),
        { label: "Payment Method", value: pm, chevron: true },
        ...base,
      ];
      cfg.bar = true;
    } else {
      cfg.rows = [{ label: "Payment Method", value: pm, chevron: true }, ...base];
      cfg.bar = true;
    }
    cfg.positive = positive && (k === "interest" || k === "bonus" || k === "credit");
    cfg.shareArgs = {
      amount: String(t.amount),
      success: cfg.success,
      date: dateY,
      title: t.type,
      details: k === "transfer"
        ? [{ label: "Recipient Details", value: recip }, { label: "Transaction No.", value: txNo }, { label: "Session ID", value: sess }]
        : [{ label: "Transaction Type", value: t.type }, { label: "Transaction No.", value: txNo }],
    };
    return cfg;
  };

  // Called by the old receipt entry point (transfers, purchases, withdrawals)
  window.txShowDetailsFromReceipt = function (a) {
    const d = a.date ? toDate(a.date) : new Date();
    const title = a.title || (a.recipientName ? `Transfer to ${a.recipientName}` : "Transaction");
    const tracker = a.variant === "tracker";
    const k = kindOf(title);
    const rows = (a.details || []).map((x) => {
      const v = String(x.value);
      const isNo = /^(Transaction No\.|Session ID)$/.test(x.label);
      return {
        label: x.label,
        value: /^Transaction Date$/.test(x.label) ? fmtTxnDate(toDate(v), true) : v,
        nowrap: /^Transaction Date$/.test(x.label),
        copy: isNo,
        breakAll: isNo,
        chevron: /^Payment Method$/.test(x.label),
      };
    });
    let icon;
    if (tracker) {
      icon = a.recipientIcon
        ? `<div style="width:41px;height:41px;border-radius:50%;background:#fff;overflow:hidden;display:flex;align-items:center;justify-content:center;border:1px solid #eee;"><img src="${a.recipientIcon}" style="width:100%;height:100%;object-fit:contain;padding:3px;" onerror="this.style.display='none'"/></div>`
        : txIconHTML({ type: title, bank: (a.details || []).some((x) => /OPay Transfer/.test(String(x.value))) ? "OPay" : "", recipient: (rows.find((r) => r.label === "Recipient Details") || {}).value }, 41, "details");
    } else icon = txIconHTML({ type: title }, 41, "details");
    const mmdd = (x) => `${p2(x.getMonth() + 1)}-${p2(x.getDate())} ${hms(x)}`;
    window.showTransactionDetails({
      icon,
      title,
      amount: num(a.amount),
      positive: String(a.amount).trim().startsWith("+"),
      success: a.success !== false,
      timeline: tracker ? [mmdd(d), mmdd(d), mmdd(new Date(d.getTime() + 14000))] : null,
      rows,
      bar: !(k === "spendsave" || k === "bonus" || k === "interest"),
      onClose: a.onClose,
      shareArgs: { amount: a.amount, success: a.success !== false, date: fmtTxnDate(d, true), details: a.details || [], title },
    });
  };

  function senderDetails() {
    try {
      const b = Stores.balance.get();
      const acct = String(b.accountNumber || "");
      const masked = acct.length >= 10 ? acct.slice(-10, -7) + "****" + acct.slice(-3) : acct;
      return `${String(b.accountName || "").toUpperCase()}<br/>OPay | ${masked}`;
    } catch (e) { return ""; }
  }

  // ---- Share Receipt (ticket) ----
  window.txShowShare = function (a) {
    const ok = a.success !== false;
    const d = a.date ? toDate(a.date) : new Date();
    const dateStr = /^[A-Z][a-z]{2} \d+(st|nd|rd|th), \d{4} /.test(String(a.date)) ? a.date : fmtTxnDate(d, true);
    let rows = (a.details || []).filter((r) => !/^(Payment Method|Transaction Date|Transaction Type|Status)$/.test(r.label) || !(a.details || []).some((x) => /^Recipient Details$/.test(x.label)));
    rows = rows.filter((r) => !/^(Payment Method|Transaction Date)$/.test(r.label));
    if (rows.some((r) => r.label === "Recipient Details") && !rows.some((r) => r.label === "Sender Details")) {
      const i = rows.findIndex((r) => r.label === "Recipient Details");
      rows.splice(i + 1, 0, { label: "Sender Details", value: senderDetails() });
    }
    const ov = document.createElement("div");
    ov.className = "overlay";
    ov.style.cssText = "position:fixed;top:0;bottom:0;left:0;right:0;max-width:var(--app-width,430px);margin:0 auto;background:#f5f6f8;z-index:1100;display:flex;flex-direction:column;";
    const wm = Array.from({ length: 9 }).map((_, r) => `<div style="display:flex;white-space:nowrap;margin-left:${r % 2 ? "-4rem" : "-2rem"};">${Array.from({ length: 6 }).map(() => `<span style="display:inline-flex;align-items:center;gap:2px;min-width:6rem;justify-content:center;padding:1.2rem 0.75rem;font-weight:800;font-size:15px;color:#9aa0a6;"><img src="./assets/opay-logo.png" style="width:14px;height:14px;opacity:.9;" alt=""/>Pay</span>`).join("")}</div>`).join("");
    const rowHtml = rows.map((r) => {
      const lines = String(r.value).split("<br/>");
      const multi = /^(Recipient Details|Sender Details)$/.test(r.label) && lines.length > 1;
      const isNo = /^(Transaction No\.|Session ID)$/.test(r.label);
      return `<div style="display:flex;justify-content:space-between;gap:12px;margin-top:22px;">
        <span style="font-size:14px;color:#8c9097;flex-shrink:0;line-height:20px;">${r.label}</span>
        <span style="text-align:right;font-size:15px;color:#222;line-height:18.5px;${isNo ? "word-break:break-all;" : ""}">${multi ? `<b style="font-weight:800;white-space:nowrap;font-size:14px;letter-spacing:-.3px;">${lines[0]}</b><br/>${lines.slice(1).join("<br/>")}` : lines.join("<br/>")}</span>
      </div>`;
    }).join("");
    const notch = (pos) => `<div style="position:absolute;left:0;right:0;${pos}:0;height:5px;background:radial-gradient(circle at 50% ${pos === "top" ? "0" : "100%"},#f5f6f8 0 4.2px,transparent 4.6px) repeat-x;background-size:13px 5px;z-index:3;"></div>`;
    ov.innerHTML = `
      <header style="background:#fff;display:flex;align-items:center;gap:16px;height:52px;padding:0 20px;flex-shrink:0;">
        <button id="share-back" style="background:none;border:none;color:#222;padding:0;line-height:0;">${Icon("chevron-left", { size: 22 })}</button>
        <h1 style="font-size:17px;font-weight:400;color:#555;margin:0;">Share Receipt</h1>
      </header>
      <div style="flex:1;overflow-y:auto;padding:12px 16px 24px;">
        <div id="receipt-capture" style="position:relative;background:#fff;border-radius:14px;overflow:hidden;padding:36px 16.5px 22px;">
          ${notch("top")}${notch("bottom")}
          <div style="position:absolute;top:-10%;left:-10%;width:130%;height:130%;opacity:.07;pointer-events:none;transform:rotate(-28deg);z-index:0;">${wm}</div>
          <div style="position:relative;z-index:2;">
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <div style="display:flex;align-items:center;gap:3px;"><img src="./assets/opay-logo.png" alt="" style="width:26px;height:26px;object-fit:contain;"/><span style="font-size:28px;font-weight:900;color:#1c1d4f;letter-spacing:-.02em;">Pay</span></div>
              <span style="font-size:17px;color:#222;">Transaction Receipt</span>
            </div>
            <div style="text-align:center;margin-top:20px;">
              <div style="font-size:24px;font-weight:800;color:${ok ? G : "#dc2626"};line-height:32px;">₦${money2(num(a.amount))}</div>
              <div style="font-size:18px;color:#222;margin-top:8px;line-height:24px;">${ok ? "Successful" : "Failed"}</div>
              <div style="font-size:11px;color:#9aa0a6;margin-top:6px;">${dateStr}</div>
            </div>
            <div style="border-top:1px solid #d9dbe0;margin-top:14px;"></div>
            ${rowHtml}
            <div style="border-top:1px dashed #e5e7eb;margin:22px 22px 0;"></div>
            <div style="font-size:14px;color:#9aa0a6;line-height:14px;margin-top:18px;">Enjoy a better life with OPay. Get free transfers, withdrawals, bill payments, instant loans, and good annual interest On your savings. OPay is licensed by the Central Bank of Nigeria and insured by the NDIC.</div>
          </div>
        </div>
      </div>
      <div style="background:#fff;display:flex;align-items:center;padding:12px 0 18px;flex-shrink:0;">
        <button id="share-as-image" style="flex:1;background:none;border:none;display:flex;align-items:center;justify-content:center;gap:12px;color:${G};font-size:16px;font-weight:500;">${svg(24, `<g stroke="${G}" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 9"/></g>`)}Share as image</button>
        <span style="width:1px;height:24px;background:#e5e7eb;"></span>
        <button id="share-as-pdf" style="flex:1;background:none;border:none;display:flex;align-items:center;justify-content:center;gap:12px;color:${G};font-size:16px;font-weight:500;">${svg(24, `<g stroke="${G}" stroke-width="1.8"><path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><rect x="7" y="14" width="10" height="7" rx="1" fill="#fff"/></g>`)}Share as PDF</button>
      </div>`;
    document.body.appendChild(ov);
    ov.querySelector("#share-back").addEventListener("click", () => ov.remove());
    ov.querySelector("#share-as-image").addEventListener("click", () => window.downloadReceiptAsImage && downloadReceiptAsImage(ov.querySelector("#receipt-capture")));
    ov.querySelector("#share-as-pdf").addEventListener("click", () => window.printReceiptAsPdf && printReceiptAsPdf(ov.querySelector("#receipt-capture")));
  };
})();
