import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const semMocks =
  "Não use mocks: os testes devem usar o servidor e o banco de dados de verdade.";

const metodosDeMock = [
  "doMock",
  "fn",
  "importMock",
  "mock",
  "mockObject",
  "setSystemTime",
  "spyOn",
  "stubEnv",
  "stubGlobal",
  "useFakeTimers",
];

const eslintConfig = defineConfig([
  js.configs.recommended,
  ...nextVitals,
  {
    files: ["tests/**"],
    ...vitest.configs.recommended,
    rules: {
      ...vitest.configs.recommended.rules,
      "vitest/no-restricted-vi-methods": [
        "error",
        Object.fromEntries(metodosDeMock.map((metodo) => [metodo, semMocks])),
      ],
    },
  },
  prettier,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
