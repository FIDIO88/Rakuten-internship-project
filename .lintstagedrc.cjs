/**
 * Lint-staged config for monorepo (bun workspaces)
 * - Frontend: ESLint --fix + Prettier (run in package CWD)
 * - Backend: Prettier only
 * - Common text formats: Prettier
 */

const toPosix = (p) => p.replace(/\\/g, "/");
const q = (p) => `"${p}"`;

/** @type {import('lint-staged').Config} */
module.exports = {
  // Frontend: ESLint (flat config) → Prettier, no cd
  "frontend/**/*.{js,jsx,ts,tsx}": (files) => {
    const list = files.map((f) => q(toPosix(f))).join(" ");
    if (!list) return [];
    return [
      // ESLint v9 (flat config): --cwd は無効。--config で明示指定
      `bunx eslint --fix --max-warnings=0 --config frontend/eslint.config.mjs ${list}`,
      // Prettier はフロントの設定/プラグインを解決
      `bunx prettier --write --config frontend/.prettierrc --plugin-search-dir frontend ${list}`,
    ];
  },

  // Backend: run Prettier without cd
  "backend/app/**/*.{js,jsx,ts,tsx}": (files) => {
    const list = files.map((f) => q(toPosix(f))).join(" ");
    if (!list) return [];
    return [`bunx prettier --write ${list}`];
  },

  // Common formats anywhere in the repo (docs/ 含む)
  "**/*.{md,css,scss,html,json,yml,yaml}": ["bunx prettier --write"],
};
