function setStatus(text, cls) {
  const el = document.getElementById("status");
  el.textContent = text;
  el.className = "badge " + (cls || "");
}

function setURL(u) {
  document.getElementById("url").textContent = u || "No URL";
}

async function check(url) {
  try {
    const res = await fetch("http://127.0.0.1:8000/check_url", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url })
    });
    if (!res.ok) throw new Error("API error");
    const data = await res.json();
    if (data.result === "phishing") {
      setStatus("⚠️ Phishing Detected!", "phishing");
      document.getElementById("hint").textContent =
        "Better close this tab or proceed with extreme caution.";
    } else {
      setStatus("✅ Safe", "safe");
      document.getElementById("hint").textContent =
        "No obvious phishing indicators detected.";
    }
  } catch (e) {
    setStatus("Backend Offline?", "offline");
    document.getElementById("hint").textContent =
      "Start the server: uvicorn backend.app:app --reload";
  }
}

chrome.tabs.query({ active: true, lastFocusedWindow: true }, (tabs) => {
  const url = tabs && tabs[0] ? tabs[0].url : "";
  setURL(url);

  // Some pages (chrome://, chrome web store) are restricted
  if (!url || url.startsWith("chrome://") || url.startsWith("edge://")) {
    setStatus("Restricted page", "offline");
    document.getElementById("hint").textContent =
      "Open a normal website, then click the extension.";
    return;
  }

  check(url);
});
