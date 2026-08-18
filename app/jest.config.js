/** @type {import('ts-jest').JestConfigWithTsJest} */

module.exports = {
  verbose: true,

  testEnvironment: "node",

  transform: {
    "^.+\\.tsx?$": ["ts-jest", {}],
  },

  collectCoverage: false,

  coverageThreshold: {
    global: {
      statements: 80,
      branches: 80,
      functions: 80,
      lines: 80,
    },
  },

  coverageReporters: ["text", "lcov"],

  collectCoverageFrom: [
    "src/**/*.{ts,tsx}",
    "!**/localRunner.ts",
    "!**/node_modules/**",
    "!**/vendor/**",
    "!**/coverage/**",
  ],

  coveragePathIgnorePatterns: [
    "/node_modules/",
    "/src/interfaces/schemas/",
    "<rootDir>/__test__/",
    "<rootDir>/.*\\.config\\.ts$",
    "/src/application/.*/dto/",
    "/src/shared/logger/",
    "/src/config/",
  ],

  testPathIgnorePatterns: [
    "<rootDir>/__test__/mocks",
    "<rootDir>/__test__/utils",
  ],

  testMatch: [
    "**/__test__/**/*.(mjs|js|ts|tsx)",
    "**/?(*.)+(spec|test).(mjs|js|ts|tsx)",
  ],
};