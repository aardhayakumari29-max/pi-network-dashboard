(() => {
  const status = document.querySelector("#connection-status");
  const apiBase = String(window.PI_DASHBOARD_API_BASE || "").replace(/\/$/, "");
  const connect = document.querySelector("#connect-button");
  const refresh = document.querySelector("#refresh-button");
  const account = document.querySelector("#account-name");
  const setStatus = (message) => { if (status) status.textContent = message; };
  let initPromise = null;
  let busy = false;

  async function initPi() {
    if (!window.Pi || typeof window.Pi.init !== "function") {
      throw new Error("Pi SDK नहीं मिला। इस पेज को Pi Browser में खोलें।");
    }
    if (!initPromise) {
      initPromise = Promise.resolve(window.Pi.init({ version: "2.0", sandbox: false }));
    }
    await initPromise;
    if (typeof window.Pi.authenticate !== "function") {
      throw new Error("Pi sign-in उपलब्ध नहीं है। Pi Browser और Developer Portal app setup जाँचें।");
    }
  }

  (async () => {
    try {
      await initPi();
      setStatus("Pi SDK तैयार है। Pi Browser में साइन-इन शुरू किया जा सकता है।");
    } catch (error) {
      setStatus(error?.message || "Pi SDK अभी तैयार नहीं है।");
    }
  })();

  connect?.addEventListener("click", async () => {
    if (busy) return;
    busy = true;
    if (connect) connect.disabled = true;
    if (account) account.textContent = "Connecting…";
    try {
      if (!apiBase) throw new Error("Verification server URL सेट नहीं है।");
      setStatus("Pi SDK शुरू हो रहा है…");
      await initPi();
      setStatus("Pi sign-in approval का इंतज़ार है…");
      const auth = await new Promise((resolve, reject) => {
        const timeoutId = setTimeout(() => {
          reject(new Error("Pi approval screen नहीं खुली। Developer Portal में इस वेबसाइट का App URL verify होना चाहिए; फिर इसे Pi Browser से खोलें।"));
        }, 20000);
        window.Pi.authenticate(["username"], (payment) => {
          console.warn("Unexpected incomplete payment:", payment?.identifier || "unknown");
        }).then(resolve, reject).finally(() => clearTimeout(timeoutId));
      });
      if (!auth?.accessToken) throw new Error("Pi से sign-in token नहीं मिला। दोबारा कोशिश करें।");
      setStatus("Server पर account verification चल रही है…");
      const response = await fetch(`${apiBase}/api/auth/verify`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${auth.accessToken}`,
          Accept: "application/json"
        }
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.verified !== true) {
        throw new Error(result.error || "Pi account verification पूरी नहीं हुई।");
      }
      if (account) account.textContent = result.username || "Verified";
      setStatus("Pi Platform से account verify हो गया। इस पेज पर access token सेव नहीं किया गया।");
    } catch (error) {
      if (account) account.textContent = "Not connected";
      setStatus(error?.message || "Sign-in रद्द हुआ या पूरा नहीं हो सका।");
    } finally {
      busy = false;
      if (connect) connect.disabled = false;
    }
  });

  refresh?.addEventListener("click", () => {
    if (account) account.textContent = "Not connected";
    setStatus("Status refresh हुआ। Live balance, Pi price, mining rate और KYC data इस preview में उपलब्ध नहीं हैं।");
  });
})();