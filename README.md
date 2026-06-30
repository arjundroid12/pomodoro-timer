# Pomodoro Timer

> Pomodoro technique timer with custom durations, daily/weekly stats charts, and desktop notifications.

![CI](https://github.com/arjundroid12/pomodoro-timer/actions/workflows/ci.yml/badge.svg)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

## ✨ Features

- **3 modes** — Work (25m), Short break (5m), Long break (15m)
- **Custom duration** — set any work length from 1-120 minutes
- **Progress bar** — visual countdown
- **Stats** — today's count, this week's count, total focus minutes
- **7-day bar chart** — Chart.js visualization of pomodoros per day
- **Desktop notifications** — alerted when timer completes
- **Document title shows time** — see countdown even in other tabs
- **Auto-saves stats** to localStorage

## 🚀 Live Demo

| Host | URL | Notes |
|------|-----|-------|
| 🥇 Surge.sh | https://arjun-pomodoro.surge.sh | Bangalore edge — best for India |
| 🥈 GitHub Pages | https://arjundroid12.github.io/pomodoro-timer/ | May be blocked by some Indian ISPs |

## 🛠️ Tech Stack

- Vanilla HTML/CSS/JS
- [Chart.js](https://www.chartjs.org/) via CDN for the stats chart
- Web Notifications API
- `localStorage` for stats

## 📦 Run Locally

```bash
git clone https://github.com/arjundroid12/pomodoro-timer.git
cd pomodoro-timer
python3 -m http.server 8000
```

## 📄 License

MIT © Arjun Vashishtha
