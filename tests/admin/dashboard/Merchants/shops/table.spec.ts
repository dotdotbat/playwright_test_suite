import test, { expect } from 'playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../../util-steps';
require("dotenv").config()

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
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/shop');
    });

    test('Has all columns', async ({ page }) => {
        await test.step('Filter rows to entry with known values', async () => {
            await page.goto("https://devploua.deltaplan.pro/table/shop?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=Qa%20roboshop");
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

        await scroll_to_reveal_rest_of_the_table(page);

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

    });
});
