//basic fees are a subset of individual fees. Those are fees applied to all merchants

import { test, expect } from '@playwright/test'; 
test.describe("Basic fees table", () => {
    test('can be navigated to', async ({ page }) => {
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Basic fees' })).toBeVisible();
        await page.getByRole('link', { name: 'Basic fees' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/fee/basic')
    });
});