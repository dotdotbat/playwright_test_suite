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

    test('Shows basic fees', async ({ page }) => {
        await test.step('Filter rows to entry with known values', async () => {
            await page.goto("https://devploua.deltaplan.pro/table/fee?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=8898a76a-710a-4f78-99ac-ee524da985a5")
        });

        await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot(`
          - text: 1 to 1 of 1. Page 1 of 1
          - grid:
            - rowgroup:
              - row "Fee Characteristic Amount Other":
                - columnheader "Fee Characteristic"
                - columnheader "Amount"
                - columnheader "Other"
              - row "Column with Header Selection UUID Merchant Type Blockchain Currency Active % Min, USD Fixed Gas Acts From":
                - columnheader "Column with Header Selection":
                  - checkbox "Column with Header Selection"
                - columnheader "UUID"
                - columnheader "Merchant"
                - columnheader "Type"
                - columnheader "Blockchain"
                - columnheader "Currency"
                - columnheader "Active"
                - columnheader "%"
                - columnheader "Min, USD"
                - columnheader "Fixed"
                - columnheader "Gas"
                - columnheader "Acts From"
            - rowgroup:
              - row /Press Space to toggle row selection \\(unchecked\\) \\d+\\.\\.\\.85a5 Outgoing Payment Polygon POL Press SPACE to toggle cell value \\(checked\\) 1\\.0 0\\.0 0\\.0 plus 0\\.0/:
                - gridcell "Press Space to toggle row selection (unchecked)":
                  - checkbox "Press Space to toggle row selection (unchecked)"
                - gridcell /\\d+\\.\\.\\.85a5/:
                  - link /\\d+\\.\\.\\.85a5/:
                    - /url: https://devploua.deltaplan.pro/table/fee/8898a76a-710a-4f78-99ac-ee524da985a5
                - gridcell:
                  - link:
                    - /url: https://devploua.deltaplan.pro/table/merchant/0
                - gridcell "Outgoing Payment"
                - gridcell "Polygon"
                - gridcell "POL"
                - gridcell "Press SPACE to toggle cell value (checked)":
                  - checkbox "Press SPACE to toggle cell value (checked)" [checked]
                - gridcell "1.0"
                - gridcell "0.0"
                - gridcell "0.0"
                - gridcell "plus"
                - gridcell "0.0"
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
        await scroll_to_reveal_rest_of_the_table(page)
        await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot(`
          - text: 1 to 1 of 1. Page 1 of 1
          - grid:
            - rowgroup:
              - row "Fee Characteristic Amount Other Period of Validity Info":
                - columnheader "Fee Characteristic"
                - columnheader "Amount"
                - columnheader "Other"
                - columnheader "Period of Validity"
                - columnheader "Info"
              - row "Currency Active % Min, USD Fixed Gas Acts From Start End Created Updated":
                - columnheader "Currency"
                - columnheader "Active"
                - columnheader "%"
                - columnheader "Min, USD"
                - columnheader "Fixed"
                - columnheader "Gas"
                - columnheader "Acts From"
                - columnheader "Start"
                - columnheader "End"
                - columnheader "Created"
                - columnheader "Updated"
            - rowgroup:
              - row /POL Press SPACE to toggle cell value \\(checked\\) 1\\.0 0\\.0 0\\.0 plus 0\\.0 \\d+, May \\d+ \\(\\d+:\\d+\\) \\d+, Dec \\d+ \\(\\d+:\\d+\\) \\d+, May \\d+ \\(\\d+:\\d+\\) \\d+, Jun \\d+ \\(\\d+:\\d+\\)/:
                - gridcell "POL"
                - gridcell "Press SPACE to toggle cell value (checked)":
                  - checkbox "Press SPACE to toggle cell value (checked)" [checked]
                - gridcell "1.0"
                - gridcell "0.0"
                - gridcell "0.0"
                - gridcell "plus"
                - gridcell "0.0"
                - gridcell /\\d+, May \\d+ \\(\\d+:\\d+\\)/
                - gridcell /\\d+, Dec \\d+ \\(\\d+:\\d+\\)/
                - gridcell /\\d+, May \\d+ \\(\\d+:\\d+\\)/
                - gridcell /\\d+, Jun \\d+ \\(\\d+:\\d+\\)/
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


    test('Shows individual fees (with the merchant)', async ({ page }) => {
        await test.step('Filter rows to entry with known values', async () => {
            await page.goto("https://devploua.deltaplan.pro/table/fee?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=cdbc6530-bd12-437a-abca-37217f3a72fd")
        });

        await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot(`
          - grid:
            - rowgroup:
              - row "Fee Characteristic Amount Other":
                - columnheader "Fee Characteristic"
                - columnheader "Amount"
                - columnheader "Other"
              - row "Column with Header Selection UUID Merchant Type Blockchain Currency Active % Min, USD Fixed Gas Acts From":
                - columnheader "Column with Header Selection":
                  - checkbox "Column with Header Selection"
                - columnheader "UUID"
                - columnheader "Merchant"
                - columnheader "Type"
                - columnheader "Blockchain"
                - columnheader "Currency"
                - columnheader "Active"
                - columnheader "%"
                - columnheader "Min, USD"
                - columnheader "Fixed"
                - columnheader "Gas"
                - columnheader "Acts From"
            - rowgroup
            - rowgroup:
              - row "Loading"
            - rowgroup
            - rowgroup
          - status
          - status
          - status
          - text: "Page Size:"
          - combobox "Page Size"
          - text: 1 to ? of more
          - button "First Page" [disabled]
          - button "Previous Page" [disabled]
          - text: Page 1 of more
          - button "Next Page" [disabled]
          - button "Last Page" [disabled]
        `);
        await scroll_to_reveal_rest_of_the_table(page)
        await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot(`
          - text: 1 to 1 of 1. Page 1 of 1
          - grid:
            - rowgroup:
              - row "Fee Characteristic Amount Other Period of Validity Info":
                - columnheader "Fee Characteristic"
                - columnheader "Amount"
                - columnheader "Other"
                - columnheader "Period of Validity"
                - columnheader "Info"
              - row "Currency Active % Min, USD Fixed Gas Acts From Start End Created Updated":
                - columnheader "Currency"
                - columnheader "Active"
                - columnheader "%"
                - columnheader "Min, USD"
                - columnheader "Fixed"
                - columnheader "Gas"
                - columnheader "Acts From"
                - columnheader "Start"
                - columnheader "End"
                - columnheader "Created"
                - columnheader "Updated"
            - rowgroup:
              - row /0 Press SPACE to toggle cell value \\(unchecked\\) \\d+\\.\\d+ \\d+\\.\\d+ \\d+\\.\\d+ none \\d+\\.\\d+ \\d+, Apr \\d+ \\(\\d+:\\d+\\) \\d+, Apr \\d+ \\(\\d+:\\d+\\) \\d+, May \\d+ \\(\\d+:\\d+\\)/:
                - gridcell "0"
                - gridcell "Press SPACE to toggle cell value (unchecked)":
                  - checkbox "Press SPACE to toggle cell value (unchecked)"
                - gridcell /\\d+\\.\\d+/
                - gridcell /\\d+\\.\\d+/
                - gridcell /\\d+\\.\\d+/
                - gridcell "none"
                - gridcell /\\d+\\.\\d+/
                - gridcell /\\d+, Apr \\d+ \\(\\d+:\\d+\\)/
                - gridcell
                - gridcell /\\d+, Apr \\d+ \\(\\d+:\\d+\\)/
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
})