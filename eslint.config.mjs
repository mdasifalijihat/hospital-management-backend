import eslint from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";
import prettierConfig from "eslint-config-prettier";
import prettierPlugin from "eslint-plugin-prettier";

export default tseslint.config(
  // যে ফোল্ডারগুলো ESLint চেক করবে না
  {
    ignores: ["dist/**", "node_modules/**"],
  },

  // ডিফল্ট ও TypeScript রিকমেন্ডেড রুলস
  eslint.configs.recommended,
  ...tseslint.configs.recommended,

  // কাস্টম রুলস ও Prettier ইন্টিগ্রেশন
  {
    files: ["src/**/*.ts"],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
    plugins: {
      prettier: prettierPlugin,
    },
    rules: {
      "prettier/prettier": "error",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/no-explicit-any": "warn",
      "no-console": "off",
    },
  },

  // Prettier  ESLint-)
  prettierConfig,
);
