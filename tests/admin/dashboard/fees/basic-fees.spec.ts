//basic fees are a subset of individual fees. Those are fees applied to all merchants

import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {
    await page.goto('https://devploua.deltaplan.pro/table/fee/basic');
});

test.describe("Basic fees table", () => {
    test('can be navigated to', async ({ page }) => {
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Basic fees' })).toBeVisible();
        await page.getByRole('link', { name: 'Basic fees' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/fee/basic')
    });

    test('Has all columns', async ({ page }) => {

        await test.step('Filter rows to entry with known values', async () => {
            await page.goto("https://devploua.deltaplan.pro/table/fee/basic?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=8898a76a-710a-4f78-99ac-ee524da985a5")
        });

        await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot(`
          - text: 1 to 1 of 1. Page 1 of 1
          - grid:
            - rowgroup:
              - row "Fee Characteristic Amount Other Period of Validity":
                - columnheader "Fee Characteristic"
                - columnheader "Amount"
                - columnheader "Other"
                - columnheader "Period of Validity"
              - row "Column with Header Selection UUID Type Blockchain Currency Active % Min, USD Fixed Gas Acts From Start":
                - columnheader "Column with Header Selection":
                  - checkbox "Column with Header Selection"
                - columnheader "UUID"
                - columnheader "Type"
                - columnheader "Blockchain"
                - columnheader "Currency"
                - columnheader "Active"
                - columnheader "%"
                - columnheader "Min, USD"
                - columnheader "Fixed"
                - columnheader "Gas"
                - columnheader "Acts From"
                - columnheader "Start"
            - rowgroup:
              - row /Press Space to toggle row selection \\(unchecked\\) \\d+\\.\\.\\.85a5 Outgoing Payment Polygon POL Press SPACE to toggle cell value \\(checked\\) 1\\.0 0\\.0 0\\.0 plus 0\\.0 \\d+, May \\d+ \\(\\d+:\\d+\\)/:
                - gridcell "Press Space to toggle row selection (unchecked)":
                  - checkbox "Press Space to toggle row selection (unchecked)"
                - gridcell /\\d+\\.\\.\\.85a5/:
                  - link /\\d+\\.\\.\\.85a5/:
                    - /url: https://devploua.deltaplan.pro/table/fee/8898a76a-710a-4f78-99ac-ee524da985a5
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

});