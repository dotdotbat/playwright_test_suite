import { Page } from "playwright";
import { expect } from "@playwright/test";
import { get_Bearer_token_from_context } from "../get_Bearer_token_from_context";
import { randomUUID } from "crypto";


type EntityType = 'merchant' | 'shop' | 'user';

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

export async function delete_entity(page: Page, type: EntityType, uuid: string) {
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

export async function get_first_entity_by_title(page: Page, type: EntityType, title: string) {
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

export async function does_entity_with_title_exist(page: Page, type: EntityType, title: string) {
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




export async function is_entity_active(page: Page, type: EntityType, uuid: string) {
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
export async function activate_entity(page: Page, type: EntityType, uuid: string, activate: boolean) {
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

async function create_entity(
    page: Page,
    type: EntityType,
    params: any
): Promise<string> {
    let bearerToken = await get_Bearer_token_from_context(page.context());
    bearerToken = String(bearerToken);

    const parameters: Record<string, string | number | boolean> = {
        ...params,
        token: bearerToken
    };

    if(type == "user"){
        parameters.email = randomUUID() + "@unique.mali";
    }

    const response = await page.request.post(
        `https://devploua.deltaplan.pro/api/table/${type}`,
        {
            params: parameters
        }
    );
    const data = await response.json();
    return String(data.id); // uuid
}
const creation_parameters = {
    'merchant': {
        "title": "api test",
        "description": "These merchants should be created and deleted for testing purposes, they should not exist for long",
        "country_id": 17,
        "address": "localhost",
        "registration_number": "2",
        "sin": "curiosity",
        "manager": "Daniel",
        "law_type": "card",
        "is_paying_from_own_wallet": 1,
        "is_active": 0,
    },
    'shop': {
        "title": "temporary shop",
        "description": "this shop was created for autotesting purposes and should not exist for long",
        "merchant_id": "e0f63f86-c399-4d6a-8506-e0bfec7b9057",
        "url": "https://url.com",
        "callback_url": "https://callback.com",
        "success_url": "https://success.com",
        "fail_url": "https://fail.com",
        "outgoing_api_key": "outapi",
        "incoming_api_key": "incapi",
        "payment_tolerance": 0.04,
        "general_api_key": "genapi",
        "moderation": "not_needed",
        "is_active": false,
    },
    'user': {
        "title": "temporary user",
        "email": "b@g.o",
        "description": "this user was created for autotesting purposes and should not exist for long",
        "merchant_id": "e0f63f86-c399-4d6a-8506-e0bfec7b9057",
        "role_id": 3,
        "is_active": false,
    }
}

export async function create_standard_entity_with_title(
    page: Page,
    type: EntityType,
    title: string
): Promise<string> {
    const entity_creation_parameters = {
        ...creation_parameters[type],
        title: title
    }
    const uuid = await create_entity(page, type, entity_creation_parameters);
    return uuid;
}

export async function gotoEntityCard(
    page: Page,
    type: EntityType,
    uuid: string
) {
    await page.goto(`https://devploua.deltaplan.pro/table/${type}/${uuid}`);
}