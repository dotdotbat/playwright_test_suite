import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
import * as allure from "allure-js-commons";
require("dotenv").config()

test.beforeEach(async ({ page }) => {
    await page.goto('https://devploua.deltaplan.pro/table/transaction');
}) ;

test.describe("Transactions table", ()=>{
    test.skip('can be navigated to', async ({ page }) => {
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Transactions' }).first()).toBeVisible();
        }catch{
            await page.getByText('expand_more Transactions').click();
        }
        await page.getByRole('link', { name: 'Transactions' }).first().click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/transaction')
    });
    
    test('Displays TX value', async ({page})=>{
        await test.step('filter to a Transaction with a non-empty TX entry',async () => {
            await page.locator('.ag-cell-label-container > span:nth-child(2) > .ag-icon').first().click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('62e55a0c-370b-11f0-91b8-be337fc2f577');
            await page.locator('body').click();
        });
        
        await scroll_to_reveal_rest_of_the_table(page)
        
        await test.step('TX',async () => {
            await expect(page.getByText('TX')).toBeVisible();
            await expect(page.getByRole('link', { name: '0x209...efb85' })).toBeVisible();
        });
    });
})