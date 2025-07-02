import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {
    await page.goto('https://devploua.deltaplan.pro/table/role');
})

test.describe("Roles table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Roles' })).toBeVisible();
        }catch{
            await page.getByText('chevron_right Merchants').click();
        }
        await page.getByRole('link', { name: 'Roles' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/role')
    });



    test('role with privilages shows a json with pivilages', async ({page})=>{
        await test.step('Setup: open roles table filtered by the owner role', async ()=>{
            await page.goto("https://devploua.deltaplan.pro/table/role?page=1&pageSize=25&filterModel%5Bid%5D%5BfilterType%5D=number&filterModel%5Bid%5D%5Btype%5D=equals&filterModel%5Bid%5D%5Bfilter%5D=1")
        })
      
        await test.step('column visibility',async () => {
            await expect(page.getByText('Privileges')).toBeVisible();
            await expect(page.getByText('JSON')).toBeVisible();
        });

        await test.step('Clickable',async () => {
            await page.getByText('JSON').click();
        });

        await test.step('Pretty Printed Json',async () => {
            await expect(page.getByRole('heading', { name: 'Pretty Printed Json' })).toBeVisible();
        });

        await test.step('assert non empty',async () => {
            var withdrawal_privilage = 
`"withdrawal": [
    "r",
    "w"
  ],`
            await expect(page.locator('pre')).toContainText(withdrawal_privilage);
        });

        await test.step('Close button',async () => {
            await page.getByRole('button', { name: 'Close' }).click();
            await expect(page.getByRole('heading', { name: 'Pretty Printed Json' })).not.toBeVisible();
        });
    })
})