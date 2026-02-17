import { config as baseConfig } from "./base.js";
import globals from "globals";

/**
 * ESLint configuration for Node.js backend projects.
 *
 * @type {import("eslint").Linter.Config[]}
 */
export const config = [
  ...baseConfig,
  {
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },
];
