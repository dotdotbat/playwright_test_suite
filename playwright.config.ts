import { defineConfig, devices } from '@playwright/test';
import * as os from "node:os";
require("dotenv").config()
/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: 1,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  updateSnapshots: process.env.IS_SERVER ? "none" : 'changed',
  updateSourceMethod: '3way',
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ["line"],
    [
      "allure-playwright",
      {
        resultsDir: "allure-results",
        suiteTitle: true,
        environmentInfo: {
          os_platform: os.platform(),
          os_release: os.release(),
          os_version: os.version(),
          node_version: process.version,
        },
      },
    ],
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */

    trace: 'on-first-retry',
    extraHTTPHeaders: {
      'QA-auto-testing': 'true'
    },
    browserName: 'firefox'
  },
  projects: [
    // { name: 'client setup', testDir: "tests/client/auth" },
    {
      name: 'admin setup', testDir: "tests/admin/auth",
      use: {
        httpCredentials: {
          username: String(process.env.HTTP_POPUP_USERNAME),
          password: String(process.env.HTTP_POPUP_PASSWORD)
        }
      }
    },
    // {
    //   name: 'Client Dashboard',
    //   use: { storageState: "playwright/.auth/user.json" },
    //   dependencies: ['client setup'],
    //   testDir: "tests/client/dashboard",
    // },
    // {
    //   name: 'Admin Dashboard smoke',
    //   use: {
    //     storageState: "playwright/.auth/admin.json",
    //     httpCredentials: {
    //       username: String(process.env.HTTP_POPUP_USERNAME),
    //       password: String(process.env.HTTP_POPUP_PASSWORD)
    //     },
    //   },
    //   dependencies: ['admin setup'],
    //   testDir: "tests/admin/dashboard",
    //   grep: /@smoke/,
    // },
    // {
    //   name: 'Admin Dashboard',
    //   use: {
    //     baseURL: "https://devploua.deltaplan.pro/",
    //     storageState: "playwright/.auth/admin.json",
    //     httpCredentials: {
    //       username: String(process.env.HTTP_POPUP_USERNAME),
    //       password: String(process.env.HTTP_POPUP_PASSWORD)
    //     },
    //   },
    //   testDir: "tests/admin/dashboard",
    //   ...(process.env.IS_SERVER && {
    //     dependencies: ['Admin Dashboard smoke'],
    //     testIgnore: ["tests/admin/dashboard/api.spec.ts"],//its used only for test development
    //   }),
    // },
    // {
    //   name: "BC API", testDir: "tests/BC-api", use: {
    //     baseURL: "https://devzapada.deltaplan.pro",
    //     extraHTTPHeaders: {
    //       'x-api-key': String(process.env.BC_API_KEY),
    //     }
    //   }
    // },
    {
      name: 'Admin Dashboard dev aid',
      use: {
        baseURL: "https://devploua.deltaplan.pro/",
        storageState: "playwright/.auth/admin.json",
        httpCredentials: {
          username: String(process.env.HTTP_POPUP_USERNAME),
          password: String(process.env.HTTP_POPUP_PASSWORD)
        },
      },
      testDir: "tests/admin/dashboard",
      ...(process.env.IS_SERVER && {
        dependencies: ['admin setup'],
        testIgnore: ["tests/admin/dashboard/api.spec.ts"],//its used only for test development
      }),
      grep:/@dev/,
    },

  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
