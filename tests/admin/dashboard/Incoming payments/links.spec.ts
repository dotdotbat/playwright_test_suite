import { test, expect } from '@playwright/test'; 

test.describe("Incoming Payment Links table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Incoming Payment Links' })).toBeVisible();
        await page.getByRole('link', { name: 'Incoming Payment Links' }).click();
        await expect(page).toHaveURL('/table/incoming_payment_link')
    });

 
})