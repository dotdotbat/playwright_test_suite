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

    test('Json field display', async ({ page }) => {        
        await test.step('Filter rows to entry with known values',async () => {
            await page.goto("https://devploua.deltaplan.pro/table/admin?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=contains&filterModel%5Btitle%5D%5Bfilter%5D=QA%20roboadmin")
        });
        await page.getByText('JSON').click();
        await expect(page.getByLabel('Pretty Printed Json')).toMatchAriaSnapshot();
        await page.getByRole('button', { name: 'Close' }).click();
        
    }) 
})