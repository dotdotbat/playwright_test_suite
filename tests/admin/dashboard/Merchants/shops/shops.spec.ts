import { test, expect } from '@playwright/test';
import { create_standard_entity_with_title, delete_all_entities_with_title, delete_entity, does_entity_exist, does_entity_with_title_exist, get_first_entity_by_title, is_entity_active } from '../../api-helpers';
require("dotenv").config()
const entityType = "shop";
test.describe("Shop", () => {
  test("can be created", async ({ page, request }) => {
    // test.slow();
    const shop_title = 'Mayfly QA roboshop created for a creation test';
    await delete_all_entities_with_title(request, entityType, shop_title);
    await page.goto("https://devploua.deltaplan.pro/table/shop");
    await page.getByRole('button', { name: 'Create' }).click();
    await test.step("fill the fields in", async () => {
      await page.locator('div').filter({ hasText: 'Title' }).nth(4).click();
      await page.getByRole('textbox', { name: 'Title' }).fill(shop_title);
      await page.getByRole('textbox', { name: 'Description' }).click();
      await page.getByRole('textbox', { name: 'Description' }).fill('This shop exists only a few moments and then should be deleted. ');
      await page.getByRole('combobox', { name: 'Merchant' }).locator('span').click();
      await page.getByRole('textbox', { name: 'Type here...' }).click();
      await page.getByRole('textbox', { name: 'Type here...' }).pressSequentially('Qa robomerchant');
      await page.getByRole('option', { name: 'QA robomerchant', exact:true }).click();
      await page.getByRole('textbox', { name: 'URL', exact: true }).fill('https://hello.com');
      await page.getByRole('textbox', { name: 'Callback URL' }).fill('https://callback.com');
      await page.getByRole('textbox', { name: 'Success URL' }).fill('https://success.com');
      await page.getByRole('textbox', { name: 'Fail URL' }).fill('https://fail.com');
      await page.getByRole('textbox', { name: 'Outgoing API Key' }).fill('outgoingapikeyinput');
      await page.getByRole('textbox', { name: 'Incoming API Key' }).fill('incomingapikeyinput');
      await page.getByRole('spinbutton', { name: 'Payment Amount Tolerance' }).fill('0.01');
      await page.getByRole('textbox', { name: 'General API Key' }).fill('generalapikeyinput');
      await page.locator('div').filter({ hasText: 'Moderation' }).nth(2).click();
      await page.getByRole('option', { name: 'Pending' }).click();
    })

    await page.getByRole('button', { name: 'Save' }).click();

    const shop_uuid = await get_first_entity_by_title(request, entityType, shop_title)
    await expect(page.getByText(shop_title + '(Shop)UUID')).toMatchAriaSnapshot(`
      - text: Mayfly Qa Roboshop Created For A Creation Test (Shop)
      - table:
        - row "UUID ${shop_uuid}":
          - cell "UUID"
          - cell "${shop_uuid}"
        - row "Title Mayfly QA roboshop created for a creation test":
          - cell "Title"
          - cell "Mayfly QA roboshop created for a creation test"
        - row "Description This shop exists only a few moments and then should be deleted.":
          - cell "Description"
          - cell "This shop exists only a few moments and then should be deleted."
        - row "Merchant QA robomerchant":
          - cell "Merchant"
          - cell "QA robomerchant":
            - link "QA robomerchant":
              - /url: https://devploua.deltaplan.pro/manage/merchant/e0f63f86-c399-4d6a-8506-e0bfec7b9057
        - row "URL https://hello.com":
          - cell "URL"
          - cell "https://hello.com":
            - link "https://hello.com":
              - /url: https://hello.com
        - row "Callback URL https://callback.com":
          - cell "Callback URL"
          - cell "https://callback.com":
            - link "https://callback.com":
              - /url: https://callback.com
        - row "Success URL https://success.com":
          - cell "Success URL"
          - cell "https://success.com":
            - link "https://success.com":
              - /url: https://success.com
        - row "Fail URL https://fail.com":
          - cell "Fail URL"
          - cell "https://fail.com":
            - link "https://fail.com":
              - /url: https://fail.com
        - row "Outgoing API Key outg********nput":
          - cell "Outgoing API Key"
          - cell "outg********nput"
        - row "Incoming API Key inco********nput":
          - cell "Incoming API Key"
          - cell "inco********nput"
        - row /Payment Amount Tolerance \\d+\\.\\d+/:
          - cell "Payment Amount Tolerance"
          - cell /\\d+\\.\\d+/
        - row "General API Key gene********nput":
          - cell "General API Key"
          - cell "gene********nput"
        - row "Moderation Pending":
          - cell "Moderation"
          - cell "Pending"
        - row "Change moderation Set new Moderation status Pending":
          - cell "Change moderation"
          - cell "Set new Moderation status Pending":
            - combobox "Set new Moderation status Pending"
        - row /Created \\d+, Jul \\d+ \\(\\d+:\\d+\\)/:
          - cell "Created"
          - cell /\\d+, Jul \\d+ \\(\\d+:\\d+\\)/
        - row /Updated \\d+, Jul \\d+ \\(\\d+:\\d+\\)/:
          - cell "Updated"
          - cell /\\d+, Jul \\d+ \\(\\d+:\\d+\\)/
      - button "Delete"
      - button "Deactivate"
      - link "Edit":
        - /url: https://devploua.deltaplan.pro/table/shop/${shop_uuid}/edit
    `)

    expect(await does_entity_with_title_exist(request, entityType, shop_title)).toBeTruthy();
    await delete_entity(request, entityType, shop_uuid)
  })

  test("can be deleted", async ({ page, request }) => {
    const shop_title = "deletion testing shop";
    await delete_all_entities_with_title(request, entityType, shop_title);
    const shop_uuid = await create_standard_entity_with_title(request, entityType, shop_title);
    expect(await does_entity_exist(request, entityType, shop_uuid)).toBeTruthy();
    await page.goto("https://devploua.deltaplan.pro/table/shop/" + shop_uuid)
    page.once('dialog', dialog => {
      console.log(`Dialog message: ${dialog.message()}`);
      dialog.accept()//.catch(() => {});
    });
    await page.getByRole('button', { name: 'Delete' }).click();
    expect(await does_entity_exist(request, entityType, shop_uuid)).toBeFalsy();
  })

  test.skip(`Shop Activation and Deactivation cascade`, async ({ page, request }) => {
    const test_title = "temp shop for activation and deactivation tests"
    const uuid = await create_standard_entity_with_title(request, "shop", test_title);

    await test.step("open the card of the shop created for this test", async () => {
      await page.goto(`https://devploua.deltaplan.pro/table/shop/${uuid}`);
    })
    expect(await is_entity_active(request, "shop", uuid), { message: "Created shop should be active" }).toBeTruthy();
    await page.getByRole('button', { name: 'Deactivate' }).click();
    expect(await is_entity_active(request, "shop", uuid)).toBeFalsy();
    await expect(page.getByRole('button', { name: 'Activate' })).toBeVisible();
    await page.getByRole('button', { name: 'Activate' }).click();
    expect(await is_entity_active(request, "shop", uuid)).toBeTruthy();
    await delete_entity(request, "shop", uuid);
  });
})

