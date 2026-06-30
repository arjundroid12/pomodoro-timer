/* Pomodoro Timer — with Chart.js stats and notifications */
(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const STATS_KEY = "pomodoro.stats";
  const THEME_KEY = "pomodoro.theme";

  let mode = "work";
  let duration = 25 * 60;  // seconds
  let remaining = duration;
  let running = false;
  let interval = null;

  const loadStats = () => {
    try { return JSON.parse(localStorage.getItem(STATS_KEY) || "{}"); }
    catch { return {}; }
  };
  const saveStats = (s) => localStorage.setItem(STATS_KEY, JSON.stringify(s));

  const todayKey = () => new Date().toISOString().slice(0, 10);

  function recordPomodoro() {
    const s = loadStats();
    const key = todayKey();
    s[key] = (s[key] || 0) + 1;
    saveStats(s);
    updateStats();
    notify("Pomodoro complete! 🍅", "Time for a break.");
  }

  function updateStats() {
    const s = loadStats();
    const today = s[todayKey()] || 0;
    $("#todayCount").textContent = today;
    $("#focusTime").textContent = (today * 25) + "m";

    // This week (last 7 days)
    let weekTotal = 0;
    const last7 = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000);
      const k = d.toISOString().slice(0, 10);
      const count = s[k] || 0;
      weekTotal += count;
      last7.push({ date: d, count });
    }
    $("#weekCount").textContent = weekTotal;
    renderChart(last7);
  }

  let chartInstance = null;
  function renderChart(data) {
    const ctx = $("#chart").getContext("2d");
    if (chartInstance) chartInstance.destroy();
    chartInstance = new Chart(ctx, {
      type: "bar",
      data: {
        labels: data.map((d) => d.date.toLocaleDateString([], { weekday: "short" })),
        datasets: [{
          label: "Pomodoros",
          data: data.map((d) => d.count),
          backgroundColor: "#ef4444",
          borderRadius: 6,
        }],
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, ticks: { precision: 0, color: "#94a3b8" } },
          x: { ticks: { color: "#94a3b8" } },
        },
      },
    });
  }

  function notify(title, body) {
    if (Notification.permission === "granted") {
      new Notification(title, { body });
    } else if (Notification.permission !== "denied") {
      Notification.requestPermission().then((p) => {
        if (p === "granted") new Notification(title, { body });
      });
    }
  }

  function updateDisplay() {
    const m = Math.floor(remaining / 60).toString().padStart(2, "0");
    const s = (remaining % 60).toString().padStart(2, "0");
    $("#timeDisplay").textContent = `${m}:${s}`;
    const progress = ((duration - remaining) / duration) * 100;
    $("#progressBar").style.width = `${progress}%`;
    document.title = `${m}:${s} · ${mode === "work" ? "🍅" : "☕"} Pomodoro`;
  }

  function start() {
    if (running) return;
    running = true;
    $("#startBtn").disabled = true;
    $("#pauseBtn").disabled = false;
    if (Notification.permission === "default") Notification.requestPermission();
    interval = setInterval(() => {
      remaining--;
      updateDisplay();
      if (remaining <= 0) {
        clearInterval(interval);
        running = false;
        if (mode === "work") recordPomodoro();
        else notify("Break over! ☕", "Back to work!");
        reset();
      }
    }, 1000);
  }

  function pause() {
    if (!running) return;
    running = false;
    clearInterval(interval);
    $("#startBtn").disabled = false;
    $("#startBtn").textContent = "▶ Resume";
    $("#pauseBtn").disabled = true;
  }

  function reset() {
    clearInterval(interval);
    running = false;
    remaining = duration;
    $("#startBtn").disabled = false;
    $("#startBtn").textContent = "▶ Start";
    $("#pauseBtn").disabled = true;
    updateDisplay();
  }

  function setMode(newMode, mins) {
    mode = newMode;
    duration = mins * 60;
    remaining = duration;
    document.querySelectorAll(".mode-btn").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.mode === newMode);
    });
    const labels = { work: "Work time — stay focused!", short: "Short break — relax!", long: "Long break — recharge!" };
    $("#modeLabel").textContent = labels[newMode];
    reset();
  }

  // Event listeners
  document.querySelectorAll(".mode-btn").forEach((b) => {
    b.addEventListener("click", () => setMode(b.dataset.mode, parseInt(b.dataset.duration)));
  });
  $("#startBtn").addEventListener("click", start);
  $("#pauseBtn").addEventListener("click", pause);
  $("#resetBtn").addEventListener("click", reset);
  $("#applyCustom").addEventListener("click", () => {
    const mins = parseInt($("#customMinutes").value);
    if (mins >= 1 && mins <= 120) {
      duration = mins * 60;
      remaining = duration;
      mode = "work";
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("is-active"));
      $("#modeLabel").textContent = `Custom work session (${mins}m)`;
      reset();
    }
  });

  // Theme
  const applyTheme = (t) => {
    document.documentElement.setAttribute("data-theme", t);
    $("#themeToggle").textContent = t === "light" ? "☀️" : "🌙";
  };
  const saved = localStorage.getItem(THEME_KEY);
  applyTheme(saved || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
  $("#themeToggle").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") || "dark";
    const next = cur === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });

  // Init
  updateDisplay();
  updateStats();
})();
