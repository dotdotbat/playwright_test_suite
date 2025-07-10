require("dotenv").config()
import test, { expect } from 'playwright/test';
import { activate_entity, create_entity, delete_all_entities_with_title, delete_entity, does_entity_exist, does_entity_with_title_exist, get_first_entity_by_title, is_entity_active } from '../../api-helpers';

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
const entityType = "shop";
test.describe("API", () => {
  test('creation', async ({ page }) => {
    const uuid = await create_entity(page, entityType, shop_parameters);
    expect(await does_entity_exist(page, entityType, uuid)).toBeTruthy();
    await delete_entity(page, entityType, uuid);
  });

  test('deletion', async ({ page }) => {
    const uuid = await create_entity(page, "shop", shop_parameters);
    expect(await does_entity_exist(page, entityType, uuid)).toBeTruthy();
    const deletion_response = await delete_entity(page, entityType, uuid);
    expect(deletion_response.ok()).toBeTruthy();
    expect(await does_entity_exist(page, entityType, uuid)).not.toBeTruthy();
  });
  test('existance check', async ({ page }) => {
    const nonesenseUUID = 'this-uuid-should-not-get-a-shop';
    expect(await does_entity_exist(page, entityType, nonesenseUUID)).toBeFalsy();
    const QARoboshopUUID = '3f7fbd16-8c63-443e-8142-05e5be2c0bdd';
    expect(await does_entity_exist(page, entityType, QARoboshopUUID)).toBeTruthy(); //actual existing shop
    expect(await does_entity_exist(page, entityType, '')).toBe(false);

  });
  test('get one shop by title', async ({ page }) => {
    const QARoboshopUUID = '3f7fbd16-8c63-443e-8142-05e5be2c0bdd';
    const QARoboshopTitle = 'QA roboshop';
    const uuid = await get_first_entity_by_title(page, entityType, QARoboshopTitle);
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
        await delete_all_entities_with_title(page, entityType, sameTitle);
        expect(await does_entity_with_title_exist(page, entityType, sameTitle)).toBe(false);
      });
      await test.step("create the three shops", async () => {
        first = await create_entity(page, "shop", groupParameters);
        second = await create_entity(page, "shop", groupParameters);
        third = await create_entity(page, "shop", groupParameters);
      });
    });
    expect(first).not.toBe('');
    await test.step("confirm shops exist", async () => {
      expect(await does_entity_exist(page, entityType, first)).toBe(true);
      expect(await does_entity_exist(page, entityType, second)).toBe(true);
      expect(await does_entity_exist(page, entityType, third)).toBe(true);
      expect(await does_entity_with_title_exist(page, entityType, sameTitle)).toBe(true);
    });
    await test.step("delete them all", async () => {
      await delete_all_entities_with_title(page, entityType, sameTitle);
    });
    await test.step("confirm the same shops don't exist anymore", async () => {
      expect(await does_entity_exist(page, entityType, first)).toBe(false);
      expect(await does_entity_exist(page, entityType, second)).toBe(false);
      expect(await does_entity_exist(page, entityType, third)).toBe(false);
      expect(await does_entity_with_title_exist(page, entityType, sameTitle)).toBe(false);
    });
  });

  test("activate and deactivate", async ({ page }) => {
    const deactivated_shop_parameters = {
      ...shop_parameters,
      "is_active": 0
    };
    const uuid = await create_entity(page, "shop", shop_parameters);
    expect(await is_entity_active(page, entityType, uuid)).toBeTruthy();
    await activate_entity(page, entityType, uuid, false);
    expect(await is_entity_active(page, entityType, uuid)).toBeFalsy();
    await activate_entity(page, entityType, uuid, true);
    expect(await is_entity_active(page, entityType, uuid)).toBeTruthy();
    await delete_entity(page, entityType, uuid);
  });

  // test("update", async ({page})=>{
  //     const creation_response = await create_entity(shop_parameters);"shop",
  //     const uuid = creation_response.entity.uuid;//or something 
  //     const updated_shop_parameters = {...shop_parameters}
  ////but actually change something 
  // });
});
