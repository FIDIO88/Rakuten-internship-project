// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    // Monorepo/app-router: prevent next plugin from looking for pages/ at repo root
    settings: {
      next: {
        rootDir: [__dirname],
      },
    },
    rules: {
      // We use the App Router (no pages/). Disable this rule to avoid false errors.
      "next/no-html-link-for-pages": "off",
    },
  },
  ...storybook.configs["flat/recommended"],
];

export default eslintConfig;
