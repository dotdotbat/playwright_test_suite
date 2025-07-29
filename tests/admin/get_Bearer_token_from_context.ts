import { BrowserContext, APIRequestContext } from "playwright";
import { expect } from "playwright/test";

export async function get_Bearer_token_from_context(context: APIRequestContext):Promise<string> {
    const storageState = await context.storageState();
    const bearerTokenEntry = storageState.origins.find(
        (originEntry: { origin: string; }) => originEntry.origin === "https://devploua.deltaplan.pro"
    )?.localStorage.find((localStorageEntry: { name: string; }) => localStorageEntry.name === "Bearer Token");

    const bearerTokenValue = bearerTokenEntry?.value;

    expect(bearerTokenValue).not.toBeUndefined();
    return String(bearerTokenValue);
}
