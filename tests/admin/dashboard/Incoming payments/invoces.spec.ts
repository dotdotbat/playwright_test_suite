import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
import * as allure from "allure-js-commons";
require("dotenv").config()

// test.beforeEach(async ({ page }) => {

//     await page.goto('https://devploua.deltaplan.pro/table/incoming_payment_invoice');
// }) ;

test.describe("Incoming Payment Invoices table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Incoming Payment Invoices' })).toBeVisible();
        await page.getByRole('link', { name: 'Incoming Payment Invoices' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/incoming_payment_invoice')
    });

})