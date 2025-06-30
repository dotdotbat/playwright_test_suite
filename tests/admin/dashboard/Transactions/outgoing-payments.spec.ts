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


    test('Has all columns', async ({ page }) => {
        
        await test.step('Filter rows to entry with known values',async () => {
            await page.goto("https://devploua.deltaplan.pro/table/outgoing_payment?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=73d3a550-879b-4458-b250-af1591829bce");
        });
        
        await test.step('UUID',async ()=>{
            await expect(page.getByText('UUID',{ exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: '73d3...9bce' })).toBeVisible();
        });
        
        await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot(`
          - text: 1 to 1 of 1. Page 1 of 1
          - grid:
            - rowgroup:
              - row "Trade Ecosystem":
                - columnheader "Trade"
                - columnheader "Ecosystem"
              - row "UUID Type Outgoing Registry Merchant Shop Law type Blockchain Currency Amount Fee":
                - columnheader "UUID"
                - columnheader "Type"
                - columnheader "Outgoing Registry"
                - columnheader "Merchant"
                - columnheader "Shop"
                - columnheader "Law type"
                - columnheader "Blockchain"
                - columnheader "Currency"
                - columnheader "Amount"
                - columnheader "Fee"
            - rowgroup:
              - row "73d3...9bce Outgoing Payment QA Roboregistery QA robomerchant QA roboshop Full Polygon USDT 2 withdrawal":
                - gridcell "73d3...9bce":
                  - link "73d3...9bce":
                    - /url: https://devploua.deltaplan.pro/table/outgoing_payment/73d3a550-879b-4458-b250-af1591829bce
                - gridcell "Outgoing Payment"
                - gridcell "QA Roboregistery":
                  - link "QA Roboregistery":
                    - /url: https://devploua.deltaplan.pro/table/outgoing_registry/5c0b2827-7232-48f3-ac46-85ca7b096ace
                - gridcell "QA robomerchant":
                  - link "QA robomerchant":
                    - /url: https://devploua.deltaplan.pro/table/merchant/e0f63f86-c399-4d6a-8506-e0bfec7b9057
                - gridcell "QA roboshop":
                  - link "QA roboshop":
                    - /url: https://devploua.deltaplan.pro/table/shop/3f7fbd16-8c63-443e-8142-05e5be2c0bdd
                - gridcell "Full"
                - gridcell "Polygon"
                - gridcell "USDT"
                - gridcell "2"
                - gridcell "withdrawal":
                  - link "withdrawal":
                    - /url: https://devploua.deltaplan.pro/table/tariff/037dac43-c42c-4282-87e1-d16750fc0377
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
              - row "Trade Ecosystem Beneficiary Wallet":
                - columnheader "Trade"
                - columnheader "Ecosystem"
                - columnheader "Beneficiary"
                - columnheader "Wallet"
              - row "Law type Blockchain Currency Amount Fee Status Name Reference Address Country Address To Wallet From":
                - columnheader "Law type"
                - columnheader "Blockchain"
                - columnheader "Currency"
                - columnheader "Amount"
                - columnheader "Fee"
                - columnheader "Status"
                - columnheader "Name"
                - columnheader "Reference"
                - columnheader "Address"
                - columnheader "Country"
                - columnheader "Address To"
                - columnheader "Wallet From"
            - rowgroup:
              - row /Full Polygon USDT 2 withdrawal created QA robobeneficiary refertomyshinymetal@s[\\d,.]+[hmsp]+ Directly above the sewers of New York United States Direc\\.\\.\\. York QA robowallet payout/:
                - gridcell "Full"
                - gridcell "Polygon"
                - gridcell "USDT"
                - gridcell "2"
                - gridcell "withdrawal":
                  - link "withdrawal":
                    - /url: https://devploua.deltaplan.pro/table/tariff/037dac43-c42c-4282-87e1-d16750fc0377
                - gridcell "created"
                - gridcell "QA robobeneficiary"
                - gridcell /refertomyshinymetal@s[\\d,.]+[hmsp]+/:
                  - link /refertomyshinymetal@s[\\d,.]+[hmsp]+/:
                    - /url: mailto:refertomyshinymetal@s.s
                - gridcell "Directly above the sewers of New York"
                - gridcell "United States"
                - gridcell "Direc... York":
                  - link "Direc... York":
                    - /url: https://polygonscan.com/address/Directly below the sewers of New York
                - gridcell "QA robowallet payout":
                  - link "QA robowallet payout":
                    - /url: https://devploua.deltaplan.pro/table/wallet/95f37487-79f5-403d-b56f-5c7a53f5c07a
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
              - row "Beneficiary Wallet Fee Info":
                - columnheader "Beneficiary"
                - columnheader "Wallet"
                - columnheader "Fee"
                - columnheader "Info"
              - row "Address Country Address To Wallet From TX Sum Percent Notless Fix Reference Scope Start At Created":
                - columnheader "Address"
                - columnheader "Country"
                - columnheader "Address To"
                - columnheader "Wallet From"
                - columnheader "TX"
                - columnheader "Sum"
                - columnheader "Percent"
                - columnheader "Notless"
                - columnheader "Fix"
                - columnheader "Reference"
                - columnheader "Scope"
                - columnheader "Start At"
                - columnheader "Created"
            - rowgroup:
              - row /Directly above the sewers of New York United States Direc\\.\\.\\. York QA robowallet payout \\d+\\.\\d+ 3 \\d+\\.\\d+ \\d+\\.\\d+ th@tstheproduct\\.reference single \\d+, May \\d+ \\(\\d+:\\d+\\) \\d+, May \\d+ \\(\\d+:\\d+\\)/:
                - gridcell "Directly above the sewers of New York"
                - gridcell "United States"
                - gridcell "Direc... York":
                  - link "Direc... York":
                    - /url: https://polygonscan.com/address/Directly below the sewers of New York
                - gridcell "QA robowallet payout":
                  - link "QA robowallet payout":
                    - /url: https://devploua.deltaplan.pro/table/wallet/95f37487-79f5-403d-b56f-5c7a53f5c07a
                - gridcell
                - gridcell /\\d+\\.\\d+/
                - gridcell "3"
                - gridcell /\\d+\\.\\d+/
                - gridcell /\\d+\\.\\d+/
                - gridcell "th@tstheproduct.reference"
                - gridcell "single"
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

        await scroll_to_reveal_rest_of_the_table(page);
        await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot(`
          - text: 1 to 1 of 1. Page 1 of 1
          - grid:
            - rowgroup:
              - row "Wallet Fee Info":
                - columnheader "Wallet"
                - columnheader "Fee"
                - columnheader "Info"
              - row "Wallet From TX Sum Percent Notless Fix Reference Scope Start At Created Updated":
                - columnheader "Wallet From"
                - columnheader "TX"
                - columnheader "Sum"
                - columnheader "Percent"
                - columnheader "Notless"
                - columnheader "Fix"
                - columnheader "Reference"
                - columnheader "Scope"
                - columnheader "Start At"
                - columnheader "Created"
                - columnheader "Updated"
            - rowgroup:
              - row /QA robowallet payout \\d+\\.\\d+ 3 \\d+\\.\\d+ \\d+\\.\\d+ th@tstheproduct\\.reference single \\d+, May \\d+ \\(\\d+:\\d+\\) \\d+, May \\d+ \\(\\d+:\\d+\\) \\d+, May \\d+ \\(\\d+:\\d+\\)/:
                - gridcell "QA robowallet payout":
                  - link "QA robowallet payout":
                    - /url: https://devploua.deltaplan.pro/table/wallet/95f37487-79f5-403d-b56f-5c7a53f5c07a
                - gridcell
                - gridcell /\\d+\\.\\d+/
                - gridcell "3"
                - gridcell /\\d+\\.\\d+/
                - gridcell /\\d+\\.\\d+/
                - gridcell "th@tstheproduct.reference"
                - gridcell "single"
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