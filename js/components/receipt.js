// Bank / network logo badges (small circular icons used on the overlapping logo badge)
const BANK_LOGOS = {
  "GTB": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Ccircle cx='15' cy='15' r='14' fill='%23FF6600'/%3E%3Ctext x='15' y='19' font-family='Arial' font-weight='900' font-size='9' fill='%23fff' text-anchor='middle'%3EGTB%3C/text%3E%3C/svg%3E",
  "Access Bank": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Ccircle cx='15' cy='15' r='14' fill='%23D41159'/%3E%3C/svg%3E",
  "First Bank": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Ccircle cx='15' cy='15' r='14' fill='%231a3365'/%3E%3Cpath d='M10 8 L18 8 L18 11 L13 11 L13 14 L17 14 L17 17 L13 17 L13 22 L10 22 Z' fill='%23f5c722'/%3E%3C/svg%3E",
  "UBA": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Ccircle cx='15' cy='15' r='14' fill='%23EC1C24'/%3E%3C/svg%3E",
  "Stanbic IBTC": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Ccircle cx='15' cy='15' r='14' fill='%23003478'/%3E%3C/svg%3E",
  "FCMB": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Ccircle cx='15' cy='15' r='14' fill='%23004B93'/%3E%3C/svg%3E",
  "Zenith Bank": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Ccircle cx='15' cy='15' r='14' fill='%23001E6C'/%3E%3C/svg%3E",
  "OPay": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Ccircle cx='15' cy='15' r='14' fill='%2300cc66'/%3E%3C/svg%3E",
  "MTN": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Ccircle cx='15' cy='15' r='14' fill='%23FFCC00'/%3E%3Ctext x='15' y='19' font-family='Arial' font-weight='900' font-size='10' fill='%23000' text-anchor='middle' letter-spacing='0.5'%3EMTN%3C/text%3E%3C/svg%3E",
  "Airtel": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Ccircle cx='15' cy='15' r='14' fill='%23fff'/%3E%3Ccircle cx='15' cy='15' r='14' fill='none' stroke='%23EF2B2D' stroke-width='3'/%3E%3Ctext x='15' y='19' font-family='Arial' font-weight='900' font-size='9' fill='%23EF2B2D' text-anchor='middle'%3EAirtel%3C/text%3E%3C/svg%3E",
  "Glo": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Ccircle cx='15' cy='15' r='14' fill='%2300A651'/%3E%3Ctext x='15' y='19' font-family='Arial' font-weight='900' font-size='10' fill='%23fff' text-anchor='middle'%3EGlo%3C/text%3E%3C/svg%3E",
  "9Mobile": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Ccircle cx='15' cy='15' r='14' fill='%23006F3A'/%3E%3Ctext x='15' y='19' font-family='Arial' font-weight='900' font-size='8' fill='%23fff' text-anchor='middle'%3E9mobile%3C/text%3E%3C/svg%3E"
};

