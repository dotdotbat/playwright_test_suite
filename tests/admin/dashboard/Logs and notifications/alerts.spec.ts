import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
require("dotenv").config()


test.describe("Alerts table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Alerts', exact: true })).toBeVisible();
        }catch{
            await page.getByText('chevron_right Logs and').click();
        }
        await page.getByRole('link', { name: 'Alerts', exact: true }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/alert')
    });

    test('displayes message contents', async ({ page }) => {        
        await test.step('Filter rows to entry with known values',async () => {
            await page.goto("https://devploua.deltaplan.pro/table/alert?page=1&pageSize=25&filterModel%5Bid%5D%5BfilterType%5D=number&filterModel%5Bid%5D%5Btype%5D=equals&filterModel%5Bid%5D%5Bfilter%5D=297&sortModel%5B0%5D%5BcolId%5D=status&sortModel%5B0%5D%5Bsort%5D=asc")
        });
        
        
        await test.step('Check Description',async () => {
            await expect(page.getByText('Description')).toBeVisible();
            await test.step('Open description',async () => {
                await page.getByText('View').click();
                await expect(page.getByRole('heading', { name: 'Description' })).toBeVisible();
                await expect(page.getByText('QA robouser owner (User')).toBeVisible();
                await expect(page.getByRole('textbox')).toContainText(`QA robouser owner (User ID: 132, email: dotdotbat+qarobouser1@gmail.com, merchant: QA robomerchant, merchant ID: 50): 
Technical issue 
This is an Alert check.`);
                await page.getByRole('button', { name: 'Close' }).click();
            });
        });
        
    }) 
})