import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
require("dotenv").config()

test.describe("Admins table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Admin', exact: true })).toBeVisible();
        }catch{
            await page.getByText('chevron_right Logs and').click();
        }
        await page.getByRole('link', { name: 'Admin', exact: true }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/admin')
    });

    test('Has all columns', async ({ page }) => {        
        await test.step('Filter rows to entry with known values',async () => {
            await page.goto("https://devploua.deltaplan.pro/table/admin?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=contains&filterModel%5Btitle%5D%5Bfilter%5D=QA%20roboadmin")
        });
        
        await test.step('UUID',async () => {
            await expect(page.getByText('UUID')).toBeVisible();
            await expect(page.getByRole('link', { name: 'ae8c...278c' })).toBeVisible();
        });
        
        await test.step('Title',async () => {
            await expect(page.getByText('Title', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'QA roboadmin' })).toBeVisible();
        });
        

        await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot(`
          - text: 1 to 1 of 1. Page 1 of 1
          - grid:
            - rowgroup:
              - row "Info":
                - columnheader "Info"
              - row "UUID Title Description Email Privileges Active Created Updated":
                - columnheader "UUID"
                - columnheader "Title"
                - columnheader "Description"
                - columnheader "Email"
                - columnheader "Privileges"
                - columnheader "Active"
                - columnheader "Created"
                - columnheader "Updated"
            - rowgroup:
              - row /ae8c\\.\\.\\.278c QA roboadmin This time with write rights\\. dotdotbat\\+qaroboadmin@gmail\\.com JSON Press SPACE to toggle cell value \\(checked\\) \\d+, May \\d+ \\(\\d+:\\d+\\) \\d+, Jun \\d+ \\(\\d+:\\d+\\)/:
                - gridcell "ae8c...278c":
                  - link "ae8c...278c":
                    - /url: https://devploua.deltaplan.pro/table/admin/ae8cdc5f-030e-431e-8c6b-17ab7d84278c
                - gridcell "QA roboadmin"
                - gridcell "This time with write rights."
                - gridcell "dotdotbat+qaroboadmin@gmail.com":
                  - link "dotdotbat+qaroboadmin@gmail.com":
                    - /url: mailto:dotdotbat+qaroboadmin@gmail.com
                - gridcell "JSON"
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
        await page.getByText('JSON').click();
        await expect(page.getByLabel('Pretty Printed Json')).toMatchAriaSnapshot(`
          - heading "Pretty Printed Json" [level=2]
          - text: "{ \\"rights\\": { \\"swap_transfer\\": [], \\"treasury_transfer\\": [], \\"hot_transfer\\": [], \\"incoming_payment_lock\\": [ \\"r\\", \\"w\\" ], \\"incoming_payment_link\\": [ \\"r\\", \\"w\\" ], \\"incoming_payment_invoice\\": [ \\"r\\", \\"w\\" ], \\"incoming_payment\\": [], \\"restriction\\": [ \\"r\\", \\"w\\" ], \\"regulatory_report\\": [ \\"r\\", \\"w\\" ], \\"wallet_transaction\\": [ \\"r\\" ], \\"alert\\": [ \\"r\\", \\"w\\" ], \\"faq\\": [ \\"r\\", \\"w\\" ], \\"wallet\\": [ \\"r\\", \\"w\\" ], \\"user_privileges_list\\": [ \\"r\\", \\"w\\" ], \\"user\\": [ \\"r\\", \\"w\\" ], \\"transaction\\": [ \\"r\\", \\"w\\" ], \\"tariff\\": [ \\"r\\", \\"w\\" ], \\"shop\\": [ \\"r\\", \\"w\\" ], \\"role\\": [ \\"r\\", \\"w\\" ], \\"outgoing_registry\\": [ \\"r\\", \\"w\\" ], \\"outgoing_payment\\": [ \\"r\\" ], \\"merchant\\": [ \\"r\\", \\"w\\" ], \\"log_full\\": [], \\"log\\": [ \\"r\\" ], \\"localization\\": [ \\"r\\", \\"w\\" ], \\"exchange\\": [ \\"r\\", \\"w\\" ], \\"currency\\": [ \\"r\\", \\"w\\" ], \\"country\\": [ \\"r\\", \\"w\\" ], \\"blockchain_currency_link\\": [ \\"r\\", \\"w\\" ], \\"blockchain\\": [ \\"r\\", \\"w\\" ], \\"balance\\": [ \\"r\\", \\"w\\" ], \\"authorization\\": [ \\"r\\" ], \\"admin_privileges_list\\": [ \\"r\\" ], \\"admin\\": [ \\"r\\", \\"w\\" ] }, \\"merchant_types\\": [ \\"full\\", \\"partial\\", \\"card\\", \\"own\\" ], \\"use_types\\": [ \\"system_hot\\", \\"system_cold\\", \\"merchant_withdrawal\\", \\"merchant_payin\\", \\"merchant_payout\\" ] }"
          - button "Close"
          `);
        await page.getByRole('button', { name: 'Close' }).click();
        
    }) 
})