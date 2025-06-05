import { BrowserContext, Page } from "playwright";
import { expect } from "@playwright/test";

export async function get_Bearer_token_from_context(context: BrowserContext) {
    const storageState = await context.storageState();
    const bearerTokenEntry = storageState.origins.find(
        (originEntry) => originEntry.origin === "https://devploua.deltaplan.pro"
    )?.localStorage.find((localStorageEntry) => localStorageEntry.name === "Bearer Token");

    const bearerTokenValue = bearerTokenEntry?.value;

    expect(bearerTokenValue).not.toBeUndefined();
    return bearerTokenValue;
}


export async function does_merchant_exist(page: Page, uuid: string) {
    const token = await get_Bearer_token_from_context(page.context());
    const res = await page.request.get(
        `https://devploua.deltaplan.pro/api/table/merchant/${uuid}`,
        {
            params: {
                'token': String(token)
            }
        }
    );
    return res.ok()
}

interface MerchantParameters {
    title: string;
    description: string;
    country_id: number;
    address: string;
    registration_number: string;
    sin: string;
    manager: string;
    law_type: string;
    is_paying_from_own_wallet: number;
    is_active: number;
    token?: string;
}

export async function create_merchant(page: Page, merchant_parameters: MerchantParameters) {

    let bearerToken = await get_Bearer_token_from_context(page.context());
    bearerToken = String(bearerToken);
    const parameters = {
        ...merchant_parameters,
        token: bearerToken
    };
    const response = await page.request.post(
        `https://devploua.deltaplan.pro/api/table/merchant`,
        {
            params: parameters
        }
    );
    return response;

}


export async function delete_merchant(page: Page, uuid: string) {
    let bearerToken = await get_Bearer_token_from_context(page.context());
    bearerToken = String(bearerToken);
    const response = await page.request.post(
        `https://devploua.deltaplan.pro/api/table/merchant/${uuid}/delete`,
        {
            params: {
                token: bearerToken
            }
        }
    );
    return response;
}

export async function create_merchant_and_get_uuid(page: Page, merchant_parameters: MerchantParameters) {
    const response = await create_merchant(page, merchant_parameters);
    const data = await response.json();
    return String(data.id)
}


export async function get_first_merchant_by_title(page: Page, title: string) {
    let bearerToken = await get_Bearer_token_from_context(page.context());
    bearerToken = String(bearerToken);
    const queryParams = {
        "startRow": 0,
        "endRow": 1,
        "filterModel": {
            "title": {
                "filterType": "text",
                "type": "equals",
                "filter": title
            }
        },
        "token": bearerToken
    }

    const response = await page.request.post("https://devploua.deltaplan.pro/api/grid/merchant",
        {
            data: queryParams
        }
    )
    expect(response.ok()).toBe(true);

    const data = await response.json();
    const uuid = data.rows?.[0]?.uuid;
    return String(uuid);
}

export async function does_merchant_with_title_exist(page: Page, title: string) {
    let bearerToken = await get_Bearer_token_from_context(page.context());
    bearerToken = String(bearerToken);
    const queryParams = {
        "startRow": 0,
        "endRow": 1,
        "filterModel": {
            "title": {
                "filterType": "text",
                "type": "equals",
                "filter": title
            }
        },
        "token": bearerToken
    }

    const response = await page.request.post("https://devploua.deltaplan.pro/api/grid/merchant",
        {
            data: queryParams
        }
    )
    expect(response.ok()).toBe(true);
    const data = await response.json();
    const merchant_count = Number(data.lastRow)
    return merchant_count > 0;
}

export async function delete_all_merchants_with_title(page: Page, title: string) {
    const reasonable_limit = 40
    for (let i = 0; i < reasonable_limit; i++) {
        if (!(await does_merchant_with_title_exist(page, title))) {
            return
        }
        const uuid = await get_first_merchant_by_title(page, title);
        await delete_merchant(page, uuid);
    }
    expect(await does_merchant_with_title_exist(page,title)).toBe(false);
}
