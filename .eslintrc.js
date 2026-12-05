module.exports = {
  env: {
    browser: true,
    commonjs: true,
    es2020: true,
  },
  settings: {
    react: {
      version: "detect",
    },
  },
  parser: "@typescript-eslint/parser",
  parserOptions: {
    project: ["./tsconfig.json"],
    ecmaVersion: 2020,
    sourceType: "module",
    ecmaFeatures: {
      jsx: true,
    },
  },
  extends: [
    "plugin:react-hooks/recommended",
    "prettier",
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react/jsx-runtime",
  ],
  plugins: ["react", "react-hooks", "@typescript-eslint"],
  rules: {
    "react/react-in-jsx-scope": "off",
    "react/jsx-filename-extension": ["off"],
    "no-console": ["error", { allow: ["warn", "error"] }],
    "import/extensions": ["off"],
    "import/order": ["off"],
    "react/prop-types": ["off"],
    "react/destructuring-assignment": ["warn"],
    "no-plusplus": ["error", { allowForLoopAfterthoughts: true }],
    "react/function-component-definition": ["off"],
    "prefer-promise-reject-errors": ["off"],
    "no-restricted-exports": ["off"],
    "jsx-a11y/anchor-is-valid": ["off"],
    "jsx-a11y/click-events-have-key-events": ["off"],
    "jsx-a11y/no-static-element-interactions": ["off"],
    "jsx-a11y/no-noninteractive-element-interactions": ["off"],
    "consistent-return": ["off"],
  },
};
