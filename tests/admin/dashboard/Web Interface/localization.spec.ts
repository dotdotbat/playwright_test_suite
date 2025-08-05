//e3b91290-a769-414b-a288-c481031c281e
import { test, expect } from '@playwright/test';

test.describe("Localization table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Localization' })).toBeVisible();
        await page.getByRole('link', { name: 'Localization' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/localization')
    });
})