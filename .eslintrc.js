module.exports = {
  parser: "@typescript-eslint/parser", // Specifies the ESLint parser
  extends: [
    "airbnb-base", // Airbnb Javascript Style Guide
    "plugin:@typescript-eslint/recommended", // Uses the recommended rules from the @typescript-eslint/eslint-plugin
    "plugin:prettier/recommended" // Enables eslint-plugin-prettier and eslint-config-prettier. This will display prettier errors as ESLint errors. Make sure this is always the last configuration in the extends array.
  ],
  settings: { // Not really sure how this works (https://github.com/benmosher/eslint-plugin-import#resolvers)
    "import/resolver": {
      "node": {
        "extensions": [".js", ".jsx", ".ts", ".tsx"]
      }
    }
  },
  parserOptions: {
    ecmaVersion: 2018, // Allows for the parsing of modern ECMAScript features
    sourceType: "module" // Allows for the use of imports
  },
  rules: {
    // Keep source imports compatible with the emitted CommonJS modules.
    "import/extensions": ["error", "ignorePackages", {
      js: "never",
      mjs: "never",
      jsx: "never",
      ts: "never",
      tsx: "never"
    }],
    "@typescript-eslint/explicit-function-return-type": "off",
    "max-classes-per-file": 0,
    "class-methods-use-this": 0,
    "no-console": 0
  }
};