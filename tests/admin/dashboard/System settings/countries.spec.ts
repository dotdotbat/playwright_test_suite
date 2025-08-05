import { test, expect } from '@playwright/test';


test.describe("Countries table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Countries' })).toBeVisible();
        }
        catch{
            await page.getByText('chevron_right System Settings').click();
        }
        await expect(page.getByRole('link', { name: 'Countries' })).toBeVisible();
        await page.getByRole('link', { name: 'Countries' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/country')
    });
})