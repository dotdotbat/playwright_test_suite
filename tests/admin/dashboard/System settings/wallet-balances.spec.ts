import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
import * as allure from "allure-js-commons";

require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/wallet_balance');
}) ;

test.describe("Wallet Balances table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Wallet Balances' })).toBeVisible();
        }
        catch{
            await page.getByText('chevron_right System Settings').click();
        }        
        
        await page.getByRole('link', { name: 'Wallet Balances' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/wallet_balance')
    });

    test('Has all columns', async ({ page }) => {        
        test.slow()//this table is vast. This test isn't doing anything special, but its execution takes 29.2 seconds - 0.8 seconds shy of a timeout. 
        await test.step('Filter rows to entry with known values',async () => {
            await page.goto('https://devploua.deltaplan.pro/table/wallet_balance?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=a5a86923-d995-11ef-883f-be337fc2f577');
            await expect(page.getByRole('link', { name: 'a5a8...f577' })).toBeVisible({timeout:20000});
        });
        

        await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot(`
          - grid:
            - rowgroup:
              - row "Wallet Ecosystem":
                - columnheader "Wallet"
                - columnheader "Ecosystem"
              - row "UUID Subject Wallet Wallet Address Law type Use type Blockchain Currency Sum Recounted":
                - columnheader "UUID"
                - columnheader "Subject"
                - columnheader "Wallet"
                - columnheader "Wallet Address"
                - columnheader "Law type"
                - columnheader "Use type"
                - columnheader "Blockchain"
                - columnheader "Currency"
                - columnheader "Sum"
                - columnheader "Recounted"
            - rowgroup:
              - row /a5a8\\.\\.\\.f577 wallet_api TestEVM 0x359\\.\\.\\.FC1B7 Full System Hot Ethereum ETH \\d+\\.\\d+ unchecked/:
                - gridcell "a5a8...f577":
                  - link "a5a8...f577":
                    - /url: https://devploua.deltaplan.pro/table/wallet_balance/a5a86923-d995-11ef-883f-be337fc2f577
                - gridcell "wallet_api"
                - gridcell "TestEVM":
                  - link "TestEVM":
                    - /url: https://devploua.deltaplan.pro/table/wallet/402c9ea8-236a-4a9d-b8ce-b7e7c8b99e7f
                - gridcell "0x359...FC1B7":
                  - link "0x359...FC1B7":
                    - /url: https://etherscan.io/address/0x359D5c8cDA5fFB064502AaB477473BeE39eFC1B7
                - gridcell "Full"
                - gridcell "System Hot"
                - gridcell "Ethereum"
                - gridcell "ETH"
                - gridcell /\\d+\\.\\d+/
                - gridcell "unchecked":
                  - checkbox "unchecked" [disabled]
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
            - grid:
              - rowgroup:
                - row "Wallet Ecosystem":
                  - columnheader "Wallet"
                  - columnheader "Ecosystem"
                - row "Wallet Wallet Address Law type Use type Blockchain Currency Sum Recounted Current Created":
                  - columnheader "Wallet"
                  - columnheader "Wallet Address"
                  - columnheader "Law type"
                  - columnheader "Use type"
                  - columnheader "Blockchain"
                  - columnheader "Currency"
                  - columnheader "Sum"
                  - columnheader "Recounted"
                  - columnheader "Current"
                  - columnheader "Created"
              - rowgroup:
                - row /TestEVM 0x359\\.\\.\\.FC1B7 Full System Hot Ethereum ETH \\d+\\.\\d+ unchecked unchecked \\d+, Jan \\d+ \\(\\d+:\\d+\\)/:
                  - gridcell "TestEVM":
                    - link "TestEVM":
                      - /url: https://devploua.deltaplan.pro/table/wallet/402c9ea8-236a-4a9d-b8ce-b7e7c8b99e7f
                  - gridcell "0x359...FC1B7":
                    - link "0x359...FC1B7":
                      - /url: https://etherscan.io/address/0x359D5c8cDA5fFB064502AaB477473BeE39eFC1B7
                  - gridcell "Full"
                  - gridcell "System Hot"
                  - gridcell "Ethereum"
                  - gridcell "ETH"
                  - gridcell /\\d+\\.\\d+/
                  - gridcell "unchecked":
                    - checkbox "unchecked" [disabled]
                  - gridcell "unchecked":
                    - checkbox "unchecked" [disabled]
                  - gridcell /\\d+, Jan \\d+ \\(\\d+:\\d+\\)/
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