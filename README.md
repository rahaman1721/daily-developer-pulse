# 📡 Daily Developer Pulse — Automated Ecosystem Intelligence

[![Daily Automation](https://github.com/rahaman1721/daily-developer-pulse/actions/workflows/daily-digest.yml/badge.svg)](https://github.com/rahaman1721/daily-developer-pulse/actions/workflows/daily-digest.yml)
[![Runtime](https://img.shields.io/badge/Runtime-Node.js_20-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![Automation](https://img.shields.io/badge/Automation-GitHub_Actions_Cron-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)](https://github.com/features/actions)
[![License](https://img.shields.io/badge/Status-100%25_Cloud--Native-success?style=for-the-badge)]()

An automated, serverless developer intelligence pipeline engineered with **GitHub Actions**. Every morning at **04:00 UTC (09:30 AM IST)**, the automated cron workflow executes cloud-side to query the GitHub Search API, analyze emerging repositories across **React, TypeScript & AI**, generate an ecosystem intelligence report, and automatically persist the results.

---

## 📑 Latest Daily Digest

👉 **[Read Today's Complete Report (DAILY_DIGEST.md)](DAILY_DIGEST.md)**

---

## ⚙️ How It Works (Cloud-Native Architecture)

```
GitHub Actions Cloud Runner (Ubuntu-Latest)
       │
       ├── 1. Triggered on Schedule (cron: '0 4 * * *' / 09:30 AM IST)
       │
       ├── 2. Executes node scripts/fetch-trends.js
       │      ├── Queries GitHub REST API for top trending React & TS repos
       │      ├── Queries GitHub REST API for trending AI & Machine Learning repos
       │      └── Assembles structured Markdown table with star telemetry
       │
       ├── 3. Persists Historical Snapshot into data/pulse-history.json
       │
       └── 4. Authenticates & Pushes Commits via GitHub Actions Secrets
```

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Automation & CI/CD** | GitHub Actions Cron Schedule, Workflow Dispatch |
| **Execution Runtime** | Node.js v20 (Native Fetch API, zero third-party dependencies) |
| **Data Sources** | GitHub REST Search API v3 |
| **Output Formats** | Dynamic Markdown (`DAILY_DIGEST.md`), JSON Snapshot (`pulse-history.json`) |

---

## 🚀 Running Locally or Triggering Manually

### Run Locally:
```bash
git clone https://github.com/rahaman1721/daily-developer-pulse.git
cd daily-developer-pulse
node scripts/fetch-trends.js
```

### Trigger in GitHub:
Navigate to the **[Actions tab](https://github.com/rahaman1721/daily-developer-pulse/actions)**, select **"Daily Developer Pulse Automation"**, and click **"Run workflow"**.

---

**Obaidhur Rahaman** | [rahaman1721.framer.website](https://rahaman1721.framer.website) | [LinkedIn](https://www.linkedin.com/in/obaidhur-rahaman-1721z) | [GitHub](https://github.com/rahaman1721)
