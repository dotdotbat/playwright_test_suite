import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/admin_privileges_list');
}) ;

test.describe("Admin Rights table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Admin Rights', exact: true })).toBeVisible();
        }catch{
            await page.getByText('chevron_right Logs and').click();
        }
        await page.getByRole('link', { name: 'Admin Rights', exact: true }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/admin_privileges_list')
    });

    test('Has all columns', async ({ page }) => {        
        await test.step('Filter rows to entry with known values',async () => {
            await page.goto("https://devploua.deltaplan.pro/table/admin_privileges_list?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=admin_privileges_list");
        });
        
        await test.step('Number',async () => {
            await expect(page.getByText('#', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: '2', exact: true }).getByRole('link')).toBeVisible();
        });
        
        await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot(`
          - text: 1 to 1 of 1. Page 1 of 1
          - grid:
            - rowgroup:
              - row "# Title Description Readable Writeable Active":
                - columnheader "#"
                - columnheader "Title"
                - columnheader "Description"
                - columnheader "Readable"
                - columnheader "Writeable"
                - columnheader "Active"
            - rowgroup:
              - row "2 admin_privileges_list checked unchecked checked":
                - gridcell "2":
                  - link "2":
                    - /url: https://devploua.deltaplan.pro/table/admin_privileges_list/2
                - gridcell "admin_privileges_list"
                - gridcell
                - gridcell "checked":
                  - checkbox "checked" [checked] [disabled]
                - gridcell "unchecked":
                  - checkbox "unchecked" [disabled]
                - gridcell "checked":
                  - checkbox "checked" [checked] [disabled]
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