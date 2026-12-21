import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";
import eslintConfigPrettier from "eslint-config-prettier/flat";

export default defineConfig(
  // 1. Never lint these folders (build output, test coverage)
  globalIgnores(["dist", "coverage"]),

  {
    files: ["**/*.{js,ts}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.strict,
      tseslint.configs.stylistic,
      // 2. Must be last: switches off rules that fight with Prettier
      eslintConfigPrettier,
    ],
    languageOptions: {
      // 3. Tell ESLint that browser globals like document and window exist
      globals: globals.browser,
    },
  },
);
