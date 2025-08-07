import { defineConfig, devices } from '@playwright/test';
import * as os from "node:os";
import dotenv from 'dotenv';
dotenv.config();
console.log('Is server: ', process.env.IS_SERVER);//outputs 1

enum projectName {
  clientSetup = 'client setup',
  clientDashboard = 'client dashboard',
  adminSetup = 'admin setup',
  adminDashboardSmoke = 'admin dashboard smoke',
  adminDashboardDevAid = 'admin dashboard dev aid',
  adminDashboard = 'admin dashboard',
  bcApi = 'BC API',
}

export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.IS_SERVER,
  retries: 1,
  updateSnapshots: process.env.IS_SERVER ? "none" : 'changed',
  updateSourceMethod: '3way',
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  //globalSetup: './tests/global-setup.ts',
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
    { name: projectName.clientSetup, testDir: "tests/client/auth" },
    {
      name: projectName.adminSetup, testDir: "tests/admin/auth",
      use: {
        httpCredentials: {
          username: String(process.env.HTTP_POPUP_USERNAME),
          password: String(process.env.HTTP_POPUP_PASSWORD)
        }
      }
    },
    {
      name: projectName.clientDashboard,
      use: { storageState: "playwright/.auth/user.json" },
      dependencies: [projectName.clientSetup],
      testDir: "tests/client/dashboard",
    },
    {
      name: projectName.adminDashboardSmoke,
      use: {
        storageState: "playwright/.auth/admin.json",
        httpCredentials: {
          username: String(process.env.HTTP_POPUP_USERNAME),
          password: String(process.env.HTTP_POPUP_PASSWORD)
        },
      },
      dependencies: [projectName.adminSetup],
      testDir: "tests/admin/dashboard",
      grep: /@smoke/,
    },
    {
      name: projectName.adminDashboardDevAid,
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
        dependencies: [projectName.adminSetup],
        testIgnore: ["tests/admin/dashboard/api.spec.ts"],//its used only for test development
      }),
      grep: /@dev-aid/,
    },
    {
      name: projectName.adminDashboard,
      use: {
        baseURL: "https://devploua.deltaplan.pro/",
        storageState: "playwright/.auth/admin.json",
        httpCredentials: {
          username: String(process.env.HTTP_POPUP_USERNAME),
          password: String(process.env.HTTP_POPUP_PASSWORD)
        },
      },
      testDir: "tests/admin/dashboard",
      grepInvert: /@dev-aid/,
      ...(process.env.IS_SERVER && {
        dependencies: [projectName.adminDashboardSmoke],
        testIgnore: ["tests/admin/dashboard/api.spec.ts"],//its used only for test development
      }),
    },
    {
      name: projectName.bcApi, testDir: "tests/BC-api", use: {
        baseURL: "https://devzapada.deltaplan.pro",
        storageState: "playwright/.auth/admin.json",
        httpCredentials: {
          username: String(process.env.HTTP_POPUP_USERNAME),
          password: String(process.env.HTTP_POPUP_PASSWORD)
        },
        extraHTTPHeaders: {
          'x-api-key': String(process.env.BC_API_KEY),
        },
      },
      ...(!!process.env.IS_SERVER && {
        dependencies: [projectName.adminDashboardSmoke],
      }),
    },
  ],
});