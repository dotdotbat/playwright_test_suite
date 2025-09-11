//individual fees are a subset of individual fees. Those are fees applied to all merchants

import { test, expect } from '@playwright/test'; 
test.describe("Individual fees table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'individual fees' })).toBeVisible();
        await page.getByRole('link', { name: 'individual fees' }).click();
        await expect(page).toHaveURL('/table/fee/individual')
    });
})

test.skip(`Floating point numbers are saved and represented as they were inputted`, async ({page})=>{
    await page.goto(`https://dev2ploua.deltaplan.pro/table/fee/individual/4b7b09f6-0331-4419-9277-21a5ee5e7239?pageSize=100&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=ac5a2113-83f9-11f0-8515-be337fc2f577&sortModel%5B0%5D%5BcolId%5D=sum_notless&sortModel%5B0%5D%5Bsort%5D=desc`);
});