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

## 👨‍💻 Author, Engineering Scope & Hiring Availability

**Obaidhur Rahaman** — **DevOps & Automation Engineer (Node.js · GitHub Actions Cron · REST API)**  
**Education:** B.E. ECE (Anna University Regional Campus Madurai) · Diploma CSE · Webflow & UI/UX Certified  
**Languages:** Tamil · English · Hindi  

- **Project Verified Impact (`daily-developer-pulse`):** Automated serverless intelligence pipeline running daily at 04:00 UTC to track and snapshot trending React, TypeScript & AI ecosystems.
- **Career Transition — Immediate Joining (Currently Working):** Seeking a stronger **career growth opportunity** and ready for an **immediate / fast-track transition** across full-time, hybrid, on-site, or remote roles:
  - **Priority 1 (India):** **Chennai · Madurai · Coimbatore · Tamil Nadu · Bengaluru**
  - **Priority 2 (APAC):** **Singapore** *(Open to relocation / remote)*
  - **Priority 3 (GCC):** **Dubai (UAE) · Abu Dhabi · Saudi Arabia (Riyadh / Jeddah / KSA)**

<div align="center">

[![Career Switch](https://img.shields.io/badge/Career_Switch-Immediate_Transition-10B981?style=for-the-badge&logo=checkmarx&logoColor=white)](mailto:rahaman171920@gmail.com)
[![Portfolio](https://img.shields.io/badge/Portfolio-rahaman1721.framer.website-6366F1?style=for-the-badge&logo=framer&logoColor=white)](https://rahaman1721.framer.website)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-obaidhur--rahaman--1721z-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/obaidhur-rahaman-1721z)
[![Email](https://img.shields.io/badge/Email-rahaman171920@gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:rahaman171920@gmail.com)

<br/>

[![GitHub Profile](https://img.shields.io/badge/Explore_All_Repositories-github.com%2Frahaman1721-0F172A?style=for-the-badge&logo=github&logoColor=white)](https://github.com/rahaman1721)

</div>

### 🔍 ATS Search Tags & Hiring Hashtags
#GitHubActions #NodeJS #Automation #DevOps #React #TypeScript #AI #ChennaiJobs #MaduraiJobs #SingaporeJobs #DubaiJobs #SaudiArabiaJobs #ImmediateJoiner

<div align="center">
  <sub>Designed, Engineered & Security-Verified by Obaidhur Rahaman © 2026</sub>
</div>
