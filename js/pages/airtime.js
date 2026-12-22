function renderAirtimePage(container) {
  const amounts = [
    { amount: "50", cashback: "0.35" },
    { amount: "100", cashback: "0.70" },
    { amount: "200", cashback: "1.40" },
    { amount: "500", cashback: "3.50" },
    { amount: "1,000", cashback: "7.00" },
    { amount: "2,000", cashback: "14.00" },
  ];

  let selectedNetwork = "mtn";
  let showNetworkPicker = false;
  let phoneNumber = "0816 0881 049";
  let amount = "";
  let selectedAmount = "";
  let useCashbackForPayment = false;

  const top = createTopSection({
    container,
    set: "airtime",
    title: "Airtime",
    getNetwork: () => selectedNetwork,
    setNetwork: (id) => { selectedNetwork = id; },
    getPhone: () => phoneNumber,
    setPhone: (v) => { phoneNumber = v; },
    rerender: () => render(),
  });

  function render() {
    const { primaryColor } = Stores.customization.get();
    const canSubmit = selectedNetwork && phoneNumber && amount && parseFloat(String(amount).replace(/,/g, "")) >= 50;

    container.innerHTML = `
    <div style="min-height:100vh;background:#f5f6f8;padding-bottom:2rem;">
      ${top.html()}
      <div style="padding:0 16px;">
        <div style="position:relative;height:50px;margin-top:16px;border-radius:12px 12px 0 0;background:linear-gradient(120deg,#22d3a5,#12b886);overflow:hidden;">
          <div style="position:absolute;left:19px;top:7px;color:#1b1464;font-size:11px;font-weight:500;">Low on Airtime?</div>
          <div style="position:absolute;left:19px;top:21px;color:#fff;font-weight:800;font-size:16px;">Simply Dial</div>
          <div style="position:absolute;left:127px;top:22px;width:166px;height:34px;border-radius:10px;background:linear-gradient(90deg,#3b2fa6,#1b1464);text-align:center;line-height:26px;white-space:nowrap;"><b style="color:#fff;font-size:17px;font-weight:800;">*955*3*</b><span style="color:#8cf0bf;font-size:14px;font-weight:700;">amount#</span></div>
          <div style="position:absolute;right:8px;top:2px;color:#ffe14d;font-size:18px;">✸</div>
        </div>
        <div style="position:relative;background:#fff;border-radius:16px;margin-top:-12px;padding:18px 10px 16px;">
          <h3 style="font-size:17px;font-weight:700;margin:0 0 10px 5px;line-height:24px;color:#111;">Top up</h3>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px 10px;">
            ${amounts.map((item) => {
              const sel = selectedAmount === item.amount;
              return `
            <button data-amount="${item.amount}" style="height:61px;padding:0;border-radius:8px;overflow:hidden;display:flex;flex-direction:column;background:${sel ? primaryColor + "14" : "#f5f6f8"};border:1.5px solid ${sel ? primaryColor : "transparent"};">
              <div style="background:#e6f6ee;color:#16a34a;font-size:11px;font-weight:700;height:17px;line-height:17px;text-align:center;width:100%;white-space:nowrap;">₦${item.cashback} Cashback</div>
              <div style="flex:1;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700;color:#111;width:100%;"><span style="font-size:17px;margin-right:1px;">₦</span>${item.amount}</div>
            </button>`;
            }).join("")}
          </div>
          <div style="display:flex;align-items:flex-end;margin-top:28px;">
            <div style="flex:1;min-width:0;display:flex;align-items:center;border-bottom:1px solid #ddd;padding-left:14px;height:44px;">
              <span style="font-size:20px;font-weight:700;color:#222;margin-right:4px;">₦</span>
              <input id="custom-amount" class="ts-amount" type="text" inputmode="numeric" pattern="[0-9]*" placeholder="50-500,000" value="${selectedAmount ? "" : amount}" style="flex:1;min-width:0;border:none;outline:none;background:transparent;font-size:22px;font-weight:600;color:#111;font-family:inherit;" />
            </div>
            <button id="buy-btn" style="margin-left:-2px;margin-bottom:6px;width:91px;height:33px;border-radius:9999px;border:none;color:#fff;font-size:18px;font-weight:600;background:${canSubmit ? primaryColor : "#b3ead3"};" ${canSubmit ? "" : "disabled"}>Pay</button>
          </div>
        </div>
        <div style="background:#fff;border-radius:16px;margin-top:12px;padding:18px 16px 8px;">
          <h3 style="font-size:19px;font-weight:700;margin:0 0 18px;color:#111;">More Events</h3>
          ${[
            { icon: `<span style="font-size:9px;font-weight:900;font-style:italic;color:#111;">iLOTBET</span>`, t: "Don’t Just Watch the World Cup", d: "Join the promo, stake on iLOTBet, and stand a chance to win a ₦150M house and more prizes" },
            { icon: `<span style="font-size:22px;">🏷️</span>`, t: "Super Voucher Package", d: "Claim 15 Discounts with ₦99 on any Bill" },
          ].map((e) => `
          <div style="display:flex;align-items:flex-start;gap:12px;margin-bottom:16px;">
            <div style="width:41px;height:41px;border-radius:10px;background:#f5f6f8;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${e.icon}</div>
            <div style="min-width:0;">
              <div style="font-size:15px;font-weight:700;color:#111;line-height:22px;">${e.t}</div>
              <div style="font-size:14px;color:#6b7280;line-height:20px;margin-top:2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${e.d}</div>
            </div>
          </div>`).join("")}
        </div>
      </div>
    </div>`;

    bindPageHeader(container, "/dashboard");
    top.bind();

    container.querySelectorAll("[data-amount]").forEach((btn) => {
      btn.addEventListener("click", () => { selectedAmount = btn.dataset.amount; amount = btn.dataset.amount; render(); });
    });
    const customAmount = container.querySelector("#custom-amount");
    customAmount.addEventListener("input", () => {
      amount = customAmount.value;
      selectedAmount = "";
      const buy = container.querySelector("#buy-btn");
      const ok = parseFloat(String(amount).replace(/,/g, "")) >= 50;
      buy.disabled = !ok;
      buy.style.background = ok ? primaryColor : "#b3ead3";
    });
    attachAmountKeypad(customAmount, { decimal: false });
    const historyBtn = container.querySelector("#history-btn");
    if (historyBtn) historyBtn.addEventListener("click", () => navigate("/transaction-history"));
    const buyBtn = container.querySelector("#buy-btn");
    buyBtn.addEventListener("click", () => { if (!buyBtn.disabled) handleBuy(); });
  }

  function handleBuy() {
    if (!selectedNetwork || !phoneNumber || !amount) {
      toast.error("Please fill in all fields");
      return;
    }
    const amountValue = parseFloat(amount.replace(/,/g, ""));
    const { totalCashback } = Stores.cashback.get();
    const cashbackToUse = useCashbackForPayment ? Math.min(totalCashback, amountValue) : 0;
    const remainingAmount = amountValue - cashbackToUse;
    const { balance } = Stores.balance.get();
    if (balance < remainingAmount) {
      toast.error("Insufficient balance");
      return;
    }
    
    // Show confirmation modal first
    showConfirmationModal({
      title: "Confirm Airtime Purchase",
      amount: amount,
      details: [
        { label: "Network", value: window.NETWORKS.find((n) => n.id === selectedNetwork)?.name || "" },
        { label: "Phone Number", value: phoneNumber },
        { label: "Amount", value: `₦${formatMoney(amount)}` },
        ...(cashbackToUse > 0 ? [{ label: "Cashback to Use", value: `₦${formatMoney(cashbackToUse.toFixed(2))}` }] : []),
        { label: "From Balance", value: `₦${formatMoney(remainingAmount.toFixed(2))}` },
      ],
      onConfirm: () => {
        showPinModal({
          amount,
          recipientLabel: phoneNumber,
          onConfirm: () => {
            const cashbackEarned = amountValue * 0.005;
            window.RecentNumbers.add(phoneNumber, selectedNetwork);
            if (cashbackToUse > 0) Stores.cashback.useCashback(cashbackToUse);
            Stores.balance.set({ balance: Stores.balance.get().balance - remainingAmount });
            Stores.cashback.addCashback(cashbackEarned);

            const now = new Date();
            const formattedDate = `${now.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} ${now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })}`;

            const rec = Stores.transaction.addTransaction({ type: "Airtime", amount: `-₦${formatMoney(amount)}`, status: "Successful", network: selectedNetwork, phone: phoneNumber, icon: "phone" });
            const transId = rec.txNo;
            Stores.transaction.addTransaction({ type: "Bonus from Airtime Purchase", amount: `+₦${formatMoney(cashbackEarned.toFixed(2))}`, status: "Successful", icon: "gift" });
            if (cashbackToUse > 0) {
              Stores.transaction.addTransaction({ type: "Cashback Used", amount: `-₦${formatMoney(cashbackToUse.toFixed(2))}`, status: "Successful", icon: "gift" });
            }

            toast.success(`Airtime purchase successful! Earned ₦${formatMoney(cashbackEarned.toFixed(2))} cashback.`);

            const networkName = window.NETWORKS.find((n) => n.id === selectedNetwork)?.name || "Airtime";
            showTransactionReceipt({
              amount: `₦${formatMoney(amount)}`,
              success: true,
              date: window.fmtTxnDate(new Date(rec.ts), true),
              details: [
                { label: "Network", value: networkName },
                { label: "Recipient Mobile", value: phoneNumber },
                { label: "Transaction Type", value: "Airtime" },
                { label: "Transaction No.", value: transId },
                { label: "Payment Method", value: "OWealth" },
                ...(cashbackToUse > 0 ? [{ label: "Cashback Used", value: `₦${formatMoney(cashbackToUse.toFixed(2))}` }] : []),
                { label: "Cashback Earned", value: `+₦${formatMoney(cashbackEarned.toFixed(2))}` },
              ],
              title: "Airtime",
              footerText:
                "Enjoy a better life with OPay. Get free transfers, withdrawals, bill payments, instant loans, and good annual interest on your savings. OPay is licensed by the Central Bank of Nigeria and insured by the NDIC.",
              onClose: () => {
                amount = "";
                selectedAmount = "";
                useCashbackForPayment = false;
                render();
              },
            });
          },
        });
      },
    });
  }

  render();
}

window.renderAirtimePage = renderAirtimePage;
