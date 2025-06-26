import { Page } from "playwright";
import { expect } from "@playwright/test";

import { get_Bearer_token_from_context } from "../../../get_Bearer_token_from_context";

export async function does_merchant_exist(page: Page, uuid: string) {
    if(uuid == ''){
        return false;
    }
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
    const data = await response.json();
    return String(data.id) //uuid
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
    const reasonable_limit = 1111
    for (let i = 0; i < reasonable_limit; i++) {
        if (!(await does_merchant_with_title_exist(page, title))) {
            return
        }
        const uuid = await get_first_merchant_by_title(page, title);
        await delete_merchant(page, uuid);
    }
}



export async function is_merchant_active(page: Page, uuid: string) {
    expect(uuid).not.toBe("");
    const token = await get_Bearer_token_from_context(page.context());
    const res = await page.request.get(
        `https://devploua.deltaplan.pro/api/table/merchant/${uuid}`,
        {
            params: {
                'token': String(token)
            }
        }
    );
    const data = await res.json();
    return Boolean(data.entity.is_active);
}
export async function activate_merchant(page: Page, uuid: string, activate: boolean) {
    let bearerToken = await get_Bearer_token_from_context(page.context());
    bearerToken = String(bearerToken);
    const response = await page.request.post(
        `https://devploua.deltaplan.pro/api/table/merchant/${uuid}/activate`,
        {
            data: {
                activate: activate,
                token: bearerToken
            }
        }
    );
    return response;
}