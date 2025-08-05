import { test, expect } from '@playwright/test';

test.describe("Authorization table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Authorization', exact: true })).toBeVisible();
        }catch{
            await page.getByText('chevron_right Logs and').click();
        }
        await page.getByRole('link', { name: 'Authorization', exact: true }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/authorization')
    });

    test('Has deactivate buttons at the start', async ({ page }) => {        
        await page.goto('https://devploua.deltaplan.pro/table/authorization');
        
        await test.step('Actions',async () => {
            await expect(page.getByText('Actions', { exact: true })).toBeVisible();
            await expect(page.getByRole("button", {name:"Deactivate"}).first()).toBeEnabled();
        });
        
    }) 
})