import { APIRequestContext } from "playwright";
import { expect, Page } from "@playwright/test";
import { get_Bearer_token_from_context } from "../get_Bearer_token_from_context";
import { randomUUID } from "crypto";


type EntityType = 'merchant' | 'shop' | 'user' | 'role';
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
        "merchant_id": "be095bb1-737f-4e9b-b55b-0e05c5f8023e",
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
        "merchant_id": "be095bb1-737f-4e9b-b55b-0e05c5f8023e",
        "role_id": 3,
        "is_active": false,
    },
    'role': { "title": "temporary role", "description": "this role was created for autotesting purposes and should not exist for long", "priority": 2, "is_active": false }
}

export async function does_entity_exist(request: APIRequestContext, type: EntityType, uuid: string): Promise<boolean> {
    if (uuid === '') {
        return false;
    }
    const token = await get_Bearer_token_from_context(request);
    const res = await request.get(
        `https://devploua.deltaplan.pro/api/table/${type}/${uuid}`,
        {
            params: {
                token: String(token)
            }
        }
    );
    return res.ok();
}

const deletion_blockers_for = {
    'merchant': ['shop'],
} as const;

export async function delete_entity(request: APIRequestContext, type: EntityType, uuid: string) {
    let bearerToken = await get_Bearer_token_from_context(request);
    bearerToken = String(bearerToken);
    if (type in deletion_blockers_for) {
        const types_of_entities_to_delete = deletion_blockers_for[type]
        await Promise.all(
            types_of_entities_to_delete.map(relatedEntityType => delete_all_related_entities_of_type(request, type, uuid, relatedEntityType))
        )
    }
    const response = await request.post(
        `https://devploua.deltaplan.pro/api/table/${type}/${uuid}/delete`,
        {
            params: {
                token: bearerToken
            }
        }
    );
    return response;
}

export async function get_first_entity_by_title(request: APIRequestContext, type: EntityType, title: string) {
    let bearerToken = await get_Bearer_token_from_context(request);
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

    const response = await request.post(`https://devploua.deltaplan.pro/api/grid/${type}`,
        {
            data: queryParams
        }
    )
    expect(response.ok()).toBe(true);

    const data = await response.json();
    const uuid = String(data.rows?.[0]?.uuid ?? data.rows?.[0]?.id);//sometimes its called uuid. Like for roles
    expect(uuid.length).toBeGreaterThan(0);
    return uuid;
}

export async function does_entity_with_title_exist(request: APIRequestContext, type: EntityType, title: string) {
    let bearerToken = await get_Bearer_token_from_context(request);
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

    const response = await request.post(`https://devploua.deltaplan.pro/api/grid/${type}`,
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
    request: APIRequestContext,
    type: EntityType,
    title: string,
    maxLimit: number = 25
): Promise<string[]> {
    let bearerToken = await get_Bearer_token_from_context(request);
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

    const response = await request.post(
        `https://devploua.deltaplan.pro/api/grid/${type}`,
        { data: queryParams }
    );

    expect(response.ok()).toBe(true);

    const data = await response.json();
    const uuids = (data.rows || []).map((row: any) => String(row.uuid ?? row.id));

    return uuids;
}


export async function delete_all_entities_with_title(
    request: APIRequestContext,
    type: EntityType,
    title: string
) {
    const reasonable_limit = 20;
    const uuids = await get_all_entities_by_title(request, type, title, reasonable_limit);

    for (const uuid of uuids) {
        await delete_entity(request, type, uuid);
    }
}




export async function is_entity_active(request: APIRequestContext, type: EntityType, uuid: string) {
    expect(uuid).not.toBe("");
    const token = await get_Bearer_token_from_context(request);
    const res = await request.get(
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
export async function activate_entity(request: APIRequestContext, type: EntityType, uuid: string, activate: boolean) {
    let bearerToken = await get_Bearer_token_from_context(request);
    bearerToken = String(bearerToken);
    const response = await request.post(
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

export async function create_entity_with_parameters(
    request: APIRequestContext,
    type: EntityType,
    params: any
): Promise<string> {
    let bearerToken = await get_Bearer_token_from_context(request);
    bearerToken = String(bearerToken);

    const parameters: Record<string, string | number | boolean> = {
        ...params,
        token: bearerToken
    };

    if (type == "user") {
        parameters.email = randomUUID() + "@unique.mali";
    }

    const response = await request.post(
        `https://devploua.deltaplan.pro/api/table/${type}`,
        {
            params: parameters
        }
    );
    const data = await response.json();
    return String(data.id); // uuid
}


export async function create_standard_entity_with_title(
    request: APIRequestContext,
    type: EntityType,
    title: string
): Promise<string> {
    const entity_creation_parameters = {
        ...creation_parameters[type],
        title: title
    }
    const uuid = await create_entity_with_parameters(request, type, entity_creation_parameters);
    return uuid;
}

export async function gotoEntityCard(
    page: Page,
    type: EntityType,
    uuid: string
) {
    await page.goto(`https://devploua.deltaplan.pro/table/${type}/${uuid}`);
}

export async function get_related_entities_of_type(
    request: APIRequestContext,
    entityType: EntityType,
    uuid: string,
    relatedEntityType: EntityType
): Promise<string[]> {
    // Only merchant → shop is supported for now
    if (entityType !== 'merchant' || relatedEntityType !== 'shop') {
        throw new Error(
            `get_related_entities_of_type not implemented for ${entityType} → ${relatedEntityType}`
        );
    }

    const bearerToken = String(await get_Bearer_token_from_context(request));
    const queryParams = {
        startRow: 0,
        endRow: 100,
        filterModel: {
            merchant_id: {
                filterType: 'text',
                type: 'equals',
                filter: uuid,
            },
        },
        token: bearerToken,
    };

    const response = await request.post(
        `https://devploua.deltaplan.pro/api/grid/${relatedEntityType}`,
        { data: queryParams }
    );
    expect(response.ok()).toBe(true);

    const data = await response.json();
    const uuids = (data.rows || []).map((row: any) =>
        String(row.uuid ?? row.id)
    );
    return uuids;
}


export async function delete_all_related_entities_of_type(request: APIRequestContext, entityType: EntityType, uuid: string, relatedEntityType: EntityType) {
    throw new Error('Function not implemented.');
    const related_shops = await get_related_entities_of_type(request, 'merchant', uuid, 'shop');
    await Promise.all(
        related_shops.map(shop_uuid => delete_entity(request, 'shop', shop_uuid))
    )
}


