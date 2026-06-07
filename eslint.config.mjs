import { defineConfig } from "eslint/config";
import { FlatCompat } from "@eslint/eslintrc";
import boundaries from "eslint-plugin-boundaries";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import sonarjs from "eslint-plugin-sonarjs";
import tailwindcss from "eslint-plugin-tailwindcss";
import unusedImports from "eslint-plugin-unused-imports";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const compat = new FlatCompat({ baseDirectory: __dirname });

const eslintConfig = defineConfig([
  {
    ignores: [".next/**", "apps/web/.next/**", "node_modules/**", "graphify-out/**"],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),

  {
    plugins: {
      boundaries: boundaries,
      "simple-import-sort": simpleImportSort,
      "unused-imports": unusedImports,
      tailwindcss: tailwindcss,
      sonarjs: sonarjs,
    },

    settings: {
      "boundaries/elements": [
        {
          type: "app",
          pattern: "app/**/*",
        },
        {
          type: "feature",
          pattern: "features/*",
          mode: "folder",
        },
        {
          type: "shared",
          pattern: "shared/**/*",
        },
      ],
    },
    rules: {
      "boundaries/element-types": [
        "error",
        {
          default: "allow",
          rules: [
            {
              from: "shared",
              disallow: ["feature", "app"],
              message:
                "Gagal: Layer 'shared' dilarang keras mengimpor dari layer 'features' atau 'app'!",
            },
            {
              from: "feature",
              disallow: ["app"],
              message:
                "Gagal: Layer 'features' tidak boleh mengimpor sesuatu dari folder 'app'!",
            },
            {
              from: "feature",
              disallow: [["feature", { id: "!${from.id}" }]],
              message:
                "Gagal: Fitur '${from.id}' tidak boleh mengimpor jeroan fitur '${target.id}' secara langsung! Gunakan Public API (index.ts).",
            },
          ],
        },
      ],

      "boundaries/entry-point": [
        "error",
        {
          default: "allow",
          rules: [
            {
              target: "feature",
              allow: "index.ts",
            },
          ],
        },
      ],

      "simple-import-sort/imports": [
        "error",
        {
          groups: [
            ["^react", "^next"],
            ["^(mapbox-gl|recharts|lucide-react)"],
            ["^@?\\w"],
            ["^@/app"],
            ["^@/features"],
            ["^@/shared"],
            ["^\\.\\..(?!/?$)", "^\\.\\../?$"],
            ["^\\.\\./(?=.*/)(?!/?$)", "^\\.(?!/?$)", "^\\./?$"],
            ["^.+\\.s?css$"],
          ],
        },
      ],
      "simple-import-sort/exports": "error",
      "no-unused-vars": "off",
      "unused-imports/no-unused-imports": "error",
      "unused-imports/no-unused-vars": [
        "warn",
        {
          vars: "all",
          varsIgnorePattern: "^_",
          args: "after-used",
          argsIgnorePattern: "^_",
        },
      ],
      "react/self-closing-comp": ["error", { component: true, html: true }],

      "tailwindcss/classnames-order": "error",
      "tailwindcss/no-contradicting-classname": "error",

      "sonarjs/cognitive-complexity": ["error", 15],

      "sonarjs/no-identical-functions": "error",

      "sonarjs/no-redundant-boolean": "error",

      "no-console": ["warn", { allow: ["warn", "error"] }],
      "no-debugger": "error",

      "react/no-array-index-key": "error",

      eqeqeq: ["error", "always", { null: "ignore" }],
    },
  },

  {
    files: ["**/*.ts", "**/*.tsx", "**/*.mts", "**/*.cts"],
    rules: {
      "@typescript-eslint/no-unused-vars": "off",
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/triple-slash-reference": "off",
      "@typescript-eslint/naming-convention": [
        "error",
        {
          selector: "variable",
          format: ["camelCase", "PascalCase", "UPPER_CASE"],
        },
        { selector: "function", format: ["camelCase", "PascalCase"] },
        { selector: "typeLike", format: ["PascalCase"] },
      ],
    },
  },
]);

export default eslintConfig;
