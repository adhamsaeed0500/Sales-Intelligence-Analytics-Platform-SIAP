// eslint.config.js

import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import eslintConfigPrettier from "eslint-config-prettier";

export default [
  js.configs.recommended,
  eslintConfigPrettier,

  {
    files: ["**/*.{js,jsx}"],

    languageOptions: {
      ecmaVersion: "latest",

      sourceType: "module",

      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },

    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },

    rules: {
      // Variables
      "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],

      // Equality
      eqeqeq: ["error", "always"],

      // Debugging
      "no-console": "warn",
      "no-debugger": "error",

      // React Hooks
      ...reactHooks.configs.recommended.rules,

      // React Refresh
      "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],

      // Best Practices
      curly: ["error", "all"],
      "no-var": "error",
      "prefer-const": "error",

      // Quality
      "no-duplicate-imports": "error",
      "no-unreachable": "error",
      "no-shadow": "warn",
    },
  },
];
