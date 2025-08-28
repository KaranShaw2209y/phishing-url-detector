(async () => {
  try {
    const url = location.href;

    const res = await fetch("http://127.0.0.1:8000/check_url", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url })
    });
    if (!res.ok) return;
    const data = await res.json();
    if (data.result !== "phishing") return;

    // Simple overlay banner
    const bar = document.createElement("div");
    bar.textContent = "⚠️ WARNING: Possible phishing page detected!";
    bar.style.position = "fixed";
    bar.style.top = "0";
    bar.style.left = "0";
    bar.style.right = "0";
    bar.style.zIndex = "999999";
    bar.style.padding = "12px";
    bar.style.fontFamily = "system-ui, Arial";
    bar.style.fontWeight = "700";
    bar.style.textAlign = "center";
    bar.style.background = "#ffdddd";
    bar.style.color = "#7a0b0b";
    document.documentElement.appendChild(bar);
  } catch (e) {
    // ignore
  }
})();

