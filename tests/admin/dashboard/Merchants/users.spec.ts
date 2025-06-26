import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {
    await page.goto('https://devploua.deltaplan.pro/table/user');
}) ;

test.describe("Users table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Users' })).toBeVisible();
        }catch{
            await page.getByText('chevron_right Merchants').click();
        }
        await page.getByRole('link', { name: 'Users' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/user');
    });
    
    test('Has all columns', async ({ page }) => {
        
        await test.step('Filter rows to entry with known values',async () => {
            await page.goto("https://devploua.deltaplan.pro/table/user?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=equals&filterModel%5Buuid%5D%5Bfilter%5D=4969c8af-0e8d-49b7-a39f-acd1230a0387");
        });

        await test.step('UUID',async () => {
            await expect(page.getByText('UUID', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: '4969...0387' })).toBeVisible();
        });

        await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot(`
          - text: 1 to 1 of 1. Page 1 of 1
          - grid:
            - rowgroup:
              - row "Info":
                - columnheader "Info"
              - row "UUID Title Description Email Merchant Role Active Created Updated":
                - columnheader "UUID"
                - columnheader "Title"
                - columnheader "Description"
                - columnheader "Email"
                - columnheader "Merchant"
                - columnheader "Role"
                - columnheader "Active"
                - columnheader "Created"
                - columnheader "Updated"
            - rowgroup:
              - row /\\d+\\.\\.\\.\\d+ QA robouser A user created for auto testing\\. dotdotbat\\+qarobouser0@gmail\\.com QA robomerchant Owner Press SPACE to toggle cell value \\(checked\\) \\d+, May \\d+ \\(\\d+:\\d+\\) \\d+, Jun \\d+ \\(\\d+:\\d+\\)/:
                - gridcell /\\d+\\.\\.\\.\\d+/:
                  - link /\\d+\\.\\.\\.\\d+/:
                    - /url: https://devploua.deltaplan.pro/table/user/4969c8af-0e8d-49b7-a39f-acd1230a0387
                - gridcell "QA robouser"
                - gridcell "A user created for auto testing."
                - gridcell "dotdotbat+qarobouser0@gmail.com":
                  - link "dotdotbat+qarobouser0@gmail.com":
                    - /url: mailto:dotdotbat+qarobouser0@gmail.com
                - gridcell "QA robomerchant":
                  - link "QA robomerchant":
                    - /url: https://devploua.deltaplan.pro/table/merchant/e0f63f86-c399-4d6a-8506-e0bfec7b9057
                - gridcell "Owner":
                  - link "Owner":
                    - /url: https://devploua.deltaplan.pro/table/role/1
                - gridcell "Press SPACE to toggle cell value (checked)":
                  - checkbox "Press SPACE to toggle cell value (checked)" [checked]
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
    }) 
})