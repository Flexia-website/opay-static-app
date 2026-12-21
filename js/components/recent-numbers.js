// ---- Recent phone numbers, shared between Airtime and Data pages ----
(function () {
  const KEY = "opay-recent-numbers";
  const MY_NUMBER = "0816 0881 049";

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* ignore corrupt data */ }
    return [
      { number: "091 6831 2821", network: "mtn" },
      { number: "090 3230 4187", network: "mtn" },
      { number: "080 8140 9231", network: "airtel" },
    ];
  }

  function save(list) {
    localStorage.setItem(KEY, JSON.stringify(list));
  }

  window.RecentNumbers = {
    MY_NUMBER,
    getAll() {
      return load();
    },
    add(number, networkId) {
      const list = load().filter((e) => e.number !== number);
      list.unshift({ number, network: networkId });
      save(list.slice(0, 10));
    },
    remove(number) {
      save(load().filter((e) => e.number !== number));
    },
    clearAll() {
      save([]);
    },
  };
})();

// ---- Recent-numbers dropdown, rendered under the phone input ----
// state: { show, phoneNumber }  actions: { onPick(number), onRerender() }
function renderRecentNumbersDropdown(state) {
  if (!state.show) return "";
  const entries = window.RecentNumbers.getAll();
  const mine = window.RecentNumbers.MY_NUMBER;
  const rows = [{ number: mine, network: null, me: true }, ...entries];

  return `<div class="recent-numbers-dropdown" style="position:absolute;left:1rem;right:1rem;top:100%;background:white;border-radius:0.75rem;padding:0.25rem 0;box-shadow:0 8px 24px -4px rgb(0 0 0 / 0.18);z-index:10;max-height:16rem;overflow-y:auto;">
    ${rows
      .map((e) => {
        const net = e.network ? window.NETWORKS.find((n) => n.id === e.network) : null;
        return `
      <div data-recent-number="${e.number}" style="display:flex;align-items:center;justify-content:space-between;padding:0.75rem 1rem;cursor:pointer;">
        <span style="font-size:0.9375rem;font-weight:600;color:#111827;">${e.number}</span>
        <div style="display:flex;align-items:center;gap:0.625rem;">
          ${
            e.me
              ? `<span style="background:#e8fff1;color:#00BD6A;font-size:0.75rem;font-weight:600;padding:2px 10px;border-radius:9999px;">me</span>`
              : `<span style="font-size:0.8125rem;color:#9ca3af;">${net ? net.name : ""}</span>
                 <button data-remove-number="${e.number}" style="background:none;border:none;color:#9ca3af;padding:0.25rem;line-height:0;">${Icon("x", { size: 16 })}</button>`
          }
        </div>
      </div>`;
      })
      .join("")}
    ${
      entries.length > 0
        ? `<div data-clear-numbers style="display:flex;align-items:center;justify-content:center;gap:0.5rem;padding:0.875rem 1rem;color:#9ca3af;font-size:0.9375rem;cursor:pointer;border-top:1px solid #f3f4f6;margin-top:0.25rem;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg> Delete All</div>`
        : ""
    }
  </div>`;
}

// Attaches click handlers for the dropdown rendered above. Call after innerHTML is set.
function bindRecentNumbersDropdown(container, { onPick, onClear, onRerender }) {
  container.querySelectorAll("[data-recent-number]").forEach((row) => {
    row.addEventListener("click", (e) => {
      if (e.target.closest("[data-remove-number]")) return;
      onPick(row.dataset.recentNumber);
    });
  });
  container.querySelectorAll("[data-remove-number]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      window.RecentNumbers.remove(btn.dataset.removeNumber);
      onRerender();
    });
  });
  const clearBtn = container.querySelector("[data-clear-numbers]");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      window.RecentNumbers.clearAll();
      onClear ? onClear() : onRerender();
    });
  }
}