// Copy-to-clipboard icon used next to Transaction No. / Session ID rows
const COPY_ICON_SVG = `<svg viewBox="0 0 24 24" width="14" height="14" style="stroke:#aaa;fill:none;stroke-width:2;display:inline-block;vertical-align:middle;margin-left:5px;cursor:pointer;"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;

function copyToClipboard(text) {
  try {
    navigator.clipboard.writeText(text);
    toast.success("Copied");
  } catch (e) {
    /* no-op */
  }
}

// formatNumberWithCommas kept as a thin alias for backward compatibility;
// the real logic now lives in the shared window.formatMoney (js/utils.js)
// so every page/component formats amounts identically.
function formatNumberWithCommas(num) {
  return formatMoney(num);
}

function generateTransactionId() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 24; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

function generateReceiptId() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 20; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

async function captureAndShareReceipt(elementId, filename = 'receipt') {
  try {
    const element = document.getElementById(elementId);
    if (!element) {
      toast.error('Receipt not found');
      return;
    }
    
    const canvas = await html2canvas(element, {
      backgroundColor: '#ffffff',
      scale: 3,
      logging: false,
      useCORS: true,
      allowTaint: true,
      imageTimeout: 0,
      windowHeight: element.scrollHeight,
      windowWidth: element.scrollWidth
    });
    
    canvas.toBlob(async (blob) => {
      if (navigator.share) {
        try {
          const file = new File([blob], `${filename}.png`, { type: 'image/png' });
          await navigator.share({
            files: [file],
            title: 'Receipt',
            text: 'Transaction Receipt'
          });
        } catch (err) {
          // User cancelled or share failed
          downloadImage(canvas, filename);
        }
      } else {
        downloadImage(canvas, filename);
      }
    }, 'image/png');
  } catch (err) {
    console.error('Capture error:', err);
    toast.error('Failed to capture receipt');
  }
}

function downloadImage(canvas, filename) {
  const link = document.createElement('a');
  link.href = canvas.toDataURL('image/png');
  link.download = `${filename}.png`;
  link.click();
}

// The app-wide logo mark: <img logo.png/> + "Pay" text, used everywhere the
// reference designs used a plain "O" + "Pay" wordmark.
function opayWordmark({ imgSize = 24, textSize = "1.375rem" } = {}) {
  return `<span style="display:inline-flex;align-items:center;gap:0.3rem;">` +
    `<img src="./assets/opay-logo.png" alt="" style="width:${imgSize}px;height:${imgSize}px;object-fit:contain;flex-shrink:0;" />` +
    `<span style="color:#151d52;font-size:${textSize};font-weight:700;">Pay</span>` +
    `</span>`;
}

function showTransactionReceipt(args) {
  return window.txShowDetailsFromReceipt(args);
}

function showShareReceipt(args) {
  return window.txShowShare(args);
}

function downloadReceiptAsImage(node) {
  try {
    const rect = node.getBoundingClientRect();
    const scale = 2;
    const svgHtml = new XMLSerializer().serializeToString(
      (() => {
        const wrapper = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        wrapper.setAttribute("xmlns", "http://www.w3.org/2000/svg");
        wrapper.setAttribute("width", rect.width);
        wrapper.setAttribute("height", rect.height);
        const fo = document.createElementNS("http://www.w3.org/2000/svg", "foreignObject");
        fo.setAttribute("width", "100%");
        fo.setAttribute("height", "100%");
        const clonedNode = node.cloneNode(true);
        clonedNode.setAttribute("xmlns", "http://www.w3.org/1999/xhtml");
        fo.appendChild(clonedNode);
        wrapper.appendChild(fo);
        return wrapper;
      })()
    );
    const svgBlob = new Blob([svgHtml], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = rect.width * scale;
      canvas.height = rect.height * scale;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.scale(scale, scale);
      ctx.drawImage(img, 0, 0, rect.width, rect.height);
      URL.revokeObjectURL(url);
      canvas.toBlob((blob) => {
        if (!blob) {
          toast.error("Could not generate image");
          return;
        }
        const dlUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = dlUrl;
        a.download = `opay-receipt-${Date.now()}.png`;
        a.click();
        URL.revokeObjectURL(dlUrl);
        toast.success("Receipt image downloaded");
      });
    };
    img.onerror = () => toast.error("Could not generate image on this device");
    img.src = url;
  } catch (e) {
    toast.error("Could not generate image on this device");
  }
}

function printReceiptAsPdf(node) {
  const printWindow = window.open("", "_blank", "width=420,height=720");
  if (!printWindow) {
    toast.error("Please allow pop-ups to share as PDF");
    return;
  }
  printWindow.document.write(`
    <html>
      <head>
        <title>OPay Receipt</title>
        <style>
          body { margin: 0; padding: 1.5rem; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: white; }
        </style>
      </head>
      <body>${node.outerHTML}</body>
    </html>`);
  printWindow.document.close();
  printWindow.focus();
  setTimeout(() => {
    printWindow.print();
  }, 300);
}

function showPinModal({ amount, recipientLabel, onConfirm, onCancel }) {
  const primaryColor = Stores.customization.get().primaryColor;
  const overlay = document.createElement("div");
  overlay.className = "overlay";
  overlay.style.display = "flex";
  overlay.style.alignItems = "center";
  overlay.style.justifyContent = "center";
  overlay.style.padding = "1rem";
  overlay.innerHTML = `
    <div style="background:white;border-radius:0.75rem;padding:1rem;width:100%;max-width:20rem;position:relative;z-index:101;">
      <h3 style="font-size:1.125rem;font-weight:600;margin:0 0 1rem;">Enter Transaction PIN</h3>
      <p style="font-size:0.875rem;color:#6b7280;margin:0 0 1rem;">You are about to transfer ₦${formatMoney(amount)} to ${recipientLabel}</p>
      <div style="position:relative;margin-bottom:1rem;">
        <div style="display:flex;gap:0.5rem;justify-content:center;">
          <div style="width:2.5rem;height:2.5rem;border-radius:0.5rem;border:2px solid #d1d5db;display:flex;align-items:center;justify-content:center;font-size:1.25rem;color:transparent;font-weight:700;" data-pin-digit="1">•</div>
          <div style="width:2.5rem;height:2.5rem;border-radius:0.5rem;border:2px solid #d1d5db;display:flex;align-items:center;justify-content:center;font-size:1.25rem;color:transparent;font-weight:700;" data-pin-digit="2">•</div>
          <div style="width:2.5rem;height:2.5rem;border-radius:0.5rem;border:2px solid #d1d5db;display:flex;align-items:center;justify-content:center;font-size:1.25rem;color:transparent;font-weight:700;" data-pin-digit="3">•</div>
          <div style="width:2.5rem;height:2.5rem;border-radius:0.5rem;border:2px solid #d1d5db;display:flex;align-items:center;justify-content:center;font-size:1.25rem;color:transparent;font-weight:700;" data-pin-digit="4">•</div>
        </div>
        <input id="pin-input" type="hidden" maxlength="4" style="position:absolute;opacity:0;pointer-events:none;" />
      </div>
      <div class="flex" style="gap:0.5rem;">
        <button id="pin-cancel" style="flex:1;padding:0.5rem;border:1px solid hsl(var(--border));border-radius:0.5rem;background:white;font-weight:600;">Cancel</button>
        <button id="pin-confirm" style="flex:1;padding:0.5rem;border-radius:0.5rem;color:white;border:none;background:${primaryColor};font-weight:600;">Confirm</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  const pinInput = overlay.querySelector("#pin-input");
  let pinValue = "";
  
  overlay.querySelector("#pin-cancel").addEventListener("click", () => {
    overlay.remove();
    if (onCancel) onCancel();
  });
  
  overlay.querySelector("#pin-confirm").addEventListener("click", () => {
    if (pinValue !== "0803") {
      alert("Incorrect PIN");
      pinValue = "";
      updatePinDisplay();
      return;
    }
    overlay.remove();
    onConfirm();
  });
  
  function updatePinDisplay() {
    overlay.querySelectorAll("[data-pin-digit]").forEach((el, i) => {
      el.textContent = i < pinValue.length ? "•" : "";
    });
  }
  
  openNumericKeypad({
    decimal: false,
    maxLength: 4,
    value: pinValue,
    onInput: (v) => {
      pinValue = v;
      updatePinDisplay();
    },
    onComplete: (v) => {
      pinValue = v;
      updatePinDisplay();
    },
    onClose: () => {}
  });
}

