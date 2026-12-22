function renderToBankPage(container) {
  let selectedBank = "";
  let selectedBankCode = "";
  let accountNumber = "";
  let accountName = "";
  let amount = "";
  let verifiedAccount = null;
  let verify = { status: "idle", name: "", forKey: "" }; // automatic name lookup state

  // Runs automatically once 10 digits and a bank are both present.
  function runAutoVerify() {
    const key = `${selectedBankCode}-${accountNumber}`;
    if (!(accountNumber.length === 10 && selectedBankCode)) {
      verify = { status: "idle", name: "", forKey: "" };
      return;
    }
    if (verify.forKey === key && verify.status !== "fail") return; // already checked or in progress
    verify = { status: "loading", name: "", forKey: key };
    render();
    verifyAccountNumber(accountNumber, selectedBankCode)
      .then((res) => {
        if (verify.forKey !== key) return; // user changed input meanwhile
        verify = { status: "ok", name: res.account_name, forKey: key };
        accountName = res.account_name;
        render();
      })
      .catch(() => {
        if (verify.forKey !== key) return;
        verify = { status: "fail", name: "", forKey: key };
        accountName = "";
        render();
      });
  }

  const verifyRow = () => {
    if (verify.status === "idle") return "";
    const base = "margin:0 0 4px;padding:10px 14px;border-radius:10px;font-size:14px;font-weight:500;";
    if (verify.status === "loading")
      return `<div id="verify-status" style="${base}background:#f3f4f6;color:#6b7280;">Verifying account name…</div>`;
    if (verify.status === "ok")
      return `<div id="verify-status" style="${base}background:#e6f6ee;color:#067647;">✓ ${verify.name}</div>`;
    return `<div id="verify-status" style="${base}background:#fee2e2;color:#b91c1c;">Account not found. Check the number and bank.</div>`;
  };

  const carousel = createAdCarousel({ set: "bank", start: 2 });
  // Recent recipients come from real completed transfers, never hardcoded.
  const getRecents = () => {
    const seen = new Set();
    return Stores.transaction.get().transactions
      .filter((t) => t.recipientMeta && t.status === "Successful")
      .filter((t) => {
        const k = t.recipientMeta.account;
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, 5)
      .map((t) => t.recipientMeta);
  };
  let RECENTS = getRecents();
  const freeTransfersLeft = () => {
    const start = new Date(); start.setHours(0, 0, 0, 0);
    const used = Stores.transaction.get().transactions.filter((t) => t.recipientMeta && (t.ts || 0) >= start.getTime()).length;
    return Math.max(0, 3 - used);
  };
  // Real bank logo from the bank database; falls back to the bank's initial.
  const bankBadge = (bankName) => {
    const b = (window.NIGERIAN_BANKS || []).find((x) => x.name === bankName || (bankName && bankName.toLowerCase().includes(x.name.toLowerCase().split(" ")[0])));
    const logo = b ? b.logo : null;
    return logo
      ? `<div style="width:33px;height:33px;border-radius:50%;background:#fff;border:1px solid #eee;display:flex;align-items:center;justify-content:center;flex-shrink:0;overflow:hidden;"><img src="${logo}" alt="${bankName}" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:contain;padding:3px;box-sizing:border-box;" onerror="handleBankLogoError(this)"/></div>`
      : `<div style="width:33px;height:33px;border-radius:50%;background:#e5e7eb;color:#374151;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-weight:700;font-size:13px;">${(bankName || "?").charAt(0)}</div>`;
  };
  const chevR = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 6 15 12 9 18"/></svg>`;

  function render() {
    const { primaryColor } = Stores.customization.get();
    RECENTS = getRecents();
    const ready = /^\d{10}$/.test(accountNumber.replace(/\s/g, "")) && !!selectedBank && verify.status === "ok";

    container.innerHTML = `
    <div style="min-height:100vh;background:#f5f6f8;padding-bottom:24px;">
      ${opayHeader("Transfer to Bank Account", "#222")}
      <div style="padding:0 16px;">
        ${carousel.html("")}
        <div style="margin-top:13px;height:49px;border-radius:10px;background:#eeeafd;display:flex;align-items:center;padding:0 17px;gap:9px;color:#7c5cf0;">
          <svg width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#7c5cf0"/><path d="M13.5 4L7 13h4.5L10.5 20 17 11h-4.5z" fill="#fff"/></svg>
          <span style="font-size:15.5px;font-weight:500;">Free transfers for the day: <b style="font-size:21px;font-weight:700;">${freeTransfersLeft()}</b></span>
        </div>

        <div style="margin-top:13px;background:#fff;border-radius:14px;padding:18px 16.5px 20px;">
          <div style="font-size:17px;font-weight:700;color:#111;line-height:24px;">Recipient Account</div>
          <div style="height:66px;border-bottom:1px solid #f0f0f0;display:flex;align-items:center;margin-top:1px;">
            <input id="account-input" class="ph-light" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="10" placeholder="Enter 10 digits Account Number" value="${accountNumber}" style="width:100%;border:none;outline:none;background:transparent;font-size:17px;font-family:inherit;color:#111;" />
          </div>
          ${verifyRow()}
          <div id="bank-select" style="height:66px;border-bottom:1px solid #f0f0f0;display:flex;align-items:center;justify-content:space-between;cursor:pointer;">
            <span style="font-size:17px;color:${selectedBank ? "#111" : "#c9cbd1"};">${selectedBank || "Select Bank"}</span>${chevR}
          </div>
          <button id="next-btn" style="display:block;margin:21px 25px 0;width:calc(100% - 50px);height:49px;border-radius:9999px;border:none;color:#fff;font-size:20px;font-weight:700;background:${ready ? primaryColor : "#b3ead3"};">Next</button>
        </div>

        <div style="margin-top:13px;background:#fff;border-radius:14px;padding:13px 16.5px;display:flex;align-items:center;gap:12px;">
          <div style="width:33px;height:33px;border-radius:50%;background:#dff3ea;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#12b886" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2" fill="#12b886" stroke="none"/><path d="M8 9.5a5.5 5.5 0 0 1 8 0M10 11.8a2.8 2.8 0 0 1 4 0" stroke="#fff"/><path d="M12 16v3M8 20h8"/></svg>
          </div>
          <div style="flex:1;font-size:16px;font-weight:500;color:#222;line-height:20px;">Bank Transfer Success Rate Monitor</div>${chevR}
        </div>

        <div style="margin-top:13px;background:#fff;border-radius:14px;overflow:hidden;">
          <div style="position:relative;display:flex;align-items:center;height:56px;border-bottom:1px solid #eee;padding:0 18px;">
            <span style="position:relative;font-size:18px;font-weight:700;color:${primaryColor};">Recents<span style="position:absolute;left:50%;bottom:-18px;transform:translateX(-50%);width:21px;height:3px;border-radius:2px;background:${primaryColor};"></span></span>
            <span style="margin-left:36px;font-size:15px;font-weight:600;color:#222;">Favourites</span>
            <svg style="margin-left:auto;margin-right:2px;" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${primaryColor}" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg>
          </div>
          ${RECENTS.length === 0 ? `<div style="padding:28px 0;text-align:center;color:#9aa0a6;font-size:14px;">No recent transfers yet</div>` : RECENTS.map((r, k) => `
          <div data-recent="${k}" style="display:flex;align-items:center;gap:8px;margin:0 15px 0 21px;padding:17px 5px 13px 0;${k < RECENTS.length - 1 ? "border-bottom:1px solid #eee;" : ""}cursor:pointer;">
            <div style="flex:1;min-width:0;">
              <div style="font-size:15.5px;font-weight:500;color:#222;line-height:20px;">${r.name}</div>
              <div style="font-size:15px;color:#8c9097;line-height:20px;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${r.number} ${r.bank}</div>
            </div>
            ${bankLogoHTML(r.bank, 33)}
          </div>`).join("")}
        </div>
      </div>
    </div>`;

    bindPageHeader(container, "/dashboard");
    carousel.bind();
    const hb = container.querySelector("#history-btn");
    if (hb) hb.addEventListener("click", () => navigate("/transaction-history"));

    const acct = container.querySelector("#account-input");
    const nextBtn = container.querySelector("#next-btn");
    acct.addEventListener("input", () => {
      accountNumber = acct.value.replace(/\D/g, "");
      acct.value = accountNumber;
      verifiedAccount = null;
      const ok = accountNumber.length === 10 && !!selectedBank && verify.status === "ok";
      nextBtn.style.background = ok ? primaryColor : "#b3ead3";
      if (accountNumber.length === 10) runAutoVerify();
      else { verify = { status: "idle", name: "", forKey: "" }; accountName = ""; }
    });

    container.querySelector("#bank-select").addEventListener("click", () => {
      showBankSelector((bank) => {
        selectedBank = bank;
        const bankData = NIGERIAN_BANKS.find((b) => b.name === bank);
        selectedBankCode = bankData ? bankData.code : "";
        verify = { status: "idle", name: "", forKey: "" };
        render();
        runAutoVerify();
      });
    });

    container.querySelectorAll("[data-recent]").forEach((row) =>
      row.addEventListener("click", () => {
        const r = RECENTS[+row.dataset.recent];
        if (!r) return;
        accountNumber = r.number;
        accountName = r.name;
        const match = NIGERIAN_BANKS.find((b) => r.bank.toLowerCase().includes(b.name.toLowerCase()) || b.name.toLowerCase().includes(r.bank.toLowerCase().split(" ")[0]));
        if (match) { selectedBank = match.name; selectedBankCode = match.code; }
        verify = { status: "idle", name: "", forKey: "" };
        render();
        runAutoVerify();
      })
    );

    nextBtn.addEventListener("click", () => {
      if (!(accountNumber.length === 10 && selectedBank)) return;
      if (verify.status !== "ok") { runAutoVerify(); return; }
      showAmountStep({
        title: "Transfer to Bank Account",
        heading: selectedBank,
        sub: accountNumber,
        askName: true,
        name: verify.name || accountName,
        onContinue: (name, amt) => {
          accountName = name || "Recipient";
          amount = amt;
          verifiedAccount = { account_name: accountName };
          showBankPaymentModal(accountNumber, selectedBank, accountName, amount);
        },
      });
    });
  }

  function showBankPaymentModal(account, bank, name, amt) {
    // Show confirmation page instead of payment method modal
    showBankConfirmation(account, bank, name, amt);
  }

  function showBankConfirmation(account, bank, name, amt) {
    const bankData = NIGERIAN_BANKS.find(b => b.name === bank);
    const bankLogo = bankData ? bankData.logo : null;
    
    const modal = document.createElement('div');
    modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:#f9fafb;display:flex;flex-direction:column;z-index:1000;overflow-y:auto;';
    
    modal.innerHTML = `
      <header style="background:white;padding:0.875rem 1rem;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #e5e7eb;">
        <div style="display:flex;align-items:center;gap:0.75rem;">
          <button id="back-btn-confirm" style="background:none;border:none;color:#111827;cursor:pointer;display:flex;align-items:center;justify-content:center;">${Icon('chevron-left', {size: 20})}</button>
          <h1 style="font-size:1.0625rem;font-weight:700;margin:0;color:#111827;">Confirm Transfer</h1>
        </div>
        <span style="color:#00B876;">${Icon('user', {size: 20})}</span>
      </header>

      <div style="flex:1;overflow-y:auto;">
        <div style="position:relative;margin:0 1rem;margin-top:-2rem;padding-bottom:1rem;">
          <div style="margin:0;overflow:visible;padding:0;position:relative;z-index:1;background:white;border-radius:0.75rem;padding:1rem;text-align:center;">
            <div style="width:3.25rem;height:3.25rem;border-radius:9999px;background:white;display:flex;align-items:center;justify-content:center;margin:0 auto 0.75rem;overflow:hidden;border:1px solid #e5e7eb;">
              ${bankLogo ? `<img src="${bankLogo}" loading="eager" decoding="async" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:contain;padding:0.25rem;" onerror="handleBankLogoError(this)" />` : `<span style="color:#111827;">${Icon('building-2', {size: 22})}</span>`}
            </div>
            <p style="font-size:0.9375rem;color:#111827;margin:0 0 0.75rem;font-weight:600;">${name}</p>
            <div style="font-size:1.875rem;font-weight:800;color:#111827;margin-bottom:0.5rem;letter-spacing:-0.01em;">₦${formatMoney(amt)}</div>
            <p style="font-size:0.75rem;color:#6b7280;margin:0;">To ${bank}</p>
          </div>
        </div>

        <div style="margin:1rem;padding:1.25rem;background:white;border-radius:0.75rem;border:1px solid #e5e7eb;">
          <h3 style="font-size:1rem;font-weight:700;margin:0 0 1rem;color:#111827;">Transfer Details</h3>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;padding:0.875rem 0;border-bottom:1px solid #f3f4f6;">
            <div style="color:#6b7280;font-size:0.8125rem;font-weight:500;">Bank</div>
            <div style="text-align:right;font-weight:700;font-size:0.875rem;color:#111827;">${bank}</div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;padding:0.875rem 0;border-bottom:1px solid #f3f4f6;">
            <div style="color:#6b7280;font-size:0.8125rem;font-weight:500;">Account Name</div>
            <div style="text-align:right;font-weight:700;font-size:0.875rem;color:#111827;">${name}</div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;padding:0.875rem 0;border-bottom:1px solid #f3f4f6;">
            <div style="color:#6b7280;font-size:0.8125rem;font-weight:500;">Account Number</div>
            <div style="text-align:right;font-weight:700;font-size:0.875rem;color:#111827;font-family:monospace;">${account}</div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;padding:0.875rem 0;">
            <div style="color:#6b7280;font-size:0.8125rem;font-weight:500;">Amount</div>
            <div style="text-align:right;font-weight:700;font-size:0.875rem;color:#111827;">₦${formatMoney(amt)}</div>
          </div>
        </div>

        <div style="margin:1rem;padding:1rem;background:#fef3c7;border-radius:0.75rem;border-left:4px solid #f59e0b;">
          <p style="font-size:0.8125rem;color:#92400e;margin:0;font-weight:500;">All bank transfers are final. Please verify details carefully.</p>
        </div>
      </div>

      <div style="padding:1rem;background:white;border-top:1px solid #e5e7eb;display:flex;gap:0.75rem;">
        <button id="cancel-confirm" style="flex:1;padding:1rem;background:#f3f4f6;color:#111827;border:none;border-radius:0.75rem;font-weight:700;cursor:pointer;">Cancel</button>
        <button id="proceed-pin" style="flex:1;padding:1rem;background:#00B876;color:white;border:none;border-radius:0.75rem;font-weight:700;cursor:pointer;">Continue to PIN</button>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    document.getElementById('back-btn-confirm').addEventListener('click', () => modal.remove());
    document.getElementById('cancel-confirm').addEventListener('click', () => modal.remove());
    
    document.getElementById('proceed-pin').addEventListener('click', () => {
      modal.remove();
      showPinModal({
        amount: amt,
        recipientLabel: `${name} - ${bank}`,
        onConfirm: () => {
          showBankTransactionSuccess(account, bank, name, amt);
        }
      });
    });
  }



  function showBankTransactionSuccess(account, bank, name, amt) {
    const bankData = NIGERIAN_BANKS.find(b => b.name === bank);
    const bankLogo = bankData ? bankData.logo : null;
    
    const rec = Stores.transaction.addTransaction({
      type: `Transfer to ${name}`,
      amount: `-₦${formatMoney(amt)}`,
      status: 'Successful',
      bank,
      recipientAccount: account,
      recipientName: name,
      recipient: `${name}<br/>${bank} | ${account}`,
      recipientMeta: { name, number: account, account, bank },
      icon: 'building-2'
    });
    const txId = rec.txNo;
    const sessionId = rec.sessionId;
    Stores.balance.set(s => ({ balance: s.balance - parseFloat(amt) }));
    showTransactionReceipt({
      title: `Transfer to ${name}`,
      amount: `-₦${formatMoney(amt)}`,
      success: true,
      date: fmtTxnDate(new Date(rec.ts), true),
      details: [
        { label: 'Recipient Details', value: `${name}<br/>${bank} | ${account}` },
        { label: 'Transaction No.', value: txId },
        { label: 'Payment Method', value: 'OWealth' },
        { label: 'Transaction Date', value: fmtTxnDate(new Date(rec.ts), true) },
        { label: 'Session ID', value: sessionId }
      ],
      variant: 'tracker',
      recipientIcon: bankLogo,
      onClose: () => navigate('/dashboard')
    });
  }

  render();
}

window.renderToBankPage = renderToBankPage;
