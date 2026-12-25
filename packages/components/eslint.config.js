import base from "@intks/ihoku-eslint-config"

export default [
  ...base,
  {
    ignores: [
      "src/apiClient.ts",
      "src/upload.tsx",
      "src/ActionPopover.tsx",
      "src/WebUiProvider.tsx",
    ],
  },
  {
    files: ["**/*.ts", "**/*.tsx"],
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/consistent-type-definitions": "none"
    },
  },
]
