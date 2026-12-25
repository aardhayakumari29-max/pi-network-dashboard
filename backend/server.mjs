import { createServer } from "node:http";

const PORT = Number(process.env.PORT || 8787);
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "";
const PI_ME_URL = "https://api.minepi.com/v2/me";
const rate = new Map();

function send(res, status, body, origin = "") {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
    ...(origin ? { "access-control-allow-origin": origin, "vary": "Origin" } : {})
  });
  res.end(JSON.stringify(body));
}

function allowedOrigin(req) {
  const origin = req.headers.origin || "";
  return ALLOWED_ORIGIN && origin === ALLOWED_ORIGIN ? origin : "";
}

const server = createServer(async (req, res) => {
  const origin = allowedOrigin(req);
  if (req.headers.origin && !origin) return send(res, 403, { error: "Origin not allowed." });

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "access-control-allow-origin": origin,
      "access-control-allow-methods": "POST, GET, OPTIONS",
      "access-control-allow-headers": "Authorization, Content-Type",
      "access-control-max-age": "600",
      "vary": "Origin"
    });
    return res.end();
  }

  const url = new URL(req.url || "/", "http://localhost");
  if (req.method === "GET" && url.pathname === "/") {
    return send(res, 200, {
      ok: true,
      service: "pi-network-dashboard-api",
      status: "running",
      message: "Pi Network Dashboard API is online.",
      endpoints: { health: "GET /health", piSignInVerification: "POST /api/auth/verify" }
    }, origin);
  }
  if (req.method === "GET" && url.pathname === "/health") {
    return send(res, 200, { ok: true, service: "pi-auth-verifier" }, origin);
  }
  if (req.method !== "POST" || url.pathname !== "/api/auth/verify") {
    return send(res, 404, { error: "Not found." }, origin);
  }

  const ip = req.socket.remoteAddress || "unknown";
  const now = Date.now();
  const entry = rate.get(ip) || { start: now, count: 0 };
  if (now - entry.start > 60_000) { entry.start = now; entry.count = 0; }
  entry.count += 1;
  rate.set(ip, entry);
  if (rate.size > 5000) rate.delete(rate.keys().next().value);
  if (entry.count > 20) return send(res, 429, { error: "Too many attempts. Try again shortly." }, origin);

  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (!token || token.length > 4096 || /\s/.test(token)) {
    return send(res, 400, { error: "A valid Pi access token is required." }, origin);
  }

  try {
    const piResponse = await fetch(PI_ME_URL, {
      method: "GET",
      headers: { authorization: `Bearer ${token}`, accept: "application/json" },
      signal: AbortSignal.timeout(8000)
    });
    if (piResponse.status === 401 || piResponse.status === 403) {
      return send(res, 401, { error: "Pi could not verify this sign-in. Please try again." }, origin);
    }
    if (!piResponse.ok) {
      return send(res, 502, { error: "Pi verification is temporarily unavailable." }, origin);
    }
    const verified = await piResponse.json();
    if (typeof verified.uid !== "string" || typeof verified.username !== "string") {
      return send(res, 502, { error: "Pi returned an unexpected verification response." }, origin);
    }
    return send(res, 200, { verified: true, uid: verified.uid, username: verified.username }, origin);
  } catch {
    return send(res, 502, { error: "Could not reach Pi verification service. Please retry." }, origin);
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Pi auth verifier listening on port ${PORT}`);
});
