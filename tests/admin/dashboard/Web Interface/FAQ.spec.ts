//e3b91290-a769-414b-a288-c481031c281e
import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/faq');
}) ;

test.describe("Faq table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Faq' })).toBeVisible();
        await page.getByRole('link', { name: 'Faq' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/faq')
    });

})