//e3b91290-a769-414b-a288-c481031c281e
import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
import * as allure from "allure-js-commons";
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/incoming_payment_lock');
}) ;

test.describe("Incoming Payment Locks table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Incoming Payment Locks' })).toBeVisible();
        await page.getByRole('link', { name: 'Incoming Payment Locks' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/incoming_payment_lock')
    });

    test('Has all columns', async ({ page }) => {        
        await test.step('Filter rows to entry with known values',async () => {
            await page.goto("https://devploua.deltaplan.pro/table/incoming_payment_lock?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=b77638c3-5893-45cc-a627-21af33cb1649")
        });
        
        await test.step('UUID',async ()=>{
            await expect(page.getByText('UUID', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'b776...1649' })).toBeVisible();
        });
        
        await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot(`
          - text: 1 to 1 of 1. Page 1 of 1
          - grid:
            - rowgroup:
              - row "Trade Ecosystem":
                - columnheader "Trade"
                - columnheader "Ecosystem"
              - row "UUID Type Merchant Shop Law Type Wallet To Blockchain Currency Sum Reference":
                - columnheader "UUID"
                - columnheader "Type"
                - columnheader "Merchant"
                - columnheader "Shop"
                - columnheader "Law Type"
                - columnheader "Wallet To"
                - columnheader "Blockchain"
                - columnheader "Currency"
                - columnheader "Sum"
                - columnheader "Reference"
            - rowgroup:
              - row /b776\\.\\.\\.\\d+ Incoming Payment QA robomerchant QA roboshop Full QA robowallet payout Polygon USDT 2\\.4 Ora ora/:
                - gridcell /b776\\.\\.\\.\\d+/:
                  - link /b776\\.\\.\\.\\d+/:
                    - /url: https://devploua.deltaplan.pro/table/incoming_payment_lock/b77638c3-5893-45cc-a627-21af33cb1649
                - gridcell "Incoming Payment"
                - gridcell "QA robomerchant":
                  - link "QA robomerchant":
                    - /url: https://devploua.deltaplan.pro/table/merchant/e0f63f86-c399-4d6a-8506-e0bfec7b9057
                - gridcell "QA roboshop":
                  - link "QA roboshop":
                    - /url: https://devploua.deltaplan.pro/table/shop/3f7fbd16-8c63-443e-8142-05e5be2c0bdd
                - gridcell "Full"
                - gridcell "QA robowallet payout":
                  - link "QA robowallet payout":
                    - /url: https://devploua.deltaplan.pro/table/wallet/95f37487-79f5-403d-b56f-5c7a53f5c07a
                - gridcell "Polygon"
                - gridcell "USDT"
                - gridcell "2.4"
                - gridcell "Ora ora"
            - rowgroup
            - rowgroup
            - rowgroup
          - status
          - status
          - status
          - text: "Page Size:"
          - combobox "Page Size"
          - text: 1 to 1 of 1
          - button "First Page" [disabled]
          - button "Previous Page" [disabled]
          - text: Page 1 of 1
          - button "Next Page" [disabled]
          - button "Last Page" [disabled]
        `);

        await scroll_to_reveal_rest_of_the_table(page);
        
        await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot(`
          - text: 1 to 1 of 1. Page 1 of 1
          - grid:
            - rowgroup:
              - row "Ecosystem Info":
                - columnheader "Ecosystem"
                - columnheader "Info"
              - row "Blockchain Currency Sum Reference Invoice Inv. Status TX Finish At Created Updated":
                - columnheader "Blockchain"
                - columnheader "Currency"
                - columnheader "Sum"
                - columnheader "Reference"
                - columnheader "Invoice"
                - columnheader "Inv. Status"
                - columnheader "TX"
                - columnheader "Finish At"
                - columnheader "Created"
                - columnheader "Updated"
            - rowgroup:
              - row /Polygon USDT 2\\.4 Ora ora payment failed \\d+, May \\d+ \\(\\d+:\\d+\\) \\d+, May \\d+ \\(\\d+:\\d+\\) \\d+, May \\d+ \\(\\d+:\\d+\\)/:
                - gridcell "Polygon"
                - gridcell "USDT"
                - gridcell "2.4"
                - gridcell "Ora ora"
                - gridcell "payment":
                  - link "payment":
                    - /url: https://devploua.deltaplan.pro/table/incoming_payment_invoice/02828f39-1b9e-11f0-bf08-be337fc2f577
                - gridcell "failed"
                - gridcell
                - gridcell /\\d+, May \\d+ \\(\\d+:\\d+\\)/
                - gridcell /\\d+, May \\d+ \\(\\d+:\\d+\\)/
                - gridcell /\\d+, May \\d+ \\(\\d+:\\d+\\)/
            - rowgroup
            - rowgroup
            - rowgroup
          - status
          - status
          - status
          - text: "Page Size:"
          - combobox "Page Size"
          - text: 1 to 1 of 1
          - button "First Page" [disabled]
          - button "Previous Page" [disabled]
          - text: Page 1 of 1
          - button "Next Page" [disabled]
          - button "Last Page" [disabled]
        `);
     
    }) 
})