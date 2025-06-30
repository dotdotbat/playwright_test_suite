import { test, expect } from '@playwright/test';
import { create_shop, delete_all_shops_with_title, delete_shop, does_shop_exist, does_shop_with_title_exist, get_first_shop_by_title } from './api-helpers';
require("dotenv").config()

test.beforeEach(async ({ page }) => {

  await page.goto('https://devploua.deltaplan.pro/table/shop');
});

test.describe("Shop", () => {
  test("can be created", async ({ page }) => {
    // test.slow();
    const shop_title = 'Mayfly QA roboshop created for a creation test';
    await delete_all_shops_with_title(page, shop_title);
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
      await page.getByRole('option', { name: 'QA robomerchant' }).click();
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

    const shop_uuid = await get_first_shop_by_title(page, shop_title)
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
            - row /Created \\d+, Jun \\d+ \\(\\d+:\\d+\\)/:
              - cell "Created"
              - cell /\\d+, Jun \\d+ \\(\\d+:\\d+\\)/
            - row /Updated \\d+, Jun \\d+ \\(\\d+:\\d+\\)/:
              - cell "Updated"
              - cell /\\d+, Jun \\d+ \\(\\d+:\\d+\\)/
          - button "Delete"
          - button "Deactivate"
          - link "Edit":
            - /url: https://devploua.deltaplan.pro/table/shop/${shop_uuid}/edit
        `)

    expect(await does_shop_with_title_exist(page, shop_title)).toBeTruthy();

    await delete_shop(page, shop_uuid)

    expect(await does_shop_with_title_exist(page, shop_title)).toBeFalsy();

  })

  test("can be deleted", async ({ page }) => {
    const shop_title = "deletion testing shop";
    await delete_all_shops_with_title(page, shop_title);
    const shop_parameters = {
      "title": shop_title,
      "description": "this shop was created for testing shop deletion and should not exist for long",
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
    const shop_uuid = await create_shop(page, shop_parameters);
    expect(await does_shop_exist(page, shop_uuid)).toBeTruthy();
    await page.goto("https://devploua.deltaplan.pro/table/shop/" + shop_uuid)
    page.once('dialog', dialog => {
      console.log(`Dialog message: ${dialog.message()}`);
      dialog.accept()//.catch(() => {});
    });
    await page.getByRole('button', { name: 'Delete' }).click();
    expect(await does_shop_exist(page, shop_uuid)).toBeFalsy();
    
  })
})

