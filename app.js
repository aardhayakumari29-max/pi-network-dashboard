(() => {
  const status = document.querySelector("#connection-status");
  const apiBase = String(window.PI_DASHBOARD_API_BASE || "").replace(/\/$/, "");
  const connect = document.querySelector("#connect-button");
  const refresh = document.querySelector("#refresh-button");
  const account = document.querySelector("#account-name");
  const setStatus = (message) => { if (status) status.textContent = message; };
  const piReady = () => Boolean(window.Pi && typeof window.Pi.init === "function");
  let initialized = false;

  function initPi() {
    if (!piReady()) return false;
    if (!initialized) {
      window.Pi.init({ version: "2.0", sandbox: true });
      initialized = true;
    }
    return true;
  }

  try {
    setStatus(initPi()
      ? "Pi SDK detected · Testnet sandbox is enabled. Sign-in is ready for backend verification."
      : "Preview mode · Open this site in Pi Browser after HTTPS hosting.");
  } catch {
    setStatus("Pi SDK could not initialize. Check the Pi Browser and app configuration.");
  }

  connect?.addEventListener("click", async () => {
    if (!apiBase) {
      setStatus("Pi sign-in backend is not hosted yet. This preview cannot verify an account until the backend is deployed and configured.");
      return;
    }
    if (!initPi() || typeof window.Pi.authenticate !== "function") {
      setStatus("Pi sign-in is available inside Pi Browser. This browser preview cannot start authentication.");
      return;
    }
    connect.disabled = true;
    if (account) account.textContent = "Verifying…";
    setStatus("Waiting for Pi sign-in approval…");
    try {
      const auth = await window.Pi.authenticate(["username"], () => {});
      if (!auth?.accessToken) throw new Error("Pi did not return an access token.");
      const response = await fetch(`${apiBase}/api/auth/verify`, {
        method: "POST",
        headers: { Authorization: `Bearer ${auth.accessToken}`, Accept: "application/json" }
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.verified !== true) {
        throw new Error(result.error || "Server-side verification is not configured yet.");
      }
      if (account) account.textContent = result.username;
      setStatus("Verified with Pi Platform API. Your access token is not saved in this browser.");
    } catch (error) {
      if (account) account.textContent = "Not connected";
      setStatus(error?.message || "Sign-in was cancelled or could not be completed.");
    } finally {
      connect.disabled = false;
    }
  });

  refresh?.addEventListener("click", () => {
    if (account && account.textContent !== "Not connected") account.textContent = "Not connected";
    setStatus("Status refreshed · No wallet balance, price, mining rate, or KYC data is connected.");
  });
})();
