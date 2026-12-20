// Login screen is fixed to the viewport and never scrolls; other screens scroll normally.
const syncLoginRoute = () => document.documentElement.classList.toggle("login-route", (location.hash.slice(1) || "/") === "/");
window.addEventListener("hashchange", syncLoginRoute); syncLoginRoute();
// Amount fields accept decimals: digits plus one dot, up to 2 decimal places.
document.addEventListener("input", (e) => {
  const t = e.target;
  if (!t || t.id !== "amount-input") return;
  let v = t.value.replace(/[^0-9.]/g, "");
  const dot = v.indexOf(".");
  if (dot !== -1) v = v.slice(0, dot + 1) + v.slice(dot + 1).replace(/\./g, "").slice(0, 2);
  if (v !== t.value) { const pos = t.selectionStart; t.value = v; t.setSelectionRange(pos, pos); }
}, true); // capture: clean the value before the page reads it

// Tint the Android status bar to match the page (grey on the dashboard, white elsewhere).
function syncStatusBar() {
  const path = location.hash.slice(1) || "/";
  const color = path.startsWith("/dashboard") ? "#F5F6F8" : "#FFFFFF";
  try { if (window.OPayNative) window.OPayNative.setStatusBar(color); } catch (e) {}
}
window.addEventListener("hashchange", syncStatusBar);
window.addEventListener("load", syncStatusBar);

// ---- Route registration ----
Router.register("/", renderLoginPage);
Router.register("/dashboard", renderDashboard);
Router.register("/me", renderMePage);
Router.register("/rewards", renderRewardsPage);
Router.register("/finance", renderFinancePage);
Router.register("/cards", renderCardsPage);
Router.register("/to-opay", renderToOpayPage);
Router.register("/to-bank", renderToBankPage);
Router.register("/withdraw", renderWithdrawPage);
Router.register("/airtime", renderAirtimePage);
Router.register("/data", renderDataPage);
Router.register("/betting", renderBettingPage);
Router.register("/tv", renderTvPage);
Router.register("/loan", renderLoanPage);
Router.register("/safebox", renderSafeboxPage);
Router.register("/spend-save", renderSpendSavePage);
Router.register("/safebox/deposit", renderSafeboxDepositPage);
Router.register("/safebox/withdraw", renderSafeboxWithdrawPage);
Router.register("/safebox/interests", renderSafeboxInterestsPage);
Router.register("/safebox/settings", renderSafeboxSettingsPage);
Router.register("/safebox/autosave", renderSafeboxAutosavePage);
Router.register("/safebox/withdrawal-schedule", renderSafeboxWithdrawalSchedulePage);
Router.register("/transaction-history", renderTransactionHistoryPage);
Router.register("/notifications", renderNotificationsPage);
Router.register("/invitation", renderInvitationPage);
Router.register("/play4achild", renderPlay4achildPage);
Router.register("/qr-code", renderQrCodePage);
Router.register("/help", renderHelpPage);
Router.register("/more", renderMorePage);
Router.register("/customization", renderCustomizationPage);
Router.setNotFound(renderNotFoundPage);

Router.render();

// Fade out the launch splash screen once the app has mounted.
window.addEventListener("DOMContentLoaded", () => {
  const splash = document.getElementById("app-splash");
  if (!splash) return;
  setTimeout(() => {
    splash.style.opacity = "0";
    setTimeout(() => splash.remove(), 400);
  }, 1100);
});
