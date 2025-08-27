//e3b91290-a769-414b-a288-c481031c281e
import { test, expect } from '@playwright/test';
 

test.describe("Incoming Payment Locks table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Incoming Payment Locks' })).toBeVisible();
        await page.getByRole('link', { name: 'Incoming Payment Locks' }).click();
        await expect(page).toHaveURL('/table/incoming_payment_lock')
    });

 
})