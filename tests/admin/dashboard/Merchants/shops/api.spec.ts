require("dotenv").config()
import test, { expect } from 'playwright/test';
import { create_shop, does_shop_exist, delete_shop, get_first_shop_by_title as get_uuid_of_first_shop_by_title, delete_all_shops_with_title, does_shop_with_title_exist, is_shop_active, activate_shop } from './api-helpers';

const shop_parameters = {
    "title": "temporary shop",
    "description": "this shop was created for autotesting purposes and should not exist for long",
    "merchant_id": "e0f63f86-c399-4d6a-8506-e0bfec7b9057",
    "url": "https://url.com",
    "callback_url": "https://callback.com",
    "success_url": "https://success.com",
    "fail_url": "https://fail.com",
    "outgoing_api_key": "outapi",
    "incoming_api_key": "inapi",
    "payment_tolerance": 0.04,
    "general_api_key": "genapi",
    "moderation": "not_needed",
    "is_active": false,
};

test.describe("API", () => {
  test('creation', async ({ page }) => {
    const uuid = await create_shop(page, shop_parameters);
    expect(await does_shop_exist(page, uuid)).toBeTruthy();
    await delete_shop(page, uuid);
  });

  test('deletion', async ({ page }) => {
    const uuid = await create_shop(page, shop_parameters);
    expect(await does_shop_exist(page, uuid)).toBeTruthy();
    const deletion_response = await delete_shop(page, uuid);
    expect(deletion_response.ok()).toBeTruthy();
    expect(await does_shop_exist(page, uuid)).not.toBeTruthy();
  });
  test('existance check', async ({ page }) => {
    const nonesenseUUID = 'this-uuid-should-not-get-a-shop';
    expect(await does_shop_exist(page, nonesenseUUID)).toBeFalsy();
    const QARoboshopUUID = '3f7fbd16-8c63-443e-8142-05e5be2c0bdd';
    expect(await does_shop_exist(page, QARoboshopUUID)).toBeTruthy(); //actual existing shop
    expect(await does_shop_exist(page, '')).toBe(false);

  });
  test('get one shop by title', async ({ page }) => {
    const QARoboshopUUID = '3f7fbd16-8c63-443e-8142-05e5be2c0bdd';
    const QARoboshopTitle = 'QA roboshop';
    const uuid = await get_uuid_of_first_shop_by_title(page, QARoboshopTitle);
    expect(uuid).toBe(QARoboshopUUID);
  });

  test('delete all by the same title', async ({ page }) => {
    test.slow();
    const sameTitle = 'Group title for mass delete test';
    const groupParameters = {
      ...shop_parameters,
      'title': sameTitle
    };
    let first = '', second = '', third = '';

    await test.step("Setup", async () => {
      await test.step("remove all previously created shops with the test title", async () => {
        await delete_all_shops_with_title(page, sameTitle);
        expect(await does_shop_with_title_exist(page, sameTitle)).toBe(false);
      });
      await test.step("create the three shops", async () => {
        first = await create_shop(page, groupParameters);
        second = await create_shop(page, groupParameters);
        third = await create_shop(page, groupParameters);
      });
    });
    expect(first).not.toBe('');
    await test.step("confirm shops exist", async () => {
      expect(await does_shop_exist(page, first)).toBe(true);
      expect(await does_shop_exist(page, second)).toBe(true);
      expect(await does_shop_exist(page, third)).toBe(true);
      expect(await does_shop_with_title_exist(page, sameTitle)).toBe(true);
    });
    await test.step("delete them all", async () => {
      await delete_all_shops_with_title(page, sameTitle);
    });
    await test.step("confirm the same shops don't exist anymore", async () => {
      expect(await does_shop_exist(page, first)).toBe(false);
      expect(await does_shop_exist(page, second)).toBe(false);
      expect(await does_shop_exist(page, third)).toBe(false);
      expect(await does_shop_with_title_exist(page, sameTitle)).toBe(false);
    });
  });

  test("activate and deactivate", async ({ page }) => {
    const deactivated_shop_parameters = {
      ...shop_parameters,
      "is_active": 0
    };
    const uuid = await create_shop(page, shop_parameters);
    expect(await is_shop_active(page, uuid)).toBeTruthy();
    await activate_shop(page, uuid, false);
    expect(await is_shop_active(page, uuid)).toBeFalsy();
    await activate_shop(page, uuid, true);
    expect(await is_shop_active(page, uuid)).toBeTruthy();
    await delete_shop(page, uuid);
  });

  // test("update", async ({page})=>{
  //     const creation_response = await create_shop(shop_parameters);
  //     const uuid = creation_response.entity.uuid;//or something 
  //     const updated_shop_parameters = {...shop_parameters}
  ////but actually change something 
  // });
});
