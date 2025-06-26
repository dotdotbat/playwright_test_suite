import { BrowserContext } from "playwright";
import { expect } from "playwright/test";

export async function get_Bearer_token_from_context(context: BrowserContext) {
    const storageState = await context.storageState();
    const bearerTokenEntry = storageState.origins.find(
        (originEntry) => originEntry.origin === "https://devploua.deltaplan.pro"
    )?.localStorage.find((localStorageEntry) => localStorageEntry.name === "Bearer Token");

    const bearerTokenValue = bearerTokenEntry?.value;

    expect(bearerTokenValue).not.toBeUndefined();
    return bearerTokenValue;
}
