// 部署完 Google Apps Script 後，將「網頁應用程式 URL」貼到這裡
const GAS_API_URL = "https://script.google.com/macros/s/AKfycbwUDCCbL-RCJu306auxlaxPWBTJXOdZRZEtrHXgN25mti1ueJlSZCsQMczvvTyvUD41dQ/exec";

// 使用 text/plain 傳送 JSON，避免 GitHub Pages 呼叫 GAS 時觸發 CORS 預檢 (OPTIONS) 失敗
async function apiPost(payload) {
  if (!GAS_API_URL || GAS_API_URL.includes("請替換為你的部署ID")) {
    throw new Error("尚未於 config.js 設定 GAS_API_URL。");
  }
  const res = await fetch(GAS_API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    throw new Error("網路連線異常（HTTP " + res.status + "）");
  }
  return await res.json();
}

// 防止 XSS 的 HTML 跳脫工具
function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// 深色／淺色模式初始化與切換（沿用 Bootstrap 5.3 data-bs-theme）
function initThemeToggle(btnId) {
  const saved = localStorage.getItem("student_grade_theme") || "light";
  applyTheme(saved, btnId);
  const btn = document.getElementById(btnId);
  if (btn) {
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-bs-theme");
      const next = current === "dark" ? "light" : "dark";
      localStorage.setItem("student_grade_theme", next);
      applyTheme(next, btnId);
    });
  }
}

function applyTheme(theme, btnId) {
  document.documentElement.setAttribute("data-bs-theme", theme);
  const btn = document.getElementById(btnId);
  if (btn) {
    btn.textContent = theme === "dark" ? "☀️ 淺色模式" : "🌙 深色模式";
  }
}
