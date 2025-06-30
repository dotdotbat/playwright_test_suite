import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {
    await page.goto('https://devploua.deltaplan.pro/table/outgoing_registry');
}) ;

test.describe("Outgoing Registeries table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Outgoing Registries' })).toBeVisible();
        await page.getByRole('link', { name: 'Outgoing Registries' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/outgoing_registry');
    });

    test('Has all columns', async ({ page }) => {
        await test.step('wait for the table to load',async () => {
            await page.waitForLoadState('domcontentloaded')
            await expect(page.getByRole('row', { name: 'Loading' })).not.toBeVisible();
        });
        
        await test.step('Filter rows to entry with known values',async () => {
            await page.goto("https://devploua.deltaplan.pro/table/outgoing_registry?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=QA%20Roboregistery&sortModel%5B0%5D%5BcolId%5D=title&sortModel%5B0%5D%5Bsort%5D=desc");
        });
        
        
        await test.step('UUID',async ()=>{
            await expect(page.getByText('UUID',{ exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: '5c0b...6ace' })).toBeVisible();
        });
        
        await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot(`
          - text: 1 to 1 of 1. Page 1 of 1
          - grid:
            - rowgroup:
              - row "Trade Info":
                - columnheader "Trade"
                - columnheader "Info"
              - row "UUID Title Merchant Shop Law type Payments Strict Valid Created Updated":
                - columnheader "UUID"
                - columnheader "Title"
                - columnheader "Merchant"
                - columnheader "Shop"
                - columnheader "Law type"
                - columnheader "Payments"
                - columnheader "Strict"
                - columnheader "Valid"
                - columnheader "Created"
                - columnheader "Updated"
            - rowgroup:
              - row /5c0b\\.\\.\\.6ace QA Roboregistery QA robomerchant QA roboshop Full 2 Press SPACE to toggle cell value \\(unchecked\\) Press SPACE to toggle cell value \\(checked\\) \\d+, May \\d+ \\(\\d+:\\d+\\) \\d+, May \\d+ \\(\\d+:\\d+\\)/:
                - gridcell "5c0b...6ace":
                  - link "5c0b...6ace":
                    - /url: https://devploua.deltaplan.pro/table/outgoing_registry/5c0b2827-7232-48f3-ac46-85ca7b096ace
                - gridcell "QA Roboregistery"
                - gridcell "QA robomerchant":
                  - link "QA robomerchant":
                    - /url: https://devploua.deltaplan.pro/table/merchant/e0f63f86-c399-4d6a-8506-e0bfec7b9057
                - gridcell "QA roboshop":
                  - link "QA roboshop":
                    - /url: https://devploua.deltaplan.pro/table/shop/3f7fbd16-8c63-443e-8142-05e5be2c0bdd
                - gridcell "Full"
                - gridcell "2":
                  - link "2":
                    - /url: https://devploua.deltaplan.pro/table/outgoing_payment?filterModel%5Boutgoing_registry_id%5D%5BfilterType%5D=text&filterModel%5Boutgoing_registry_id%5D%5Btype%5D=equals&filterModel%5Boutgoing_registry_id%5D%5Bfilter%5D=5c0b2827-7232-48f3-ac46-85ca7b096ace
                - gridcell "Press SPACE to toggle cell value (unchecked)":
                  - checkbox "Press SPACE to toggle cell value (unchecked)"
                - gridcell "Press SPACE to toggle cell value (checked)":
                  - checkbox "Press SPACE to toggle cell value (checked)" [checked]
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
        `)
        

    }) 
})