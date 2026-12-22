// Cloudflare Worker: real bank account name lookup via Paystack.
// Deploy with: wrangler deploy. Set the secret with: wrangler secret put PAYSTACK_SECRET_KEY
// The secret key never goes in the website code.

const ALLOWED_ORIGINS = [
  "https://flexia-website.github.io",
  "http://localhost:8080",
];

function cors(origin) {
  const allowed = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    "Access-Control-Allow-Origin": allowed,
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") return new Response(null, { headers: cors(origin) });

    const url = new URL(request.url);
    const accountNumber = (url.searchParams.get("account_number") || "").replace(/\D/g, "");
    const bankCode = (url.searchParams.get("bank_code") || "").replace(/\D/g, "");

    if (accountNumber.length !== 10 || !bankCode) {
      return json({ success: false, error: "Invalid account number or bank" }, 400, origin);
    }

    try {
      const res = await fetch(
        `https://api.paystack.co/bank/resolve?account_number=${accountNumber}&bank_code=${bankCode}`,
        { headers: { Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}` } }
      );
      const data = await res.json();
      if (!res.ok || !data.status) {
        return json({ success: false, error: data.message || "Account not found" }, 404, origin);
      }
      return json({
        success: true,
        account_name: data.data.account_name,
        account_number: data.data.account_number,
        bank_code: bankCode,
      }, 200, origin);
    } catch (err) {
      return json({ success: false, error: "Verification service unavailable" }, 502, origin);
    }
  },
};

function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...cors(origin) },
  });
}
