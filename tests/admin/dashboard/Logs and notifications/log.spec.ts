import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/log');
}) ;

test.describe("Log table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Log', exact: true })).toBeVisible();
        }catch{
            await page.getByText('chevron_right Logs and').click();
        }
        await page.getByRole('link', { name: 'Log', exact: true }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/log')
    });

    test('Has all columns', async ({ page }) => {        
        await test.step('Filter rows to entry with known values',async () => {
            await page.goto("https://devploua.deltaplan.pro/table/log?page=1&pageSize=25&filterModel%5Bid%5D%5BfilterType%5D=number&filterModel%5Bid%5D%5Btype%5D=equals&filterModel%5Bid%5D%5Bfilter%5D=109805")
        });
        
        await test.step('Number',async () => {
            await expect(page.getByText('#', {exact:true})).toBeVisible();
            await expect(page.getByRole('link', { name: '109805' })).toBeVisible();
        });
        await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot(`
          - grid:
            - rowgroup:
              - row "# Subject Subject ID Action Object Object ID Success Created":
                - columnheader "#"
                - columnheader "Subject"
                - columnheader "Subject ID"
                - columnheader "Action"
                - columnheader "Object"
                - columnheader "Object ID"
                - columnheader "Success"
                - columnheader "Created"
            - rowgroup:
              - row /\\d+ admin QA roboadmin read authorization 0 checked \\d+, May \\d+ \\(\\d+:\\d+\\)/:
                - gridcell /\\d+/:
                  - link /\\d+/:
                    - /url: https://devploua.deltaplan.pro/table/log/109805
                - gridcell "admin"
                - gridcell "QA roboadmin":
                  - link "QA roboadmin":
                    - /url: https://devploua.deltaplan.pro/table/admin/ae8cdc5f-030e-431e-8c6b-17ab7d84278c
                - gridcell "read"
                - gridcell "authorization"
                - gridcell "0":
                  - link "0":
                    - /url: https://devploua.deltaplan.pro/table/authorization/0
                - gridcell "checked":
                  - checkbox "checked" [checked] [disabled]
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