function showTransferProgress() {
  const overlay = document.createElement("div");
  overlay.className = "overlay";
  overlay.style.display = "flex";
  overlay.style.flexDirection = "column";
  overlay.style.alignItems = "center";
  overlay.style.justifyContent = "center";
  overlay.innerHTML = `
    <div style="padding:1.5rem;border-radius:9999px;background:rgba(255,255,255,0.1);backdrop-filter:blur(8px);">
      ${Icon("send", { size: 64, class: "animate-pulse" })}
    </div>
    <p style="color:white;margin-top:1rem;font-weight:500;">Sending money...</p>`;
  overlay.querySelectorAll("svg").forEach((s) => (s.style.color = "white"));
  document.body.appendChild(overlay);
  return () => overlay.remove();
}

function showConfirmationModal({ title, amount, details = [], onConfirm, onCancel, icon = "check-circle" }) {
  const primaryColor = Stores.customization.get().primaryColor;
  const overlay = document.createElement("div");
  overlay.className = "overlay";
  overlay.style.display = "flex";
  overlay.style.alignItems = "center";
  overlay.style.justifyContent = "center";
  overlay.style.padding = "1rem";
  overlay.style.zIndex = "1000";
  
  const detailsHtml = details.map(d => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:0.75rem 0;border-bottom:1px solid #f0f0f0;">
      <span style="font-size:0.875rem;color:#6b7280;">${d.label}</span>
      <span style="font-size:0.875rem;font-weight:600;color:#111827;">${d.value}</span>
    </div>
  `).join("");
  
  overlay.innerHTML = `
    <div style="background:white;border-radius:1rem;padding:1.5rem;width:100%;max-width:22rem;box-shadow:0 10px 40px rgba(0,0,0,0.15);">
      <div style="text-align:center;margin-bottom:1.5rem;">
        <div style="width:3rem;height:3rem;border-radius:9999px;background:#f0fdf4;display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;color:${primaryColor};">
          ${Icon(icon, { size: 24 })}
        </div>
        <h2 style="font-size:1rem;font-weight:700;margin:0 0 0.5rem;color:#111827;">${title}</h2>
        <div style="font-size:2rem;font-weight:800;color:#111827;margin-bottom:0.5rem;letter-spacing:-0.01em;">₦${formatMoney(amount)}</div>
      </div>
      <div style="background:#f9fafb;border-radius:0.75rem;padding:1rem;margin-bottom:1.5rem;max-height:10rem;overflow-y:auto;">
        ${detailsHtml || '<p style="text-align:center;color:#9ca3af;font-size:0.875rem;margin:0;">Review details carefully before confirming</p>'}
      </div>
      <div class="flex" style="gap:0.75rem;">
        <button id="confirm-cancel" style="flex:1;padding:0.75rem;border:1.5px solid #d1d5db;border-radius:0.75rem;background:white;font-weight:600;font-size:0.9375rem;cursor:pointer;color:#111827;">Cancel</button>
        <button id="confirm-proceed" style="flex:1;padding:0.75rem;border-radius:0.75rem;color:white;border:none;background:${primaryColor};font-weight:600;font-size:0.9375rem;cursor:pointer;">Continue to PIN</button>
      </div>
    </div>`;
  
  document.body.appendChild(overlay);
  
  overlay.querySelector("#confirm-cancel").addEventListener("click", () => {
    overlay.remove();
    if (onCancel) onCancel();
  });
  
  overlay.querySelector("#confirm-proceed").addEventListener("click", () => {
    overlay.remove();
    if (onConfirm) onConfirm();
  });
}

window.showTransactionReceipt = showTransactionReceipt;
window.showShareReceipt = showShareReceipt;
window.showConfirmationModal = showConfirmationModal;
window.showPinModal = showPinModal;
window.showTransferProgress = showTransferProgress;
