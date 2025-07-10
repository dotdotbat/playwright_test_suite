require("dotenv").config()
import test, { expect } from 'playwright/test';
import { activate_entity, create_standard_entity_with_title, delete_all_entities_with_title, delete_entity, does_entity_exist, does_entity_with_title_exist, get_first_entity_by_title, is_entity_active } from './api-helpers';

const testCases = [
  {testedEntityType: 'merchant',
    sampleEntity: {
      uuid: 'e0f63f86-c399-4d6a-8506-e0bfec7b9057',
      title: 'QA robomerchant'
    }
  },
  {testedEntityType: 'shop',
    sampleEntity: {
      uuid: '3f7fbd16-8c63-443e-8142-05e5be2c0bdd',
      title: 'QA roboshop'
    }
  },{testedEntityType: 'user',
    sampleEntity: {
      uuid: '4969c8af-0e8d-49b7-a39f-acd1230a0387',
      title: 'QA robouser'
    }
  },
] as const;

testCases.forEach(({testedEntityType, sampleEntity}) => {
  test.describe(`${testedEntityType} API`, () => {
    test(`${testedEntityType} creation`, async ({ page }) => {
      const test_title = `${testedEntityType} creation`;
      await delete_all_entities_with_title(page, testedEntityType, test_title);
      expect(await does_entity_with_title_exist(page, testedEntityType, test_title)).toBe(false);
      const uuid = await create_standard_entity_with_title(page, testedEntityType, test_title);
      expect(await does_entity_with_title_exist(page, testedEntityType, test_title)).toBe(true);
      expect(await does_entity_exist(page, testedEntityType, uuid)).toBeTruthy();
      await delete_entity(page, testedEntityType, uuid);
    });

    test(`${testedEntityType} deletion`, async ({ page }) => {
      const test_title = `${testedEntityType} deletion`;
      const uuid = await create_standard_entity_with_title(page, testedEntityType, test_title);
      expect(await does_entity_exist(page, testedEntityType, uuid)).toBeTruthy();
      const deletion_response = await delete_entity(page, testedEntityType, uuid);
      expect(deletion_response.ok()).toBeTruthy();
      expect(await does_entity_exist(page, testedEntityType, uuid)).not.toBeTruthy();
    });

    test(`${testedEntityType} existance check`, async ({ page }) => {
      const nonesenseUUID = `this-uuid-should-not-get-a-real-${testedEntityType}`;
      expect(await does_entity_exist(page, testedEntityType, nonesenseUUID)).toBeFalsy();
      expect(await does_entity_exist(page, testedEntityType, sampleEntity.uuid)).toBeTruthy();
      expect(await does_entity_exist(page, testedEntityType, ``)).toBe(false);

    });
    test(`get one ${testedEntityType} by title`, async ({ page }) => {
      const uuid = await get_first_entity_by_title(page, testedEntityType, sampleEntity.title);
      expect(uuid).toBe(sampleEntity.uuid);
    });

    test(`delete all ${testedEntityType} by the same title`, async ({ page }) => {
      test.slow();
      const sameTitle = `Group title for mass delete test of ${testedEntityType}s`;
      let first = ``, second = ``, third = ``;

      await test.step("Setup", async () => {
        await test.step("remove all previously created entities with the test title", async () => {
          await delete_all_entities_with_title(page, testedEntityType, sameTitle);
          expect(await does_entity_with_title_exist(page, testedEntityType, sameTitle)).toBe(false);
        });
        await test.step("create the three entities", async () => {
          first = await create_standard_entity_with_title(page, testedEntityType, sameTitle);
          second = await create_standard_entity_with_title(page, testedEntityType, sameTitle);
          third = await create_standard_entity_with_title(page, testedEntityType, sameTitle);
        });
      });
      expect(first).not.toBe(``);
      await test.step(`confirm ${testedEntityType}s exist`, async () => {
        expect(await does_entity_exist(page, testedEntityType, first)).toBe(true);
        expect(await does_entity_exist(page, testedEntityType, second)).toBe(true);
        expect(await does_entity_exist(page, testedEntityType, third)).toBe(true);
        expect(await does_entity_with_title_exist(page, testedEntityType, sameTitle)).toBe(true);
      });
      await test.step("delete them all", async () => {
        await delete_all_entities_with_title(page, testedEntityType, sameTitle);
      });
      await test.step(`confirm the same ${testedEntityType}s don't exist anymore`, async () => {
        expect(await does_entity_exist(page, testedEntityType, first)).toBe(false);
        expect(await does_entity_exist(page, testedEntityType, second)).toBe(false);
        expect(await does_entity_exist(page, testedEntityType, third)).toBe(false);
        expect(await does_entity_with_title_exist(page, testedEntityType, sameTitle)).toBe(false);
      });
    });

    test(`${testedEntityType} activation and deactivation`, async ({ page }) => {
      const test_title = `${testedEntityType} activation and deactivation`
      const uuid = await create_standard_entity_with_title(page, testedEntityType, test_title);
      expect(await is_entity_active(page, testedEntityType, uuid)).toBeTruthy();
      await activate_entity(page, testedEntityType, uuid, false);
      expect(await is_entity_active(page, testedEntityType, uuid)).toBeFalsy();
      await activate_entity(page, testedEntityType, uuid, true);
      expect(await is_entity_active(page, testedEntityType, uuid)).toBeTruthy();
      await delete_entity(page, testedEntityType, uuid);
    });

  });

});