import { test, expect } from '@playwright/test';

test.describe("Outgoing Registeries table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Outgoing Registries' })).toBeVisible();
        await page.getByRole('link', { name: 'Outgoing Registries' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/outgoing_registry');
    });    
})