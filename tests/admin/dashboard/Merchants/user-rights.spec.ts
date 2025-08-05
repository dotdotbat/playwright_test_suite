import { test, expect } from '@playwright/test';
test.describe("User rights table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'User rights' })).toBeVisible();
        }catch{
            await page.getByText('chevron_right Merchants').click();
        }
        
        await page.getByRole('link', { name: 'User rights' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/user_privileges_list')
    });
})