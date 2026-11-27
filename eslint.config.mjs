// @ts-check
import eslint from "@eslint/js";
import tseslint from "typescript-eslint";
import playwright from "eslint-plugin-playwright";

export default tseslint.config(
  {
    ignores: ["node_modules", "test-results", "out", "app", "mock-tms"],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["test/**/*.ts", "playwright.config.ts"],
    extends: [playwright.configs["flat/recommended"]],
    languageOptions: {
      parserOptions: {
        // Type-aware linting backed by tsconfig.json
        projectService: true,
      },
    },
    rules: {
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/await-thenable": "error",
      "playwright/no-wait-for-timeout": "error",
    },
  },
);
