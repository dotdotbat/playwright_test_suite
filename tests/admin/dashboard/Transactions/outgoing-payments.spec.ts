import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
import * as allure from "allure-js-commons";
require("dotenv").config()

test.beforeEach(async ({ page }) => {
    await page.goto('https://devploua.deltaplan.pro/table/outgoing_payment');
}) ;

test.describe("Outgoing Payments table", ()=>{
    test('can be navigated to', async ({ page }) => {
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Outgoing Payments' }).first()).toBeVisible();
        }catch{
            await page.getByText('expand_more Outgoing Payments').click();
        }
        await page.getByRole('link', { name: 'Outgoing Payments' }).first().click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/outgoing_payment')
    });
    
    test('displays TX value for entries with it', async ({page})=>{
        await test.step('filter to entry with a non-empty TX value',async ()=>{
            await page.goto("https://devploua.deltaplan.pro/table/outgoing_payment?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=equals&filterModel%5Buuid%5D%5Bfilter%5D=db2fc459-3704-11f0-91b8-be337fc2f577")
        });

        await test.step('UUID',async ()=>{
            await expect(page.getByText('UUID',{ exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'db2f...f577' })).toBeVisible();
        });

        await scroll_to_reveal_rest_of_the_table(page);
        await scroll_to_reveal_rest_of_the_table(page);
        await scroll_to_reveal_rest_of_the_table(page);

        await test.step('TX',async ()=>{
            await expect(page.getByText('TX')).toBeVisible();
            await expect(page.getByRole('link', { name: '0x209...efb85' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('0x209...efb85');
        });
    });
})