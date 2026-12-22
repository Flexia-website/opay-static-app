function renderDataPage(container) {
  const durationTabs = [
    { id: "hot", name: "Hot" },
    { id: "night", name: "Extra Night" },
    { id: "daily", name: "Daily" },
    { id: "weekly_monthly", name: "Weekly" },
    { id: "monthly", name: "Monthly" },
  ];
  
  const networkDataPlans = {
    mtn: {
      hot: [
        { id: "mtn_hot_1", size: "1GB", validity: "1 Day", price: 500, cashback: 10, description: "1GB+1.5mins" },
        { id: "mtn_hot_2", size: "2.5GB", validity: "1 Day", price: 750, cashback: 15, description: "" },
        { id: "mtn_hot_3", size: "500MB", validity: "1 Day", price: 350, cashback: 7, description: "" },
        { id: "mtn_hot_4", size: "2.5GB", validity: "2 Days", price: 900, cashback: 18, description: "" },
        { id: "mtn_hot_5", size: "500M", validity: "7 Days", price: 500, cashback: 10, description: "" },
        { id: "mtn_hot_6", size: "1GB", validity: "7 Days", price: 800, cashback: 16, description: "" },
        { id: "mtn_hot_7", size: "3.5GB", validity: "7 Days", price: 1500, cashback: 30, description: "" },
        { id: "mtn_hot_8", size: "7GB", validity: "30 Days", price: 3500, cashback: 35, description: "Extra Night ..." },
      ],
      night: [
        { id: "mtn_night_1", size: "1GB", validity: "11PM-6AM", price: 164, description: "" },
        { id: "mtn_night_2", size: "2GB", validity: "11PM-6AM", price: 294, description: "" },
      ],
      daily: [
        { id: "mtn_social_1", size: "250MB", validity: "1 Day", price: 89, description: "" },
        { id: "mtn_social_2", size: "500MB", validity: "1 Day", price: 142, description: "" },
      ],
      weekly_monthly: [
        { id: "mtn_weekly_1", size: "3.5GB", validity: "7 Days", price: 615, description: "" },
        { id: "mtn_weekly_2", size: "10GB", validity: "30 Days", price: 1825, description: "Best Value" },
      ],
      mega: [
        { id: "mtn_mega_1", size: "20GB", validity: "30 Days", price: 3650, description: "Mega Pack" },
        { id: "mtn_mega_2", size: "50GB", validity: "30 Days", price: 8550, description: "" },
      ]
    },
    airtel: {
      hot: [
        { id: "airtel_hot_1", size: "500MB", validity: "1 Day", price: 119, description: "" },
        { id: "airtel_hot_2", size: "1GB", validity: "3 Days", price: 225, description: "" },
        { id: "airtel_hot_3", size: "2GB", validity: "7 Days", price: 410, description: "" },
      ],
      night: [
        { id: "airtel_night_1", size: "1GB", validity: "12AM-5AM", price: 155, description: "" },
        { id: "airtel_night_2", size: "2GB", validity: "12AM-5AM", price: 280, description: "" },
      ],
      daily: [
        { id: "airtel_social_1", size: "300MB", validity: "1 Day", price: 95, description: "" },
        { id: "airtel_social_2", size: "600MB", validity: "1 Day", price: 155, description: "" },
      ],
      weekly_monthly: [
        { id: "airtel_weekly_1", size: "3GB", validity: "7 Days", price: 580, description: "" },
        { id: "airtel_weekly_2", size: "10GB", validity: "30 Days", price: 1650, description: "" },
      ],
      mega: [
        { id: "airtel_mega_1", size: "20GB", validity: "30 Days", price: 3300, description: "" },
        { id: "airtel_mega_2", size: "40GB", validity: "30 Days", price: 6600, description: "" },
      ]
    },
    glo: {
      hot: [
        { id: "glo_hot_1", size: "500MB", validity: "1 Day", price: 109, description: "" },
        { id: "glo_hot_2", size: "1.5GB", validity: "3 Days", price: 215, description: "" },
        { id: "glo_hot_3", size: "2.5GB", validity: "7 Days", price: 390, description: "" },
      ],
      night: [
        { id: "glo_night_1", size: "1.5GB", validity: "11:30PM-4:30AM", price: 145, description: "" },
        { id: "glo_night_2", size: "3GB", validity: "11:30PM-4:30AM", price: 260, description: "" },
      ],
      daily: [
        { id: "glo_social_1", size: "400MB", validity: "1 Day", price: 85, description: "" },
        { id: "glo_social_2", size: "750MB", validity: "1 Day", price: 145, description: "" },
      ],
      weekly_monthly: [
        { id: "glo_weekly_1", size: "4GB", validity: "7 Days", price: 560, description: "" },
        { id: "glo_weekly_2", size: "12GB", validity: "30 Days", price: 1600, description: "" },
      ],
      mega: [
        { id: "glo_mega_1", size: "25GB", validity: "30 Days", price: 3200, description: "" },
        { id: "glo_mega_2", size: "60GB", validity: "30 Days", price: 7500, description: "" },
      ]
    },
    "9mobile": {
      hot: [
        { id: "9mobile_hot_1", size: "500MB", validity: "1 Day", price: 114, description: "" },
        { id: "9mobile_hot_2", size: "1GB", validity: "3 Days", price: 220, description: "" },
        { id: "9mobile_hot_3", size: "2GB", validity: "7 Days", price: 400, description: "" },
      ],
      night: [
        { id: "9mobile_night_1", size: "1GB", validity: "12AM-5AM", price: 150, description: "" },
        { id: "9mobile_night_2", size: "1.5GB", validity: "12AM-5AM", price: 225, description: "" },
      ],
      daily: [
        { id: "9mobile_social_1", size: "350MB", validity: "1 Day", price: 90, description: "" },
        { id: "9mobile_social_2", size: "650MB", validity: "1 Day", price: 150, description: "" },
      ],
      weekly_monthly: [
        { id: "9mobile_weekly_1", size: "3.5GB", validity: "7 Days", price: 570, description: "" },
        { id: "9mobile_weekly_2", size: "10GB", validity: "30 Days", price: 1700, description: "" },
      ],
      mega: [
        { id: "9mobile_mega_1", size: "22GB", validity: "30 Days", price: 3400, description: "" },
        { id: "9mobile_mega_2", size: "55GB", validity: "30 Days", price: 8000, description: "" },
      ]
    }
  };

  // Map our stored categories onto the tabs shown in the reference UI.
  const tabToCategory = {
    hot: "hot",
    night: "night",
    daily: "daily",
    weekly_monthly: "weekly_monthly",
    monthly: "mega",
  };

  let selectedNetwork = "mtn";
  let showNetworkPicker = false;
  let phoneNumber = "0816 0881 049";
  let activeTab = "hot";
  let selectedPlan = "";
  let useCashbackForPayment = false;

  function getAvailablePlans(network, category) {
    const plans = networkDataPlans[network] || {};
    return plans[category] || [];
  }

  const top = createTopSection({
    container,
    set: "data",
    title: "Mobile Data",
    getNetwork: () => selectedNetwork,
    setNetwork: (id) => { selectedNetwork = id; selectedPlan = ""; },
    getPhone: () => phoneNumber,
    setPhone: (v) => { phoneNumber = v; },
    rerender: () => render(),
  });

  const gridIcons = (p) => `<div style="display:flex;align-items:center;gap:16px;">
    <svg width="18" height="18" viewBox="0 0 18 18" fill="${p}"><rect x="0" y="0" width="5" height="5" rx="1.3"/><rect x="6.5" y="0" width="5" height="5" rx="1.3"/><rect x="13" y="0" width="5" height="5" rx="1.3"/><rect x="0" y="6.5" width="5" height="5" rx="1.3"/><rect x="6.5" y="6.5" width="5" height="5" rx="1.3"/><rect x="13" y="6.5" width="5" height="5" rx="1.3"/><rect x="0" y="13" width="5" height="5" rx="1.3"/><rect x="6.5" y="13" width="5" height="5" rx="1.3"/><rect x="13" y="13" width="5" height="5" rx="1.3"/></svg>
    <svg width="18" height="18" viewBox="0 0 18 18" fill="#d9dbe0"><rect x="0" y="0" width="8" height="8" rx="2"/><rect x="10" y="0" width="8" height="8" rx="2"/><rect x="0" y="10" width="8" height="8" rx="2"/><rect x="10" y="10" width="8" height="8" rx="2"/></svg></div>`;

  function render() {
    const { primaryColor } = Stores.customization.get();
    const category = tabToCategory[activeTab];
    const availablePlans = getAvailablePlans(selectedNetwork, category);
    const chosenPlan = availablePlans.find((p) => p.id === selectedPlan);

    container.innerHTML = `
    <div style="min-height:100vh;background:#f5f6f8;padding-bottom:2rem;">
      ${top.html()}
      <div style="padding:0 16px;">
        <div style="position:relative;height:50px;margin-top:16px;border-radius:12px 12px 0 0;background:linear-gradient(120deg,#22d3a5,#12b886);overflow:hidden;">
          <div style="position:absolute;top:5px;left:0;right:0;text-align:center;color:#fff;font-size:11px;font-weight:500;">Top-up your Data anytime, anywhere</div>
          <div style="position:absolute;left:20px;top:21px;color:#fff;font-weight:800;font-size:16px;">Simply Dial</div>
          <div style="position:absolute;left:108px;top:22px;width:198px;height:34px;border-radius:10px;background:linear-gradient(90deg,#3b2fa6,#1b1464);text-align:center;line-height:26px;white-space:nowrap;"><b style="color:#fff;font-size:17px;font-weight:800;">*955*4*</b> <span style="color:#c4f5dc;font-size:14px;font-weight:700;">mobile no#</span></div>
          <div style="position:absolute;right:8px;top:2px;color:#ffe14d;font-size:16px;">✸</div>
        </div>
        <div style="position:relative;background:#fff;border-radius:16px;margin-top:-12px;padding:18px 14px 16px;">
          <div style="display:flex;align-items:center;justify-content:space-between;height:24px;padding:0 2px;">
            <h3 style="font-size:17px;font-weight:600;margin:0;color:#4b5563;">Data Plans</h3>
            ${gridIcons(primaryColor)}
          </div>
          <div class="ts-tabs" style="display:flex;gap:20px;margin:6px 0 0;overflow-x:auto;padding:0 2px;">
            ${durationTabs.map((t) => {
              const on = activeTab === t.id;
              return `<button data-tab="${t.id}" style="background:none;border:none;padding:8px 0 0;white-space:nowrap;display:flex;flex-direction:column;align-items:center;font-size:${on ? 17 : 15}px;font-weight:${on ? 800 : 500};color:${on ? primaryColor : "#9ca3af"};line-height:20px;">${on ? t.name.toUpperCase() : t.name}<span style="display:block;width:20px;height:3px;border-radius:2px;margin-top:9px;background:${on ? primaryColor : "transparent"};"></span></button>`;
            }).join("")}
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:18px;">
            ${availablePlans.map((p) => {
              const isSelected = selectedPlan === p.id;
              const m = String(p.size).match(/^([\d.]+)(.*)$/);
              const num = m ? m[1] : p.size;
              const unit = m ? m[2] : "";
              const cb = (p.cashback != null ? p.cashback : p.price * 0.02).toFixed(2);
              return `
            <button data-plan="${p.id}" style="position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:131px;padding:8px 4px ${p.description ? "28px" : "8px"};border-radius:8px;overflow:hidden;background:${isSelected ? primaryColor + "14" : "#f5f6f8"};border:1.5px solid ${isSelected ? primaryColor : "transparent"};text-align:center;">
              <div style="font-size:22px;font-weight:700;color:#111;line-height:26px;">${num}<span style="font-size:13px;font-weight:700;">${unit}</span></div>
              <div style="font-size:14px;color:#666;line-height:20px;margin-top:4px;">${p.validity}</div>
              <div style="font-size:14px;color:#555;font-weight:500;line-height:20px;margin-top:4px;">₦${p.price.toLocaleString()}</div>
              <div style="font-size:12px;color:#16a34a;font-weight:600;line-height:18px;margin-top:4px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">₦${cb} Cashback</div>
              ${p.description ? `<div style="position:absolute;left:0;right:0;bottom:0;height:20px;background:#fdf3d8;color:#f5a623;font-size:12px;font-weight:500;display:flex;align-items:center;justify-content:center;gap:3px;white-space:nowrap;overflow:hidden;">${p.description}<span style="width:12px;height:12px;border-radius:50%;background:#f5a623;color:#fff;font-size:9px;font-weight:800;line-height:12px;flex-shrink:0;">i</span></div>` : ""}
            </button>`;
            }).join("")}
          </div>
          ${availablePlans.length === 0 ? `<p style="text-align:center;color:#9ca3af;font-size:0.875rem;padding:2rem 0;">No plans in this category yet.</p>` : ""}
          ${selectedPlan ? `<div style="margin-top:18px;"><button id="buy-btn" style="width:100%;color:white;padding:0.875rem;border-radius:9999px;font-weight:700;border:none;background:${primaryColor};font-size:0.9375rem;">Buy ${chosenPlan.size} for ₦${chosenPlan.price.toLocaleString()}</button></div>` : ""}
        </div>
        <div style="background:#fff;border-radius:16px;margin-top:12px;padding:18px 16px;">
          <h3 style="font-size:17px;font-weight:700;margin:0 0 10px;color:#111;">Mobile Data Service</h3>
          <span style="font-size:14px;color:#6b7280;">USSD enquiry, auto-renewal, and more coming soon.</span>
        </div>
      </div>
    </div>`;

    bindPageHeader(container, "/dashboard");
    top.bind();

    container.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => { activeTab = btn.dataset.tab; selectedPlan = ""; render(); });
    });
    container.querySelectorAll("[data-plan]").forEach((btn) => {
      btn.addEventListener("click", () => { selectedPlan = selectedPlan === btn.dataset.plan ? "" : btn.dataset.plan; render(); });
    });
    const historyBtn = container.querySelector("#history-btn");
    if (historyBtn) historyBtn.addEventListener("click", () => navigate("/transaction-history"));
    const buyBtn = container.querySelector("#buy-btn");
    if (buyBtn) buyBtn.addEventListener("click", () => handleBuy(chosenPlan));
  }

  function handleBuy(plan) {
    if (!plan) return;
    const { totalCashback } = Stores.cashback.get();
    const cashbackToUse = useCashbackForPayment ? Math.min(totalCashback, plan.price) : 0;
    const remainingAmount = plan.price - cashbackToUse;
    const { balance } = Stores.balance.get();
    if (balance < remainingAmount) {
      toast.error("Insufficient balance");
      return;
    }
    
    // Show confirmation modal first
    showConfirmationModal({
      title: "Confirm Data Purchase",
      amount: plan.price.toLocaleString(),
      details: [
        { label: "Network", value: selectedNetwork.toUpperCase() },
        { label: "Phone Number", value: phoneNumber },
        { label: "Data Plan", value: plan.size },
        { label: "Price", value: `₦${plan.price.toLocaleString()}` },
        ...(cashbackToUse > 0 ? [{ label: "Cashback to Use", value: `₦${formatMoney(cashbackToUse.toFixed(2))}` }] : []),
        { label: "From Balance", value: `₦${formatMoney(remainingAmount.toFixed(2))}` },
      ],
      onConfirm: () => {
        showPinModal({
          amount: plan.price.toLocaleString(),
          recipientLabel: phoneNumber,
          onConfirm: () => {
        const cashbackEarned = plan.price * 0.005;
        window.RecentNumbers.add(phoneNumber, selectedNetwork);
        if (cashbackToUse > 0) Stores.cashback.useCashback(cashbackToUse);
        Stores.balance.set({ balance: Stores.balance.get().balance - remainingAmount });
        Stores.cashback.addCashback(cashbackEarned);

        const rec = Stores.transaction.addTransaction({
          type: "Mobile data",
          amount: `-₦${plan.price.toLocaleString()}`,
          status: "Successful",
          network: selectedNetwork,
          phone: phoneNumber,
          plan: plan.size,
          icon: "smartphone",
        });
        const transId = rec.txNo;
        
        showTransactionReceipt({
          title: "Mobile data",
          amount: `-₦${formatMoney(plan.price)}`,
          success: true,
          date: window.fmtTxnDate(new Date(rec.ts), true),
          details: [
            { label: "Recipient Mobile", value: phoneNumber },
            { label: "Transaction Type", value: "Data" },
            { label: "Data Plan", value: plan.size },
            { label: "Transaction No.", value: transId },
            { label: "Payment Method", value: "OWealth" },
            { label: "Cashback Earned", value: `+₦${formatMoney(cashbackEarned.toFixed(2))}` },
          ],
          variant: "badge",
          footerText: "Enjoy a better life with OPay. Get free transfers, withdrawals, bill payments, instant loans, and good annual interest on your savings. OPay is licensed by the Central Bank of Nigeria and insured by the NDIC.",
          onClose: () => navigate("/dashboard")
        });
        
        Stores.transaction.addTransaction({ type: "Bonus from Data Purchase", amount: `+₦${formatMoney(cashbackEarned.toFixed(2))}`, status: "Successful", icon: "wifi" });
        if (cashbackToUse > 0) {
          Stores.transaction.addTransaction({ type: "Cashback Used", amount: `-₦${formatMoney(cashbackToUse.toFixed(2))}`, status: "Successful", icon: "gift" });
        }
        },
        });
      },
    });
  }

  render();
}

window.renderDataPage = renderDataPage;
