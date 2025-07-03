import { test, expect } from '@playwright/test';
require("dotenv").config()

test.describe("Transactions table", ()=>{
    test('can be navigated to', async ({ page }) => {
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await page.getByText('chevron_right Transactions').click({timeout:1000});
        }
        catch{}
        await page.getByRole('link', { name: 'Transactions' }).first().click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/transaction')
    });
})
