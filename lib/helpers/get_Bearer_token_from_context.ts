import { BrowserContext, APIRequestContext } from "playwright";
import { expect } from "playwright/test";
import { readFileSync } from 'fs';
import * as path from 'path';
import { adminDashboardURL } from "../../playwright.config";


export async function getBearerTokenFromContext(context: APIRequestContext):Promise<string> {
    const storageState = await context.storageState();
    const bearerTokenEntry = storageState.origins.find(
        (originEntry: { origin: string; }) => originEntry.origin === adminDashboardURL
    )?.localStorage.find((localStorageEntry: { name: string; }) => localStorageEntry.name === "Bearer Token");

    const bearerTokenValue = bearerTokenEntry?.value;

    expect(bearerTokenValue).not.toBeUndefined();
    return String(bearerTokenValue);
}

export function getBearerTokenFromJsonFile(filePath: string): string | null {
  try {
    const absolutePath = path.resolve(filePath);
    const fileContents = readFileSync(absolutePath, 'utf-8');
    const data = JSON.parse(fileContents);

    const origins = data.origins;
    if (!Array.isArray(origins)) return null;

    for (const origin of origins) {
      const localStorage = origin.localStorage;
      if (!Array.isArray(localStorage)) continue;

      const tokenEntry = localStorage.find(item => item.name === 'Bearer Token');
      if (tokenEntry) {
        return tokenEntry.value;
      }
    }
    return null;
  } catch (err) {
    console.error('Error reading or parsing file:', err);
    return null;
  }
}
