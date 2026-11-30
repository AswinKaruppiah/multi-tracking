// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require("eslint-config-expo/flat");

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ["dist/*"],
  },
  {
    // The `@/` paths live in jsconfig.json; the import resolver only looks
    // for tsconfig.json unless told otherwise.
    settings: {
      "import/resolver": {
        typescript: { project: "./jsconfig.json" },
      },
    },
  },
]);
