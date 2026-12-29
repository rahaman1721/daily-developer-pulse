import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();

describe('Daily Developer Pulse Automation & Data Integrity', () => {
  it('passes Node syntax verification for fetch-trends.js', () => {
    execFileSync(process.execPath, ['--check', path.join(root, 'scripts', 'fetch-trends.js')]);
  });

  it('validates pulse-history.json structure and DAILY_DIGEST markdown output', () => {
    const historyPath = path.join(root, 'pulse-history.json');
    if (fs.existsSync(historyPath)) {
      const parsed = JSON.parse(fs.readFileSync(historyPath, 'utf8'));
      assert.ok(Array.isArray(parsed) || typeof parsed === 'object');
    }
    const digestPath = path.join(root, 'DAILY_DIGEST.md');
    assert.ok(fs.existsSync(digestPath));
    const md = fs.readFileSync(digestPath, 'utf8');
    assert.match(md, /Daily Developer Pulse/);
  });
});
