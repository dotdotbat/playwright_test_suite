import { test, expect } from '@playwright/test';


test.describe("Currencies table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Currencies' })).toBeVisible();
        }
        catch{
            await page.getByText('chevron_right System Settings').click();
        }
        await page.getByRole('link', { name: 'Currencies' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/currency')
    });
})