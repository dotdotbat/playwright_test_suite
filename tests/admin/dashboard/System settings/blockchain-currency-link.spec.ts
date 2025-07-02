import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/blockchain_currency_link');
});

test.describe("Blockchain Currency links table", () => {
    test('can be navigated to', async ({ page }) => {
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try {
            await expect(page.getByRole('link', { name: 'Blockchain Currency links' })).toBeVisible();
        }
        catch {
            await page.getByText('chevron_right System Settings').click();
        }
        await page.getByRole('link', { name: 'Blockchain Currency links' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/blockchain_currency_link')
    });

    test('Has a contract address value', async ({ page }) => {
        await test.step('contract address', async () => {
            await expect(page.getByText('Contract Address')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'https://Test_Shop_M.com' })).toBeVisible();
        });
    })
})