import test, { expect } from 'playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../../util-steps';
require("dotenv").config()

test.describe("Shops table", () => {
    test('can be navigated to',{
        tag:"@smoke"
    }, async ({ page }) => {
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

    
});
