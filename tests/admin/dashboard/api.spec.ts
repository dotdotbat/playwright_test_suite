require("dotenv").config()
import test, { expect } from 'playwright/test';
import { activate_entity, create_standard_entity_with_title, delete_all_entities_with_title, delete_entity, does_entity_exist, does_entity_with_title_exist, get_first_entity_by_title, get_related_entities_of_type, is_entity_active } from '../../../lib/helpers/admin-api-helpers';

const testCases = [
  {
    testedEntityType: 'merchant',
    sampleEntity: {
      uuid: 'e0f63f86-c399-4d6a-8506-e0bfec7b9057',
      title: 'QA robomerchant'
    }
  },
  {
    testedEntityType: 'shop',
    sampleEntity: {
      uuid: '3f7fbd16-8c63-443e-8142-05e5be2c0bdd',
      title: 'QA roboshop'
    }
  },
  {
    testedEntityType: 'user',
    sampleEntity: {
      uuid: '4969c8af-0e8d-49b7-a39f-acd1230a0387',
      title: 'QA robouser'
    }
  },
  // {
  //   testedEntityType: 'role',//automated tests are excessive, I needed it for the api helper development, but not for api testing. 
  //   sampleEntity: {
  //     uuid: '10',
  //     title: 'Robot'
  //   }
  // },
] as const;

testCases.forEach(({ testedEntityType, sampleEntity }) => {
  test.describe(`${testedEntityType} API`, () => {
    test(`${testedEntityType} creation`, async ({ request }) => {
      const test_title = `${testedEntityType} creation`;
      await delete_all_entities_with_title(request, testedEntityType, test_title);
      expect(await does_entity_with_title_exist(request, testedEntityType, test_title)).toBe(false);
      const uuid = await create_standard_entity_with_title(request, testedEntityType, test_title);
      expect(await does_entity_with_title_exist(request, testedEntityType, test_title)).toBe(true);
      expect(await does_entity_exist(request, testedEntityType, uuid)).toBeTruthy();
      await delete_entity(request, testedEntityType, uuid);
    });

    test(`${testedEntityType} deletion`, async ({ request }) => {
      const test_title = `${testedEntityType} deletion`;
      const uuid = await create_standard_entity_with_title(request, testedEntityType, test_title);
      expect(await does_entity_exist(request, testedEntityType, uuid)).toBeTruthy();
      const deletion_response = await delete_entity(request, testedEntityType, uuid);
      expect(deletion_response.ok()).toBeTruthy();
      expect(await does_entity_exist(request, testedEntityType, uuid)).not.toBeTruthy();
    });

    test(`${testedEntityType} existance check`, async ({ request }) => {
      const nonesenseUUID = `this-uuid-should-not-get-a-real-${testedEntityType}`;
      expect(await does_entity_exist(request, testedEntityType, nonesenseUUID)).toBeFalsy();
      expect(await does_entity_exist(request, testedEntityType, sampleEntity.uuid)).toBeTruthy();
      expect(await does_entity_exist(request, testedEntityType, ``)).toBe(false);

    });
    test(`get one ${testedEntityType} by title`, async ({ request }) => {
      const uuid = await get_first_entity_by_title(request, testedEntityType, sampleEntity.title);
      expect(uuid).toBe(sampleEntity.uuid);
    });

    test(`delete all ${testedEntityType}s by the same title`, async ({ request }) => {
      test.slow();
      const sameTitle = `Group title for mass delete test of ${testedEntityType}s`;
      let first = ``, second = ``, third = ``;

      await test.step("Setup", async () => {
        await test.step("remove all previously created entities with the test title", async () => {
          await delete_all_entities_with_title(request, testedEntityType, sameTitle);
          expect(await does_entity_with_title_exist(request, testedEntityType, sameTitle)).toBe(false);
        });
        await test.step("create the three entities", async () => {
          first = await create_standard_entity_with_title(request, testedEntityType, sameTitle);
          second = await create_standard_entity_with_title(request, testedEntityType, sameTitle);
          third = await create_standard_entity_with_title(request, testedEntityType, sameTitle);
        });
      });
      expect(first).not.toBe(``);
      await test.step(`confirm ${testedEntityType}s exist`, async () => {
        expect(await does_entity_exist(request, testedEntityType, first)).toBe(true);
        expect(await does_entity_exist(request, testedEntityType, second)).toBe(true);
        expect(await does_entity_exist(request, testedEntityType, third)).toBe(true);
        expect(await does_entity_with_title_exist(request, testedEntityType, sameTitle)).toBe(true);
      });
      await test.step("delete them all", async () => {
        await delete_all_entities_with_title(request, testedEntityType, sameTitle);
      });
      await test.step(`confirm the same ${testedEntityType}s don't exist anymore`, async () => {
        expect(await does_entity_exist(request, testedEntityType, first)).toBe(false);
        expect(await does_entity_exist(request, testedEntityType, second)).toBe(false);
        expect(await does_entity_exist(request, testedEntityType, third)).toBe(false);
        expect(await does_entity_with_title_exist(request, testedEntityType, sameTitle)).toBe(false);
      });
    });

    test(`${testedEntityType} activation and deactivation`, async ({ request }) => {
      const test_title = `${testedEntityType} activation and deactivation`
      const uuid = await create_standard_entity_with_title(request, testedEntityType, test_title);
      expect(await is_entity_active(request, testedEntityType, uuid)).toBeTruthy();
      await activate_entity(request, testedEntityType, uuid, false);
      expect(await is_entity_active(request, testedEntityType, uuid)).toBeFalsy();
      await activate_entity(request, testedEntityType, uuid, true);
      expect(await is_entity_active(request, testedEntityType, uuid)).toBeTruthy();
      await delete_entity(request, testedEntityType, uuid);
    });

  });

});

test.describe('related entities search', () => {
  //temporary tests used for development, will be broken once the used merchants are deleted, either disable or change to other, immutable merchants. 
  test.describe('merchants shops', () => {
    test('get related entities returns an empty list when no such entities exist', async ({request})=>{
      
      const related_entities = await get_related_entities_of_type(request, 'merchant', '4941e902-24b7-4495-8060-ac272825f591', 'shop');
      expect(related_entities).toHaveLength(0)
    });
    test('get related entities returns a list with a shop when the entity has a related shop', async ({request})=>{
      const related_entities = await get_related_entities_of_type(request, 'merchant', '48b8c7c9-2dee-4b6d-96fa-ffb286e7d6b3', 'shop');
      expect(related_entities).toHaveLength(1);
      const shop_uuid = related_entities[0];
      expect(shop_uuid).toBe('1e2f1c8e-ea20-40b5-a62d-e4fc8aa0eef5');
    });
  });
});