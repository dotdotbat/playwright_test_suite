import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../../util-steps';
import { delete_all_shops_with_title } from './api-helpers';
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/shop');
});

test.describe("Shops table", () => {
    test('can be navigated to', async ({ page }) => {
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try {
            await expect(page.getByRole('link', { name: 'Shops' })).toBeVisible();
        } catch {
            await page.getByText('chevron_right Merchants').click();
        }

        await page.getByRole('link', { name: 'Shops' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/shop')
    });

    test('Has all columns', async ({ page }) => {

        await test.step('Filter rows to entry with known values', async () => {
            await expect_table_has_at_least_n_data_entries(2, page)

            await page.locator('div:nth-child(2) > .ag-header-cell-comp-wrapper > .ag-cell-label-container > span:nth-child(2) > .ag-icon').click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('QA robo');
            await expect(page.getByRole('link', { name: '3f7f...0bdd' })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'QA roboshop' })).toBeVisible();

            await page.locator('.ag-status-bar').click()
            await expect_table_has_exactly_n_data_entries(1, page)
        });

        await test.step('UUID', async () => {
            await expect(page.getByText('UUID')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('UUID');
            await expect(page.getByRole('link', { name: '3f7f...0bdd' })).toBeVisible();
        });

        await test.step('Title', async () => {
            await expect(page.getByText('Title', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'QA roboshop' })).toBeVisible();
        });

        await test.step('Description', async () => {
            await expect(page.getByText('Description')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'shop used for automated' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('shop used for automated testing by the server at https://v2202505271859338500.powersrv.de/');
        });

        await test.step('Merchant', async () => {
            await expect(page.getByText('Merchant', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'QA robomerchant' })).toBeVisible();
        });

        await test.step('Moderation', async () => {
            await expect(page.getByText('Moderation')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'not_needed' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('not_needed');
        });


        await test.step('URL', async () => {
            await expect(page.getByText('URL', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'https://v2202505271859338500.powersrv.de/', exact: true })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('https://v2202505271859338500.powersrv.de/');
        });

        await scroll_to_reveal_rest_of_the_table(page)

        await test.step('Callback URL', async () => {
            await expect(page.getByText('Callback URL')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('https://v2202505271859338500.powersrv.de/callback');
        });

        await test.step('Success URL', async () => {
            await expect(page.getByText('Success URL')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('https://v2202505271859338500.powersrv.de/success');
        });

        await test.step('Fail URL', async () => {
            await expect(page.getByText('Fail URL')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('https://v2202505271859338500.powersrv.de/fail');
        });

        await test.step('Active', async () => {
            await expect(page.getByText('Active')).toBeVisible();
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell' })).toBeChecked();
        });

        await test.step('Info', async () => {
            await expect(page.getByText('Info')).toBeVisible();
        });

        await test.step('Created', async () => {
            await expect(page.getByText('Created')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('2025, May 16 (09:15)');
        });

        await test.step('Updated', async () => {
            await expect(page.getByText('Updated')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('2025, May 16 (09:15)');
        });

        await test.step('Export button', async () => {
            await expect(page.getByRole('button', { name: 'Export' })).toBeVisible();
        });

        await test.step('Create button', async () => {
            await expect(page.getByRole('button', { name: 'Create' })).toBeVisible();
        });

    })
})

test.describe("Shop", () => {
    test.skip("can be created and deleted", async ({ page }) => {
        const shop_title = 'Mayfly QA roboshop';
        await delete_all_shops_with_title(page, shop_title);
        await page.goto("https://devploua.deltaplan.pro/table/shop");
        await page.getByRole('button', { name: 'Create' }).click();
        await page.locator('div').filter({ hasText: 'Title' }).nth(4).click();
        await page.getByRole('textbox', { name: 'Title' }).fill(shop_title);
        await page.getByRole('textbox', { name: 'Description' }).click();
        await page.getByRole('textbox', { name: 'Description' }).fill('This shop exists only a few moments and then should be deleted. ');
        await page.locator('div').filter({ hasText: 'Merchant' }).nth(2).click();
        await page.getByRole('textbox', { name: 'Type here...' }).fill('QA robomercha');
        await page.getByText('QA robomerchant').click();
        await page.locator('div').filter({ hasText: /^URL$/ }).first().click();
        await page.getByRole('textbox', { name: 'URL', exact: true }).fill('https://hello.com');
        await page.getByRole('textbox', { name: 'URL', exact: true }).press('Enter');
        await page.locator('div').filter({ hasText: 'Callback URL' }).nth(2).click();
        await page.getByRole('textbox', { name: 'Callback URL' }).fill('https://callback.com');
        await page.getByRole('textbox', { name: 'Callback URL' }).press('Tab');
        await page.locator('div').filter({ hasText: 'Success URL' }).nth(2).click();
        await page.getByRole('textbox', { name: 'Success URL' }).fill('https://success.com');
        await page.locator('div').filter({ hasText: 'Fail URL' }).nth(2).click();
        await page.getByRole('textbox', { name: 'Fail URL' }).fill('https://fail.com');
        await page.locator('div').filter({ hasText: 'Outgoing API Key' }).nth(2).click();
        await page.getByRole('textbox', { name: 'Outgoing API Key' }).fill('outgoingapikeyinput');
        await page.locator('div').filter({ hasText: 'Incoming API Key' }).nth(2).click();
        await page.getByRole('textbox', { name: 'Incoming API Key' }).fill('incomingapikeyinput');
        await page.locator('div').filter({ hasText: 'Payment Amount Tolerance' }).nth(2).click();
        await page.getByRole('spinbutton', { name: 'Payment Amount Tolerance' }).fill('0.01');
        await page.getByText('General API Key').click();
        await page.locator('div').filter({ hasText: 'General API Key' }).nth(4).click();
        await page.locator('div').filter({ hasText: 'General API Key' }).nth(2).click();
        await page.getByRole('textbox', { name: 'General API Key' }).fill('generalapikeyinput');
        await page.locator('div').filter({ hasText: 'Moderation' }).nth(2).click();
        await page.getByRole('option', { name: 'Pending' }).click();
        await page.getByRole('button', { name: 'Save' }).click();
        await expect(page.getByText('Mayfly Qa Roboshop(Shop)UUID')).toMatchAriaSnapshot(`
            - text: Mayfly Qa Roboshop (Shop)
            - table:
            - row "UUID 6ec09f13-d996-47b9-8650-d7252d358661":
                - cell "UUID"
                - cell "6ec09f13-d996-47b9-8650-d7252d358661"
            - row "Title Mayfly QA roboshop":
                - cell "Title"
                - cell "Mayfly QA roboshop"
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
            - row "Payment Amount Tolerance 0.01":
                - cell "Payment Amount Tolerance"
                - cell "0.01"
            - row "General API Key gene********nput":
                - cell "General API Key"
                - cell "gene********nput"
            - row "Moderation Pending":
                - cell "Moderation"
                - cell "Pending"
            - row "Change moderation Set new Moderation status Pending":
                - cell "Change moderation"
                - cell "Set new Moderation status Pending":
                - text: Set new Moderation status
                - combobox "Set new Moderation status Pending": Pending
            - row "Created 2025, Jun 25 (08:03)":
                - cell "Created"
                - cell "2025, Jun 25 (08:03)"
            - row "Updated 2025, Jun 25 (08:03)":
                - cell "Updated"
                - cell "2025, Jun 25 (08:03)"
            - button "Delete"
            - button "Deactivate"
            - link "Edit":
            - /url: https://devploua.deltaplan.pro/table/shop/6ec09f13-d996-47b9-8650-d7252d358661/edit
            `)

            await page.locator('div').filter({ hasText: 'Set new Moderation' }).nth(1).click();
            await page.getByRole('option', { name: 'Declined' }).click();
            await page.getByRole('button', { name: 'Save' }).click();
            await expect(page.getByRole('cell', { name: 'Set new Moderation status' })).toMatchAriaSnapshot(`
              - cell "Set new Moderation status Declined":
                - combobox "Set new Moderation status Declined"
              `);
            
            
              await page.getByRole('button', { name: 'Deactivate' }).click();
              await page.getByRole('button', { name: 'Activate' }).click();
              page.once('dialog', dialog => {
                console.log(`Dialog message: ${dialog.message()}`);
                dialog.dismiss().catch(() => {});
              });
              await page.getByRole('button', { name: 'Delete' }).click();
    })
})

