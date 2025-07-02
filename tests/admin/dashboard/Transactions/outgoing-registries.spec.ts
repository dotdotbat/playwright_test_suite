import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries } from '../../../../util-steps';
require("dotenv").config()

test.describe("Outgoing Registeries table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Outgoing Registries' })).toBeVisible();
        await page.getByRole('link', { name: 'Outgoing Registries' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/outgoing_registry');
    });

    
})