import { Page } from "playwright";
import { expect } from "@playwright/test";
import { get_Bearer_token_from_context } from "../get_Bearer_token_from_context";


type EntityType = 'merchant' | 'shop';

export async function does_entity_exist(page: Page, type: EntityType, uuid: string): Promise<boolean> {
    if (uuid === '') {
        return false;
    }
    const token = await get_Bearer_token_from_context(page.context());
    const res = await page.request.get(
        `https://devploua.deltaplan.pro/api/table/${type}/${uuid}`,
        {
            params: {
                token: String(token)
            }
        }
    );
    return res.ok();
}

export async function delete_entity(page: Page,type:EntityType, uuid: string) {
    let bearerToken = await get_Bearer_token_from_context(page.context());
    bearerToken = String(bearerToken);
    const response = await page.request.post(
        `https://devploua.deltaplan.pro/api/table/${type}/${uuid}/delete`,
        {
            params: {
                token: bearerToken
            }
        }
    );
    return response;
}

export async function get_first_entity_by_title(page: Page,type:EntityType, title: string) {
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

    const response = await page.request.post(`https://devploua.deltaplan.pro/api/grid/${type}`,
        {
            data: queryParams
        }
    )
    expect(response.ok()).toBe(true);

    const data = await response.json();
    const uuid = String(data.rows?.[0]?.uuid);
    expect(uuid.length).toBeGreaterThan(10);
    return uuid;
}

export async function does_entity_with_title_exist(page: Page,type:EntityType, title: string) {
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

    const response = await page.request.post(`https://devploua.deltaplan.pro/api/grid/${type}`,
        {
            data: queryParams
        }
    )
    expect(response.ok()).toBe(true);
    const data = await response.json();
    const entity_count = Number(data.lastRow)
    return entity_count > 0;
}

export async function get_all_entities_by_title(
    page: Page,
    type: EntityType,
    title: string,
    maxLimit: number = 25
): Promise<string[]> {
    let bearerToken = await get_Bearer_token_from_context(page.context());
    bearerToken = String(bearerToken);

    const queryParams = {
        startRow: 0,
        endRow: maxLimit,
        filterModel: {
            title: {
                filterType: "text",
                type: "equals",
                filter: title
            }
        },
        token: bearerToken
    };

    const response = await page.request.post(
        `https://devploua.deltaplan.pro/api/grid/${type}`,
        { data: queryParams }
    );

    expect(response.ok()).toBe(true);

    const data = await response.json();
    const uuids = (data.rows || []).map((row: any) => String(row.uuid));

    return uuids;
}


export async function delete_all_entities_with_title(
    page: Page,
    type: EntityType,
    title: string
) {
    const reasonable_limit = 20;
    const uuids = await get_all_entities_by_title(page, type, title, reasonable_limit);

    for (const uuid of uuids) {
        await delete_entity(page, type, uuid);
    }
}




export async function is_entity_active(page: Page,type:EntityType, uuid: string) {
    expect(uuid).not.toBe("");
    const token = await get_Bearer_token_from_context(page.context());
    const res = await page.request.get(
        `https://devploua.deltaplan.pro/api/table/${type}/${uuid}`,
        {
            params: {
                'token': String(token)
            }
        }
    );
    const data = await res.json();
    return Boolean(data.entity.is_active);
}
export async function activate_entity(page: Page,type:EntityType, uuid: string, activate: boolean) {
    let bearerToken = await get_Bearer_token_from_context(page.context());
    bearerToken = String(bearerToken);
    const response = await page.request.post(
        `https://devploua.deltaplan.pro/api/table/${type}/${uuid}/activate`,
        {
            data: {
                activate: activate,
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

type entityCreationParameters = ShopParameters | MerchantParameters;

export async function create_entity(
  page: Page,
  type: EntityType,
  params: entityCreationParameters
): Promise<string> {
  let bearerToken = await get_Bearer_token_from_context(page.context());
  bearerToken = String(bearerToken);

  const parameters: Record<string, string | number | boolean> = {
    ...params,
    token: bearerToken
  };

  const response = await page.request.post(
    `https://devploua.deltaplan.pro/api/table/${type}`,
    {
      params: parameters
    }
  );
  const data = await response.json();
  return String(data.id); // uuid
}
