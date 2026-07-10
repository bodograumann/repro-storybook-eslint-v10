import storybook from "eslint-plugin-storybook";

export default [
  {
    ignores: ["node_modules/**"],
  },
  ...storybook.configs["flat/recommended"],
  {
    files: ["**/*.stories.@(ts|tsx|js|jsx|mjs|cjs)", "**/*.story.@(ts|tsx|js|jsx|mjs|cjs)"],
    rules: {
      "storybook/default-exports": "off",
      "storybook/story-exports": "off",
    },
  },
];
