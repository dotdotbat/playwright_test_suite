require("dotenv").config()
import test, { expect } from 'playwright/test';
import { create_merchant, does_merchant_exist, delete_merchant, get_first_merchant_by_title as get_uuid_of_first_merchant_by_title, delete_all_merchants_with_title, does_merchant_with_title_exist, is_merchant_active, activate_merchant } from './api-helpers';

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
};
test.describe("API", () => {

  test('creation', async ({ page }) => {
    const uuid = await create_merchant(page, merchant_parameters);
    expect(await does_merchant_exist(page, uuid)).toBeTruthy();
    await delete_merchant(page, uuid);
  });

  test('deletion', async ({ page }) => {
    const uuid = await create_merchant(page, merchant_parameters);
    expect(await does_merchant_exist(page, uuid)).toBeTruthy();
    const deletion_response = await delete_merchant(page, uuid);
    expect(deletion_response.ok()).toBeTruthy();
    expect(await does_merchant_exist(page, uuid)).not.toBeTruthy();
  });
  test('existance check', async ({ page }) => {
    const nonesenseUUID = 'this-uuid-should-not-get-a-merchant';
    expect(await does_merchant_exist(page, nonesenseUUID)).toBeFalsy();
    const QARoboMerchantUUID = 'e0f63f86-c399-4d6a-8506-e0bfec7b9057';
    expect(await does_merchant_exist(page, QARoboMerchantUUID)).toBeTruthy(); //actual existing merchant
    expect(await does_merchant_exist(page, '')).toBe(false);

  });
  test('get one merchant by title', async ({ page }) => {
    const QARoboMerchantUUID = 'e0f63f86-c399-4d6a-8506-e0bfec7b9057';
    const QARobomerchantTitle = 'QA robomerchant';
    const uuid = await get_uuid_of_first_merchant_by_title(page, QARobomerchantTitle);
    expect(uuid).toBe(QARoboMerchantUUID);
  });

  test('delete all by the same title', async ({ page }) => {
    test.slow();
    const sameTitle = 'Group title for mass delete test';
    const groupParameters = {
      ...merchant_parameters,
      'title': sameTitle
    };
    let first = '', second = '', third = '';

    await test.step("Setup", async () => {
      await test.step("remove all previously created merchants with the test title", async () => {
        await delete_all_merchants_with_title(page, sameTitle);
        expect(await does_merchant_with_title_exist(page, sameTitle)).toBe(false);
      });
      await test.step("create the three merchants", async () => {
        first = await create_merchant(page, groupParameters);
        second = await create_merchant(page, groupParameters);
        third = await create_merchant(page, groupParameters);
      });
    });
    expect(first).not.toBe('');
    await test.step("confirm merchants exist", async () => {
      expect(await does_merchant_exist(page, first)).toBe(true);
      expect(await does_merchant_exist(page, second)).toBe(true);
      expect(await does_merchant_exist(page, third)).toBe(true);
      expect(await does_merchant_with_title_exist(page, sameTitle)).toBe(true);
    });
    await test.step("delete them all", async () => {
      await delete_all_merchants_with_title(page, sameTitle);
    });
    await test.step("confirm the same merchants don't exist anymore", async () => {
      expect(await does_merchant_exist(page, first)).toBe(false);
      expect(await does_merchant_exist(page, second)).toBe(false);
      expect(await does_merchant_exist(page, third)).toBe(false);
      expect(await does_merchant_with_title_exist(page, sameTitle)).toBe(false);
    });
  });

  test("activate and deactivate", async ({ page }) => {
    const deactivated_merchant_parameters = {
      ...merchant_parameters,
      "is_active": 0
    };
    const uuid = await create_merchant(page, merchant_parameters);
    expect(await is_merchant_active(page, uuid)).toBeTruthy();
    await activate_merchant(page, uuid, false);
    expect(await is_merchant_active(page, uuid)).toBeFalsy();
    await activate_merchant(page, uuid, true);
    expect(await is_merchant_active(page, uuid)).toBeTruthy();
    await delete_merchant(page, uuid);
  });

  // test("update", async ({page})=>{
  //     const creation_response = await create_merchant(merchant_parameters);
  //     const uuid = creation_response.entity.uuid;//or something 
  //     const updated_merchant_parameters = {...merchant_parameters}
  ////but actually change something 
  // });
});
