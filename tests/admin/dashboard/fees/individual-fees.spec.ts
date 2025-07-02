//individual fees are a subset of individual fees. Those are fees applied to all merchants

import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {
    await page.goto('https://devploua.deltaplan.pro/table/fee');
}) ;

test.describe("Individual fees table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'individual fees' })).toBeVisible();
        await page.getByRole('link', { name: 'individual fees' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/fee')
    });
})