function renderTransactionHistoryPage(container) {
  let openFilter = ""; // "" | "type" | "status"
  let statusFilter = "All Status";
  let typeFilter = "All Categories";
  const statusOptions = ["All Status", "Successful", "Pending", "Failed", "To be paid", "Reversed"];
  const typeOptions = ["All Categories", "Transfer to", "Airtime", "Data", "Betting", "TV", "Bank Transfer", "Withdrawal", "Interest", "Bonus", "Spend & Save"];

  const parseAmount = (s) => parseFloat(String(s).replace(/[₦,+]/g, "")) || 0;
  const money2 = (n) => Number(Math.abs(n)).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const monthLabel = (d) => d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  const tri = (c) => `<span style="display:inline-block;width:0;height:0;border-left:4.5px solid transparent;border-right:4.5px solid transparent;border-top:6px solid ${c};"></span>`;

  function render() {
    Stores.transaction.accrueInterest();
    const { primaryColor } = Stores.customization.get();
    const { transactions: all } = Stores.transaction.get();
    const transactions = all
      .filter((t) => {
        const statusOk = statusFilter === "All Status" || t.status === statusFilter;
        const typeOk = typeFilter === "All Categories" || typeFilter === "Transfer to" ? true : t.type.toLowerCase().includes(typeFilter.toLowerCase());
        return statusOk && typeOk;
      })
      .map((t) => ({ t, d: txToDate(t) }))
      .sort((a, b) => b.d - a.d);

    const map = new Map();
    for (const { t, d } of transactions) {
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      if (!map.has(key)) map.set(key, { date: d, items: [], in: 0, out: 0 });
      const g = map.get(key);
      g.items.push(t);
      const amt = parseAmount(t.amount);
      if (String(t.amount).trim().startsWith("-")) g.out += amt;
      else if (String(t.amount).trim().startsWith("+")) g.in += amt;
    }
    const grouped = Array.from(map.values()).sort((a, b) => b.date - a.date);

    const pill = (id, label, open) => `<button id="${id}" style="flex:1;height:32.5px;border-radius:8px;border:none;background:${open ? primaryColor + "17" : "#f3f4f6"};color:${open ? primaryColor : "#666"};display:flex;align-items:center;justify-content:center;gap:12px;font-size:16px;font-family:inherit;">${label}${tri(open ? primaryColor : "#555")}</button>`;
    const optPanel = (attr, opts, cur) => `<div style="background:#fff;padding:4px 16.5px 14px;margin-top:-1px;"><div style="display:flex;flex-wrap:wrap;gap:10px;">${opts.map((opt) => `<button ${attr}="${opt}" style="padding:7px 14px;border-radius:9999px;font-size:13px;font-weight:600;border:none;background:${cur === opt ? primaryColor + "17" : "#f3f4f6"};color:${cur === opt ? primaryColor : "#374151"};">${opt}</button>`).join("")}</div></div>`;

    container.innerHTML = `
    <div style="min-height:100vh;background:#f5f6f8;padding-bottom:32px;">
      <header style="position:sticky;top:0;z-index:30;background:#fff;display:flex;align-items:center;justify-content:space-between;height:52px;padding:0 16px 0 20px;">
        <div style="display:flex;align-items:center;gap:16px;">
          <button data-nav-back style="background:none;border:none;color:#222;padding:0;line-height:0;">${Icon("chevron-left", { size: 22 })}</button>
          <h1 style="font-size:17px;font-weight:400;color:#555;margin:0;">Transactions</h1>
        </div>
        <button id="download-btn" style="background:none;border:none;color:${primaryColor};font-weight:500;font-size:17px;padding:0;">Download</button>
      </header>
      <div style="background:#fff;display:flex;gap:12.5px;padding:0 16.5px 12px;">
        ${pill("filter-type-btn", typeFilter, openFilter === "type")}
        ${pill("filter-status-btn", statusFilter, openFilter === "status")}
      </div>
      ${openFilter === "type" ? optPanel("data-type-opt", typeOptions, typeFilter) : ""}
      ${openFilter === "status" ? optPanel("data-status-opt", statusOptions, statusFilter) : ""}

      <div style="padding:13px 16.5px 0;">
        ${grouped.length === 0
          ? `<div style="background:#fff;border-radius:14px;padding:32px;text-align:center;"><p style="color:#6b7280;margin:0 0 12px;">No transaction history</p><button id="goto-dashboard" style="font-size:14px;padding:8px 16px;border-radius:9999px;color:#fff;border:none;background:${primaryColor};">Go to Dashboard</button></div>`
          : grouped.map((g) => `
        <section style="background:#fff;border-radius:14px;padding:14px 13px 4px;margin-bottom:13px;">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;">
            <div>
              <div style="display:flex;align-items:center;gap:7px;font-size:20px;font-weight:700;color:#111;line-height:28px;">${monthLabel(g.date)}${tri("#333")}</div>
              <div style="display:flex;gap:16px;margin-top:5px;font-size:15px;color:#8c9097;line-height:20px;">
                <span>In: <span style="color:#333;">₦${money2(g.in)}</span></span>
                <span>Out: <span style="color:#333;">₦${money2(g.out)}</span></span>
              </div>
            </div>
            <button style="height:26.5px;padding:0 13px;border-radius:9999px;border:none;background:${primaryColor};color:#fff;font-size:16px;font-weight:500;margin-top:3px;">Analysis</button>
          </div>
          <div style="border-top:1px solid #eee;margin-top:12px;">
            ${g.items.map((t) => {
              const neg = String(t.amount).trim().startsWith("-");
              const pos = String(t.amount).trim().startsWith("+");
              const amtTxt = `${neg ? "-" : pos ? "+" : ""}₦${money2(parseAmount(t.amount))}`;
              const ok = t.status === "Successful";
              return `
            <button data-tx="${t.id}" style="width:100%;height:66px;display:flex;align-items:center;gap:8px;background:none;border:none;padding:0;text-align:left;font-family:inherit;">
              ${txIconHTML(t, 33, "list")}
              <div style="flex:1;min-width:0;">
                <div style="font-size:15px;color:#222;line-height:24px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${t.type}</div>
                <div style="font-size:14.5px;color:#8c9097;line-height:24px;white-space:nowrap;">${t.date}</div>
              </div>
              <div style="flex-shrink:0;text-align:right;">
                <div style="font-size:17px;font-weight:700;line-height:24px;color:${pos ? primaryColor : "#222"};">${amtTxt}</div>
                <div style="line-height:24px;"><span style="display:inline-block;font-size:13px;line-height:17px;padding:0 4px;border-radius:3px;color:${ok ? primaryColor : t.status === "Failed" ? "#dc2626" : "#d97706"};background:${ok ? "#e6f6ee" : t.status === "Failed" ? "#fee2e2" : "#fef3c7"};">${t.status}</span></div>
              </div>
            </button>`;
            }).join("")}
          </div>
        </section>`).join("")}
      </div>
    </div>`;

    const backBtn = container.querySelector("[data-nav-back]");
    if (backBtn) backBtn.addEventListener("click", () => navigate("/dashboard"));
    container.querySelector("#download-btn").addEventListener("click", handleDownload);
    container.querySelector("#filter-type-btn").addEventListener("click", () => { openFilter = openFilter === "type" ? "" : "type"; render(); });
    container.querySelector("#filter-status-btn").addEventListener("click", () => { openFilter = openFilter === "status" ? "" : "status"; render(); });
    container.querySelectorAll("[data-type-opt]").forEach((b) => b.addEventListener("click", () => { typeFilter = b.dataset.typeOpt; openFilter = ""; render(); }));
    container.querySelectorAll("[data-status-opt]").forEach((b) => b.addEventListener("click", () => { statusFilter = b.dataset.statusOpt; openFilter = ""; render(); }));
    const gd = container.querySelector("#goto-dashboard");
    if (gd) gd.addEventListener("click", () => navigate("/dashboard"));
    container.querySelectorAll("[data-tx]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const t = all.find((x) => x.id === btn.dataset.tx);
        if (t) showTransactionDetails(txDetailsConfig(t));
      })
    );
  }

  function handleDownload() {
    const { transactions } = Stores.transaction.get();
    if (transactions.length === 0) {
      toast.error("No transactions to download");
      return;
    }
    const rows = [["Date", "Type", "Amount", "Status"], ...transactions.map((t) => [t.date, t.type, t.amount, t.status])];
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Downloaded transactions.csv");
  }

  render();
}

window.renderTransactionHistoryPage = renderTransactionHistoryPage;
