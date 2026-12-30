import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { deduplicateTrendingRepos, escapeMarkdownCell } from '../scripts/trendHelpers.mjs';

describe('Trend Deduplicator & Markdown Cell Sanitizer', () => {
  it('keeps highest-starred repo entry per slug and sorts descending', () => {
    const deduped = deduplicateTrendingRepos([
      { full_name: 'Acme/UI', stargazers_count: 120 },
      { full_name: 'acme/ui', stargazers_count: 450 },
      { full_name: 'Beta/CLI', stargazers_count: 900 },
    ]);

    assert.equal(deduped.length, 2);
    assert.equal(deduped[0]?.full_name, 'Beta/CLI');
    assert.equal(deduped[1]?.stargazers_count, 450);
  });

  it('escapes Markdown table pipes and newlines cleanly', () => {
    assert.equal(escapeMarkdownCell('Fast | Clean\nAgent'), 'Fast \\| Clean Agent');
  });
});
