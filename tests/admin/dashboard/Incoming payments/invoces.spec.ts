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

    test('Has all columns', async ({ page }) => {        
        await test.step('Filter rows to entry with known values',async () => {
            await page.goto("https://devploua.deltaplan.pro/table/incoming_payment_invoice?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=e3b91290-a769-414b-a288-c481031c281e")
        });


        await test.step('UUID',async ()=>{
            await expect(page.getByText('UUID', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'e3b9...281e' })).toBeVisible();
        });        
        
        await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot(`
          - text: 1 to 1 of 1. Page 1 of 1
          - grid:
            - rowgroup:
              - row "Trade Ecosystem":
                - columnheader "Trade"
                - columnheader "Ecosystem"
              - row "UUID Type Description Merchant Shop Law type Wallet Blockchain Currency":
                - columnheader "UUID"
                - columnheader "Type"
                - columnheader "Description"
                - columnheader "Merchant"
                - columnheader "Shop"
                - columnheader "Law type"
                - columnheader "Wallet"
                - columnheader "Blockchain"
                - columnheader "Currency"
            - rowgroup:
              - row "e3b9...281e Incoming Payment An incoming payment invoice created for automatic QA testing purposes. QA robomerchant QA roboshop Full QA robowallet payout Polygon USDT":
                - gridcell "e3b9...281e":
                  - link "e3b9...281e":
                    - /url: https://devploua.deltaplan.pro/table/incoming_payment_invoice/e3b91290-a769-414b-a288-c481031c281e
                - gridcell "Incoming Payment"
                - gridcell "An incoming payment invoice created for automatic QA testing purposes."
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
        `)
        await scroll_to_reveal_rest_of_the_table(page);
        
        await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot(`
          - text: 1 to 1 of 1. Page 1 of 1
          - grid:
            - rowgroup:
              - row "Trade Ecosystem Fee":
                - columnheader "Trade"
                - columnheader "Ecosystem"
                - columnheader "Fee"
              - row "Law type Wallet Blockchain Currency Sum Fee Sum Percent Notless Fix Reference Scope Status":
                - columnheader "Law type"
                - columnheader "Wallet"
                - columnheader "Blockchain"
                - columnheader "Currency"
                - columnheader "Sum"
                - columnheader "Fee"
                - columnheader "Sum"
                - columnheader "Percent"
                - columnheader "Notless"
                - columnheader "Fix"
                - columnheader "Reference"
                - columnheader "Scope"
                - columnheader "Status"
            - rowgroup:
              - row /Full QA robowallet payout Polygon USDT \\d+\\.\\d+ 3f72\\.\\.\\.d65a \\d+\\.\\d+ \\d+ \\d+\\.\\d+ \\d+\\.\\d+ oxford link failed/:
                - gridcell "Full"
                - gridcell "QA robowallet payout":
                  - link "QA robowallet payout":
                    - /url: https://devploua.deltaplan.pro/table/wallet/95f37487-79f5-403d-b56f-5c7a53f5c07a
                - gridcell "Polygon"
                - gridcell "USDT"
                - gridcell /\\d+\\.\\d+/
                - gridcell "3f72...d65a":
                  - link "3f72...d65a":
                    - /url: https://devploua.deltaplan.pro/table/fee/3f727204-2189-4a5e-b198-44a4e586d65a
                - gridcell /\\d+\\.\\d+/
                - gridcell /\\d+/
                - gridcell /\\d+\\.\\d+/
                - gridcell /\\d+\\.\\d+/
                - gridcell "oxford"
                - gridcell "link"
                - gridcell "failed"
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
              - row "Fee Related":
                - columnheader "Fee"
                - columnheader "Related"
              - row "Notless Fix Reference Scope Status Treatment Manual Payment Link Payment Lock Transaction From Address Received At":
                - columnheader "Notless"
                - columnheader "Fix"
                - columnheader "Reference"
                - columnheader "Scope"
                - columnheader "Status"
                - columnheader "Treatment"
                - columnheader "Manual"
                - columnheader "Payment Link"
                - columnheader "Payment Lock"
                - columnheader "Transaction"
                - columnheader "From Address"
                - columnheader "Received At"
            - rowgroup:
              - row /\\d+\\.\\d+ \\d+\\.\\d+ oxford link failed TOQOZB payment outgoing_payment \\d+, Jul \\d+ \\(\\d+:\\d+\\)/:
                - gridcell /\\d+\\.\\d+/
                - gridcell /\\d+\\.\\d+/
                - gridcell "oxford"
                - gridcell "link"
                - gridcell "failed"
                - gridcell
                - gridcell
                - gridcell "TOQOZB":
                  - link "TOQOZB":
                    - /url: https://devploua.deltaplan.pro/table/incoming_payment_link/68bc5ecf-1159-11f0-8f41-be337fc2f577
                - gridcell "payment":
                  - link "payment":
                    - /url: https://devploua.deltaplan.pro/table/incoming_payment_lock/020c0f90-214a-11f0-91b8-be337fc2f577
                - gridcell "outgoing_payment":
                  - link "outgoing_payment":
                    - /url: https://devploua.deltaplan.pro/table/wallet_transaction/bcfdf2d1-d995-11ef-883f-be337fc2f577
                - gridcell
                - gridcell /\\d+, Jul \\d+ \\(\\d+:\\d+\\)/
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
              - row "Related Info":
                - columnheader "Related"
                - columnheader "Info"
              - row "Manual Payment Link Payment Lock Transaction From Address Received At Finish At Created Updated":
                - columnheader "Manual"
                - columnheader "Payment Link"
                - columnheader "Payment Lock"
                - columnheader "Transaction"
                - columnheader "From Address"
                - columnheader "Received At"
                - columnheader "Finish At"
                - columnheader "Created"
                - columnheader "Updated"
            - rowgroup:
              - row /TOQOZB payment outgoing_payment \\d+, Jul \\d+ \\(\\d+:\\d+\\) \\d+, Mar \\d+ \\(\\d+:\\d+\\) \\d+, May \\d+ \\(\\d+:\\d+\\) \\d+, May \\d+ \\(\\d+:\\d+\\)/:
                - gridcell
                - gridcell "TOQOZB":
                  - link "TOQOZB":
                    - /url: https://devploua.deltaplan.pro/table/incoming_payment_link/68bc5ecf-1159-11f0-8f41-be337fc2f577
                - gridcell "payment":
                  - link "payment":
                    - /url: https://devploua.deltaplan.pro/table/incoming_payment_lock/020c0f90-214a-11f0-91b8-be337fc2f577
                - gridcell "outgoing_payment":
                  - link "outgoing_payment":
                    - /url: https://devploua.deltaplan.pro/table/wallet_transaction/bcfdf2d1-d995-11ef-883f-be337fc2f577
                - gridcell
                - gridcell /\\d+, Jul \\d+ \\(\\d+:\\d+\\)/
                - gridcell /\\d+, Mar \\d+ \\(\\d+:\\d+\\)/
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