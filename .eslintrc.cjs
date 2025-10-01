const js = require("@eslint/js");
const tseslint = require("typescript-eslint");

module.exports = tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      parserOptions: { ecmaVersion: "latest", sourceType: "commonjs" }
    },
    rules: {
      "no-console": "off"
    },
    ignores: ["dist/**"]
  }
);
