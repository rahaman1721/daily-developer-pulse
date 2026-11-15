// scripts/fetch-trends.js
// Automated tech pulse fetcher: queries GitHub Search API for trending React, TypeScript & AI repositories.
// Uses native fetch (Node.js 18+). Zero external dependencies.

const fs = require('fs');
const path = require('path');

const headers = {
  'User-Agent': 'DailyDeveloperPulse-Bot',
  'Accept': 'application/vnd.github.v3+json'
};

// If running in GitHub Actions with GITHUB_TOKEN, use it to avoid rate limits
if (process.env.GITHUB_TOKEN) {
  headers['Authorization'] = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function fetchJSON(url) {
  try {
    const res = await fetch(url, { headers });
    if (!res.ok) {
      console.warn(`Warning: ${url} returned status ${res.status}`);
      return null;
    }
    return await res.json();
  } catch (err) {
    console.error(`Fetch error for ${url}:`, err.message);
    return null;
  }
}

async function getTrends() {
  const today = new Date();
  const dateStr = today.toISOString().split('T')[0];
  const istTime = new Date(today.getTime() + (5.5 * 60 * 60 * 1000)).toISOString().replace('T', ' ').substring(0, 19) + ' IST';

  console.log(`[${dateStr}] Fetching tech trends...`);

  // Query 1: React & TypeScript top active repositories
  const reactData = await fetchJSON(
    'https://api.github.com/search/repositories?q=react+language:typescript+stars:>500&sort=updated&order=desc&per_page=5'
  );

  // Query 2: AI / LLM active repositories
  const aiData = await fetchJSON(
    'https://api.github.com/search/repositories?q=ai+llm+language:python+stars:>500&sort=updated&order=desc&per_page=5'
  );

  const reactRepos = (reactData && reactData.items) ? reactData.items : [];
  const aiRepos = (aiData && aiData.items) ? aiData.items : [];

  // Generate DAILY_DIGEST.md
  let markdown = `# 📡 Daily Developer Pulse — ${dateStr}\n\n`;
  markdown += `> Automated ecosystem intelligence tracking top open-source projects across **React, TypeScript & AI**.\n`;
  markdown += `> **Last Synchronized:** \`${istTime}\` (Automated via GitHub Actions Cron)\n\n`;
  markdown += `---\n\n`;

  markdown += `## ⚛️ Trending React & TypeScript Repositories\n\n`;
  markdown += `| Repository | Description | Stars | Forks | Primary Language |\n`;
  markdown += `|:---|:---|:---|:---|:---|\n`;

  if (reactRepos.length > 0) {
    for (const r of reactRepos) {
      const desc = r.description ? r.description.replace(/\|/g, '-').substring(0, 80) + '...' : 'No description provided';
      markdown += `| [**${r.name}**](${r.html_url}) | ${desc} | ⭐ ${r.stargazers_count.toLocaleString()} | 🍴 ${r.forks_count.toLocaleString()} | \`${r.language || 'TypeScript'}\` |\n`;
    }
  } else {
    markdown += `| *Ecosystem data updating...* | - | - | - | - |\n`;
  }

  markdown += `\n---\n\n`;
  markdown += `## 🤖 Trending AI & Machine Learning Repositories\n\n`;
  markdown += `| Repository | Description | Stars | Forks | Primary Language |\n`;
  markdown += `|:---|:---|:---|:---|:---|\n`;

  if (aiRepos.length > 0) {
    for (const r of aiRepos) {
      const desc = r.description ? r.description.replace(/\|/g, '-').substring(0, 80) + '...' : 'No description provided';
      markdown += `| [**${r.name}**](${r.html_url}) | ${desc} | ⭐ ${r.stargazers_count.toLocaleString()} | 🍴 ${r.forks_count.toLocaleString()} | \`${r.language || 'Python'}\` |\n`;
    }
  } else {
    markdown += `| *Ecosystem data updating...* | - | - | - | - |\n`;
  }

  markdown += `\n---\n\n`;
  markdown += `## 💡 Daily Engineering Takeaway\n\n`;
  
  const tips = [
    "**Architectural Decoupling:** Keep server-side business rules out of client components. Always enforce authorization and schema validation at the API edge.",
    "**Offline-First Resilience:** In mobile applications, prefer local caching (SQLite or encrypted LocalStorage) before dispatching network requests to ensure seamless offline UX.",
    "**Perceived Performance:** Replace indeterminate spinners with structured milestone meters or skeleton layouts to reduce user abandonment during long-running tasks.",
    "**Design Tokens:** Semantic color tokens and strict 8pt spacing grids ensure seamless alignment between Figma design handoffs and Tailwind CSS frontend implementations.",
    "**Clean API Contracts:** Avoid exposing internal database models directly in response bodies. Use structured DTOs (Data Transfer Objects) with versioned endpoints."
  ];

  const dayIndex = today.getDate() % tips.length;
  markdown += `${tips[dayIndex]}\n\n`;
  markdown += `---\n\n`;
  markdown += `*Generated automatically by [Daily Developer Pulse Bot](https://github.com/rahaman1721/daily-developer-pulse) powered by GitHub Actions.*\n`;

  // Write file
  const digestPath = path.join(__dirname, '..', 'DAILY_DIGEST.md');
  fs.writeFileSync(digestPath, markdown, 'utf8');
  console.log(`Successfully generated ${digestPath}`);

  // Write history log
  const historyPath = path.join(__dirname, '..', 'data', 'pulse-history.json');
  let history = [];
  if (fs.existsSync(historyPath)) {
    try {
      history = JSON.parse(fs.readFileSync(historyPath, 'utf8'));
    } catch (e) {
      history = [];
    }
  }

  history.unshift({
    date: dateStr,
    timestamp: istTime,
    reactTop: reactRepos[0] ? reactRepos[0].full_name : null,
    aiTop: aiRepos[0] ? aiRepos[0].full_name : null
  });

  // Keep last 30 entries
  if (history.length > 30) history = history.slice(0, 30);

  fs.writeFileSync(historyPath, JSON.stringify(history, null, 2), 'utf8');
  console.log(`Updated history log (${history.length} records).`);
}

getTrends().catch(err => {
  console.error("Execution error:", err);
  process.exit(1);
});
