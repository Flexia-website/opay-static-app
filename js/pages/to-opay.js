function renderToOpayPage(container) {
  let recipientInput = "";

  const carousel = createAdCarousel({ set: "opay", start: 0 });
  const RECENTS = [
    { name: "CONSTANTINE EJIOFOR BENJAMIN", number: "805 104 7303", verified: false },
    { name: "IHECHUKWU EMMANUEL NWAKA", number: "705 445 6128", verified: true },
    { name: "CHIGAEMEZU PROMISE IZIOGO", number: "813 094 6633", verified: false },
  ];
  const person = `<svg width="41" height="41" viewBox="0 0 40 40" style="flex-shrink:0;display:block;"><circle cx="20" cy="20" r="20" fill="#e6e6e8"/><circle cx="20" cy="15" r="6" fill="#fff"/><path d="M8 33c0-6 5-9.5 12-9.5S32 27 32 33c-3 3-7 4.5-12 4.5S11 36 8 33z" fill="#fff"/></svg>`;
  const seal = `<svg width="41" height="41" viewBox="0 0 40 40" style="flex-shrink:0;display:block;"><path d="M20 2l4.2 2.6 4.9-.4 2.2 4.4 4.4 2.2-.4 4.9L38 20l-2.7 4.3.4 4.9-4.4 2.2-2.2 4.4-4.9-.4L20 38l-4.2-2.6-4.9.4-2.2-4.4-4.4-2.2.4-4.9L2 20l2.7-4.3-.4-4.9 4.4-2.2 2.2-4.4 4.9.4z" fill="#0a0ad6"/><polyline points="12.5,20.5 18,26 28,14.5" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  function openAmount(recipient, name) {
    showAmountStep({
      title: "Transfer to OPay Account",
      heading: name || recipient,
      sub: name ? recipient : "OPay account",
      askName: !name,
      name: name || "",
      onContinue: (nm, amt) => showPaymentModal(recipient, nm || name || "", amt),
    });
  }

  function render() {
    const { primaryColor } = Stores.customization.get();
    container.innerHTML = `
    <div style="min-height:100vh;background:#f5f6f8;padding-bottom:24px;">
      ${opayHeader("Transfer to OPay Account", "#222")}
      <div style="padding:0 16px;">
        ${carousel.html("margin-top:4px;")}
        <div style="margin-top:17px;height:43px;border-radius:10px;background:#d8f3e6;display:flex;align-items:center;padding:0 17px;gap:9px;color:#00a865;">
          <svg width="15" height="15" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#00b875"/><path d="M13.5 4L7 13h4.5L10.5 20 17 11h-4.5z" fill="#fff"/></svg>
          <span style="font-size:15.5px;font-weight:500;">Instant, Zero Issues, Free</span>
        </div>

        <div style="margin-top:17px;background:#fff;border-radius:14px;padding:18px 16.5px 17px;">
          <div style="font-size:17px;font-weight:700;color:#111;line-height:24px;">Recipient Account</div>
          <div style="position:relative;margin-top:15px;height:48px;border-radius:10px;background:#f5f6f8;">
            <input id="recipient-input" class="ph-light" type="text" placeholder="Phone No./OPay Account No./Name" value="${recipientInput}" style="width:100%;height:48px;box-sizing:border-box;border:none;outline:none;background:transparent;font-size:15.5px;font-family:inherit;color:#111;padding:0 50px 0 13px;border-radius:10px;" />
            <button id="scan-btn" style="position:absolute;right:13px;top:13px;width:22px;height:22px;background:none;border:none;padding:0;line-height:0;">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8c9097" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"/><line x1="3" y1="12" x2="21" y2="12"/></svg>
            </button>
          </div>
          <div style="margin-top:12px;font-size:13px;color:#8c9097;line-height:17px;">Don't know the recipient's OPay account number?</div>
          <div style="font-size:14px;color:${primaryColor};line-height:20px;">Ask them &gt;</div>
        </div>

        <div style="margin-top:17px;background:#fff;border-radius:14px;overflow:hidden;">
          <div style="display:flex;height:49px;border-bottom:1px solid #eee;">
            <div style="flex:1;display:flex;align-items:center;justify-content:center;position:relative;font-size:18px;font-weight:700;color:${primaryColor};">Recents<span style="position:absolute;left:50%;bottom:-1px;transform:translateX(-50%);width:21px;height:3px;border-radius:2px;background:${primaryColor};"></span></div>
            <div style="flex:1;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:600;color:#222;">Favourites</div>
          </div>
          ${RECENTS.map((r, k) => `
          <div data-recent="${k}" style="display:flex;align-items:center;gap:17px;padding:0 0 0 16.5px;cursor:pointer;">
            ${r.verified ? seal : person}
            <div style="flex:1;min-width:0;padding:17px 15px 0 0;border-bottom:1px solid #eee;margin-bottom:0;">
              <div style="font-size:16.5px;font-weight:400;color:#222;line-height:20px;">${r.name}</div>
              <div style="font-size:15px;color:#9aa0a6;line-height:20px;margin-top:4px;padding-bottom:1px;">${r.number}</div>
            </div>
          </div>`).join("")}
          <div style="text-align:center;padding:14px 0 13px;">
            <span style="display:inline-block;height:21.5px;line-height:21.5px;padding:0 14px;border-radius:9999px;background:#f0f0f2;color:#8c9097;font-size:15px;">View All &gt;</span>
          </div>
        </div>
      </div>
    </div>`;

    bindPageHeader(container, "/dashboard");
    carousel.bind();
    const hb = container.querySelector("#history-btn");
    if (hb) hb.addEventListener("click", () => navigate("/transaction-history"));

    const inp = container.querySelector("#recipient-input");
    inp.addEventListener("input", () => {
      recipientInput = inp.value;
      const d = recipientInput.replace(/\D/g, "");
      const looksComplete = /^\d{10}$/.test(d) && d[0] !== "0" || /^0\d{10}$/.test(d);
      if (looksComplete && /^[\d\s]+$/.test(recipientInput)) {
        inp.blur();
        openAmount(recipientInput.trim(), "");
      }
    });
    container.querySelector("#scan-btn").addEventListener("click", () => alert("Scan QR or contact feature coming soon"));
    container.querySelectorAll("[data-recent]").forEach((row) =>
      row.addEventListener("click", () => {
        const r = RECENTS[+row.dataset.recent];
        openAmount(r.number, r.name);
      })
    );
  }

  function showPaymentModal(recipient, name, amt) {
    // Show confirmation page instead of payment method modal
    showOpayConfirmation(recipient, name, amt);
  }

  function showOpayConfirmation(recipient, name, amt) {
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
            <div style="width:3.25rem;height:3.25rem;border-radius:9999px;background:linear-gradient(135deg, #3b82f6, #1e40af);display:flex;align-items:center;justify-content:center;margin:0 auto 0.75rem;color:white;font-weight:700;font-size:0.875rem;">
              ${(name || recipient).charAt(0).toUpperCase()}
            </div>
            <p style="font-size:0.9375rem;color:#111827;margin:0 0 0.75rem;font-weight:600;">${name || recipient}</p>
            <div style="font-size:1.875rem;font-weight:800;color:#111827;margin-bottom:0.5rem;letter-spacing:-0.01em;">₦${formatMoney(amt)}</div>
            <p style="font-size:0.75rem;color:#6b7280;margin:0;">OPay Transfer</p>
          </div>
        </div>

        <div style="margin:1rem;padding:1.25rem;background:white;border-radius:0.75rem;border:1px solid #e5e7eb;">
          <h3 style="font-size:1rem;font-weight:700;margin:0 0 1rem;color:#111827;">Transfer Details</h3>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;padding:0.875rem 0;border-bottom:1px solid #f3f4f6;">
            <div style="color:#6b7280;font-size:0.8125rem;font-weight:500;">Recipient</div>
            <div style="text-align:right;font-weight:700;font-size:0.875rem;color:#111827;">${name || recipient}</div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;padding:0.875rem 0;">
            <div style="color:#6b7280;font-size:0.8125rem;font-weight:500;">Amount</div>
            <div style="text-align:right;font-weight:700;font-size:0.875rem;color:#111827;">₦${formatMoney(amt)}</div>
          </div>
        </div>

        <div style="margin:1rem;padding:1rem;background:#dbeafe;border-radius:0.75rem;border-left:4px solid #0369a1;">
          <p style="font-size:0.8125rem;color:#082f49;margin:0;font-weight:500;">Instant transfer to OPay account. Zero fees, instant delivery.</p>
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
        recipientLabel: `${name || recipient}`,
        onConfirm: () => {
          showTransactionSuccess(recipient, name, amt);
        }
      });
    });
  }



  function showTransactionSuccess(recipient, name, amt) {
    const txId = Date.now().toString().slice(-12);
    const sessionId = 'sess_' + Math.random().toString(36).substr(2, 9).toUpperCase();
    Stores.transaction.addTransaction({
      type: `Transfer to ${name || recipient}`,
      amount: `-₦${formatMoney(amt)}`,
      status: 'Successful',
      icon: 'send'
    });
    Stores.balance.set(s => ({ balance: s.balance - parseFloat(amt) }));
    showTransactionReceipt({
      title: `Transfer to ${name || recipient}`,
      amount: `-₦${formatMoney(amt)}`,
      success: true,
      date: new Date().toLocaleString(),
      details: [
        { label: 'Recipient Details', value: name || recipient },
        { label: 'Transaction No.', value: txId },
        { label: 'Transaction Type', value: 'OPay Transfer' },
        { label: 'Payment Method', value: 'OWealth' },
        { label: 'Transaction Date', value: new Date().toLocaleString() },
        { label: 'Session ID', value: sessionId }
      ],
      variant: 'tracker',
      onClose: () => navigate('/dashboard')
    });
  }

  render();
}

window.renderToOpayPage = renderToOpayPage;
