import { test, expect } from '@playwright/test';
import { create_merchant, create_merchant_and_get_uuid, delete_all_merchants_with_title, delete_merchant, does_merchant_exist, does_merchant_with_title_exist, get_first_merchant_by_title as get_uuid_of_first_merchant_by_title } from '../../../api-functions';
import { group } from 'console';

require("dotenv").config()

const merchant_parameters = {
    "title": "api test", 
    "description": "created via the core API", 
    "country_id": 17, 
    "address": "Did you know", 
    "registration_number": "that the is_paying_from_own_wallet", 
    "sin": "doesn't accept booleans?", 
    "manager": "Well I did not", 
    "law_type": "card", 
    "is_paying_from_own_wallet": 1, 
    "is_active": 0, 
}

test.describe("Core API can do merchant", () => {

    test('creation', async ({ page }) => {
        const response = await create_merchant(page, merchant_parameters);
        const status = response.ok();
        expect(status).toBeTruthy();
        const data = await response.json();
        expect(data.success).toBe(true);
        const uuid = data.id;
        expect(await does_merchant_exist(page, uuid)).toBeTruthy();
        await delete_merchant(page, uuid);
    });

    test('deletion', async ({page})=>{
        const uuid = await create_merchant_and_get_uuid(page, merchant_parameters);
        expect(await does_merchant_exist(page, uuid)).toBeTruthy();
        const deletion_response = await delete_merchant(page, uuid);
        expect(deletion_response.ok()).toBeTruthy();
        expect(await does_merchant_exist(page, uuid)).not.toBeTruthy();
    });
    test('confirmation of existence', async ({ page }) => {
        const nonesenseUUID = 'this-uuid-should-not-get-a-merchant';
        expect(await does_merchant_exist(page, nonesenseUUID)).toBeFalsy();
        const QARoboMerchantUUID = 'e0f63f86-c399-4d6a-8506-e0bfec7b9057';
        expect(await does_merchant_exist(page, QARoboMerchantUUID)).toBeTruthy();//actual existing merchant
    });
    test('get one merchant by title', async ({page})=>{
        const QARoboMerchantUUID = 'e0f63f86-c399-4d6a-8506-e0bfec7b9057';
        const QARobomerchantTitle = 'QA robomerchant';
        const uuid = await get_uuid_of_first_merchant_by_title(page, QARobomerchantTitle);
        expect(uuid).toBe(QARoboMerchantUUID);
    });

    test('delete all merchants by title', async ({page})=>{
        const sameTitle = 'Group title';
        await delete_all_merchants_with_title(page, sameTitle);
        expect(await does_merchant_with_title_exist(page, sameTitle)).toBe(false);
        
        const groupParameters = {
            ...merchant_parameters,
            'title':sameTitle
        };
        const first = await create_merchant_and_get_uuid(page, groupParameters);
        const second = await create_merchant_and_get_uuid(page, groupParameters);
        const third = await create_merchant_and_get_uuid(page, groupParameters);
        expect(await does_merchant_exist(page, first)).toBe(true);
        expect(await does_merchant_exist(page, second)).toBe(true);
        expect(await does_merchant_exist(page, third)).toBe(true);
        expect(await does_merchant_with_title_exist(page, sameTitle)).toBe(true);
        await delete_all_merchants_with_title(page, sameTitle);
        expect(await does_merchant_exist(page, first)).toBe(false);
        expect(await does_merchant_exist(page, second)).toBe(false);
        expect(await does_merchant_exist(page, third)).toBe(false);
        expect(await does_merchant_with_title_exist(page, sameTitle)).toBe(false);
    });

    // test("update", async ({page})=>{
    //     const creation_response = await create_merchant(merchant_parameters);
    //     const uuid = creation_response.entity.uuid;//or something 
    //     const updated_merchant_parameters = {...merchant_parameters}
    ////but actually change something 
    // });

})


