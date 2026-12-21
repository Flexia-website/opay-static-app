// ---- Shared top ad banner carousel (Data & Airtime pages) ----
window.AD_BANNERS = [
  {
    id: "bangbet",
    html: `<div style="background:linear-gradient(135deg,#ffe066,#ffd23f);border-radius:0.875rem;padding:0.875rem 1rem;display:flex;align-items:center;justify-content:space-between;gap:0.75rem;overflow:hidden;position:relative;">
      <div style="flex:1;min-width:0;">
        <div style="display:flex;align-items:center;gap:0.375rem;margin-bottom:0.375rem;">
          <span style="font-size:0.6875rem;font-weight:800;color:#111827;">BANGBET</span>
          <span style="width:6px;height:6px;border-radius:9999px;background:#00BD6A;"></span>
          <span style="font-size:0.6875rem;color:#374151;">OPay</span>
        </div>
        <div style="font-size:0.8125rem;font-weight:700;color:#111827;line-height:1.3;">New users earn up to<br/><span style="color:#16a34a;">₦99,900</span> welcome rewards</div>
        <button style="margin-top:0.5rem;background:#16a34a;color:white;border:none;border-radius:9999px;padding:0.375rem 0.875rem;font-size:0.75rem;font-weight:700;">Enjoy Now</button>
      </div>
      <span style="position:absolute;bottom:0.375rem;right:0.5rem;font-size:0.5625rem;color:#92400e;background:rgba(255,255,255,0.6);padding:0 4px;border-radius:3px;">AD</span>
    </div>`,
  },
  {
    id: "ilotbet",
    html: `<div style="background:linear-gradient(135deg,#cfe8ff,#e6f2ff);border-radius:0.875rem;padding:0.875rem 1rem;display:flex;align-items:center;justify-content:space-between;gap:0.75rem;overflow:hidden;position:relative;">
      <div style="flex:1;min-width:0;">
        <div style="display:flex;align-items:center;gap:0.375rem;margin-bottom:0.375rem;">
          <span style="font-size:0.6875rem;font-weight:800;color:#111827;">iLOTBET</span>
          <span style="font-size:0.6875rem;color:#374151;">| OPay</span>
        </div>
        <div style="font-size:0.8125rem;font-weight:700;color:#111827;line-height:1.3;">Get Daily Cashback Up to<br/><span style="color:#1d4ed8;">20%</span> + iPhone 18 Pro</div>
        <button style="margin-top:0.5rem;background:#1d4ed8;color:white;border:none;border-radius:9999px;padding:0.375rem 0.875rem;font-size:0.75rem;font-weight:700;">View Rewards</button>
      </div>
      <span style="position:absolute;bottom:0.375rem;right:0.5rem;font-size:0.5625rem;color:#1e3a8a;background:rgba(255,255,255,0.6);padding:0 4px;border-radius:3px;">AD</span>
    </div>`,
  },
  {
    id: "savings",
    html: `<div style="background:linear-gradient(135deg,#d7f5e4,#eafaf0);border-radius:0.875rem;padding:0.875rem 1rem;display:flex;align-items:center;justify-content:space-between;gap:0.75rem;overflow:hidden;position:relative;">
      <div style="flex:1;min-width:0;">
        <div style="font-size:0.9375rem;font-weight:800;color:#111827;">Saving Challenge 2027</div>
        <div style="font-size:0.8125rem;color:#374151;margin-top:0.125rem;">Up To ₦20,000</div>
        <button style="margin-top:0.5rem;background:#f59e0b;color:white;border:none;border-radius:9999px;padding:0.375rem 0.875rem;font-size:0.75rem;font-weight:700;">Join Now</button>
      </div>
    </div>`,
  },
];

// state: { index }  Renders the current slide plus the dot indicator.
function renderAdBanner(index) {
  const banners = window.AD_BANNERS;
  const i = index % banners.length;
  return `<div id="ad-banner" style="margin:0.75rem 1rem 0;" data-ad-index="${i}">
    ${banners[i].html}
    <div style="display:flex;justify-content:center;gap:0.3125rem;margin-top:0.5rem;">
      ${banners
        .map(
          (_, bi) =>
            `<span style="width:${bi === i ? "12px" : "6px"};height:6px;border-radius:9999px;background:${
              bi === i ? "#00BD6A" : "#d1d5db"
            };transition:width .2s;"></span>`
        )
        .join("")}
    </div>
  </div>`;
}

// Auto-advances the banner every 4s and calls onTick(nextIndex) to trigger a re-render.
// Returns a stop() function; call it before the container is replaced/unmounted.
function startAdBannerTimer(onTick) {
  const id = setInterval(() => {
    onTick();
  }, 4000);
  return () => clearInterval(id);
}
