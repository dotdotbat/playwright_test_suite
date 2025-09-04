// eslint.config.js

import js from '@eslint/js';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import importPlugin from 'eslint-plugin-import';
import unicorn from 'eslint-plugin-unicorn';

export default [
  js.configs.recommended,
  {
    files: ['**/*.ts'],
    plugins: {
      '@typescript-eslint': tsPlugin,
      import: importPlugin,
      unicorn
    },
    rules: {
      ...tsPlugin.configs.recommended.rules,
      ...importPlugin.configs.recommended.rules,
      ...unicorn.configs.recommended.rules,
      // '@typescript-eslint/no-floating-promises': 'error'
    }
  }
];

// import { defineConfig } from 'eslint/config';
// import tsPlugin from '@typescript-eslint/eslint-plugin';
// import tsParser from '@typescript-eslint/parser';

// export default defineConfig([
//   {
//     files: ['**/*.ts'],
//     languageOptions: {
//       parser: tsParser,
//       parserOptions: {
//         project: ['./tsconfig.json'],
//         tsconfigRootDir: process.cwd(),
//         sourceType: 'module'
//       }
//     },
//     plugins: {
//       '@typescript-eslint': tsPlugin
//     },
//     rules: {
//       '@typescript-eslint/no-floating-promises': 'error'
//     }
//   }
// ]);
