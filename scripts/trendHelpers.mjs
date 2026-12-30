export function deduplicateTrendingRepos(repos) {
  const bySlug = new Map();
  for (const repo of repos || []) {
    const slug = String(repo?.full_name || '').trim().toLowerCase();
    if (!slug) continue;
    const stars = Number(repo?.stargazers_count || 0);
    const prev = bySlug.get(slug);
    if (!prev || stars > Number(prev.stargazers_count || 0)) {
      bySlug.set(slug, repo);
    }
  }
  return Array.from(bySlug.values()).sort(
    (a, b) => Number(b.stargazers_count || 0) - Number(a.stargazers_count || 0),
  );
}

export function escapeMarkdownCell(raw) {
  return String(raw ?? '')
    .replace(/\r?\n/g, ' ')
    .replace(/\|/g, '\\|')
    .trim();
}
