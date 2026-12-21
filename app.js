(() => {
  const status = document.querySelector("#connection-status");
  const connect = document.querySelector("#connect-button");
  const refresh = document.querySelector("#refresh-button");
  const setStatus = (message) => { if (status) status.textContent = message; };
  const piReady = () => Boolean(window.Pi && typeof window.Pi.init === "function");
  if (piReady()) {
    try {
      window.Pi.init({ version: "2.0", sandbox: true });
      setStatus("Pi SDK detected · Testnet sandbox is enabled. Sign-in verification still needs the secure backend.");
    } catch (_) {
      setStatus("Pi SDK loaded, but initialization did not complete. Check the app configuration.");
    }
  } else {
    setStatus("Preview mode · Open this site inside the Pi Browser after secure hosting and app setup.");
  }
  connect?.addEventListener("click", () => {
    if (!piReady()) {
      setStatus("Pi sign-in is not available in this browser preview. Use Pi Browser after HTTPS hosting is configured.");
      return;
    }
    setStatus("Pi SDK is ready. Authentication is not enabled until the server-side token verification endpoint is added.");
  });
  refresh?.addEventListener("click", () => {
    setStatus("Dashboard checked · No live network or wallet data is connected yet.");
  });
})();