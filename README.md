<div align="center">
  <img src="assets/animated-banner.svg" width="100%" alt="Daily Developer Pulse Intelligence" />
</div>

# 📡 Daily Developer Pulse — Automated Ecosystem Intelligence

[![Latest Digest](https://img.shields.io/badge/Latest_Digest-2026--12--06-10B981?style=for-the-badge&logo=githubactions&logoColor=white)](DAILY_DIGEST.md)
[![Runtime](https://img.shields.io/badge/Runtime-Node.js_20-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![Automation](https://img.shields.io/badge/Automation-GitHub_Actions_Cron-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)](https://github.com/features/actions)
[![Status](https://img.shields.io/badge/Status-100%25_Cloud--Native-success?style=for-the-badge)]()

An automated, serverless developer intelligence pipeline engineered with **GitHub Actions**. Every morning at **04:00 UTC (09:30 AM IST)**, the automated cron workflow executes cloud-side to query the GitHub Search API, analyze emerging repositories across **React, TypeScript & AI**, generate an ecosystem intelligence report, and automatically persist the results.

👉 **[Read Today's Complete Report (DAILY_DIGEST.md)](DAILY_DIGEST.md)**

---

## ⚙️ Cloud-Native Automation Architecture

```mermaid
flowchart LR
    Cron["GitHub Actions Cron (04:00 UTC / 09:30 IST)"] --> Runner["Ubuntu-Latest Runner (Node.js 20)"]
    Runner --> Script["scripts/fetch-trends.js"]
    Script -->|"Query Trending React & TS"| GitHubAPI["GitHub REST Search API v3"]
    Script -->|"Query Trending AI & ML"| GitHubAPI
    GitHubAPI --> Generator["Markdown & Telemetry Aggregator"]
    Generator --> Digest["DAILY_DIGEST.md"]
    Generator --> History["data/pulse-history.json"]
    Digest --> Commit["Auto-Commit & Push via GitHub Actions"]
    History --> Commit
```

---

## 🛠️ Technology Stack

| Layer | Technology |
|:--|:--|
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
