import globals from "globals";
import eslintReact from "@eslint-react/eslint-plugin";
import css from "@eslint/css";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { files: ["**/*.js"], languageOptions: { sourceType: "script" } },
  { files: ["**/*.{js,mjs,cjs,jsx}"], languageOptions: { globals: globals.browser } },
  eslintReact.configs.recommended,
  { files: ["**/*.css"], plugins: { css }, language: "css/css" },
]);
