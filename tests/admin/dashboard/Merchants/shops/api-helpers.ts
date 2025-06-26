import { Page } from "playwright";
import { expect } from "@playwright/test";

import { get_Bearer_token_from_context } from "../../../get_Bearer_token_from_context";

export async function does_shop_exist(page: Page, uuid: string) {
    if(uuid == ''){
        return false;
    }
    const token = await get_Bearer_token_from_context(page.context());
    const res = await page.request.get(
        `https://devploua.deltaplan.pro/api/table/shop/${uuid}`,
        {
            params: {
                'token': String(token)
            }
        }
    );
    return res.ok()
}


export async function delete_shop(page: Page, uuid: string) {
    let bearerToken = await get_Bearer_token_from_context(page.context());
    bearerToken = String(bearerToken);
    const response = await page.request.post(
        `https://devploua.deltaplan.pro/api/table/shop/${uuid}/delete`,
        {
            params: {
                token: bearerToken
            }
        }
    );
    return response;
}

interface ShopParameters {
  title: string;
  description: string;
  merchant_id: string;
  url: string;
  callback_url: string;
  success_url: string;
  fail_url: string;
  outgoing_api_key: string;
  incoming_api_key: string;
  payment_tolerance: number;
  general_api_key: string;
  moderation: string; 
  is_active: boolean;
}


export async function create_shop(page: Page, shop_parameters: ShopParameters) {
    let bearerToken = await get_Bearer_token_from_context(page.context());
    bearerToken = String(bearerToken);
    const parameters = {
        ...shop_parameters,
        token: bearerToken
    };
    const response = await page.request.post(
        `https://devploua.deltaplan.pro/api/table/shop`,
        {
            params: parameters
        }
    );
    const data = await response.json();
    return String(data.id) //uuid
}


export async function get_first_shop_by_title(page: Page, title: string) {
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

    const response = await page.request.post("https://devploua.deltaplan.pro/api/grid/shop",
        {
            data: queryParams
        }
    )
    expect(response.ok()).toBe(true);

    const data = await response.json();
    const uuid = data.rows?.[0]?.uuid;
    return String(uuid);
}

export async function does_shop_with_title_exist(page: Page, title: string) {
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

    const response = await page.request.post("https://devploua.deltaplan.pro/api/grid/shop",
        {
            data: queryParams
        }
    )
    expect(response.ok()).toBe(true);
    const data = await response.json();
    const shop_count = Number(data.lastRow)
    return shop_count > 0;
}

export async function delete_all_shops_with_title(page: Page, title: string) {
    const reasonable_limit = 1111
    for (let i = 0; i < reasonable_limit; i++) {
        if (!(await does_shop_with_title_exist(page, title))) {
            return
        }
        const uuid = await get_first_shop_by_title(page, title);
        await delete_shop(page, uuid);
    }
}



export async function is_shop_active(page: Page, uuid: string) {
    expect(uuid).not.toBe("");
    const token = await get_Bearer_token_from_context(page.context());
    const res = await page.request.get(
        `https://devploua.deltaplan.pro/api/table/shop/${uuid}`,
        {
            params: {
                'token': String(token)
            }
        }
    );
    const data = await res.json();
    return Boolean(data.entity.is_active);
}
export async function activate_shop(page: Page, uuid: string, activate: boolean) {
    let bearerToken = await get_Bearer_token_from_context(page.context());
    bearerToken = String(bearerToken);
    const response = await page.request.post(
        `https://devploua.deltaplan.pro/api/table/shop/${uuid}/activate`,
        {
            data: {
                activate: activate,
                token: bearerToken
            }
        }
    );
    return response;
}