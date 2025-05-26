import { test, expect } from '@playwright/test';
require("dotenv").config()

test.beforeEach(async ({ page }) => {
    await page.goto('https://devploua.deltaplan.pro/');
    await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'User rights' })).toBeVisible();
    await page.getByRole('link', { name: 'User rights' }).click();
    await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/user_privileges_list')
}) ;

test.describe("User rights table", ()=>{
    test('Has all columns', async ({ page }) => {
        await test.step('wait for the table to load',async () => {
            await page.waitForLoadState('domcontentloaded')
            await expect(page.getByRole('row', { name: 'Loading' })).not.toBeVisible();
        });
        
        await test.step('Filter rows to known user rights entry',async () => {
            const rows_number = await page.locator('app-link-cell-renderer').count()
            expect(rows_number,"Expect many rows").toBeGreaterThan(1);

            await page.locator('div:nth-child(2) > .ag-header-cell-comp-wrapper > .ag-cell-label-container > span:nth-child(2) > .ag-icon').click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('Robot Rights');

            await page.getByRole('grid').locator('div').filter({ hasText: '18 Robot RightsA fight lost' }).nth(2).click();
            await expect(page.locator('app-link-cell-renderer'), "Expect number of rows to be one").toHaveCount(1)
        });

        await test.step('number',async () => {
            await expect(page.getByText('#')).toBeVisible();
            await expect(page.getByRole('link', { name: '18' })).toBeVisible();
        });

        await test.step('Title',async () => {
            await expect(page.getByText('Title')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'Robot Rights' })).toBeVisible();
        });

        await test.step('Description',async () => {
            await expect(page.getByText('Description')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'A fight lost before it even' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('A fight lost before it even started. Two questions remains: Who lost and who won.');
        });
        
        await test.step('Readable',async () => {
            await expect(page.getByText('Readable')).toBeVisible();
            const checkbox = await page.getByRole('checkbox').first()
            await expect(checkbox).toBeVisible();
            await expect(checkbox).toBeChecked();
        });

        await test.step('Writeable',async () => {
            await expect(page.getByText('Writeable')).toBeVisible();
            const checkbox = await page.getByRole('checkbox').nth(1)
            await expect(checkbox).toBeVisible();
            await expect(checkbox).not.toBeChecked();
        });

        await test.step('Active',async () => {
            await expect(page.getByText('Active')).toBeVisible();
            const checkbox = await page.getByRole('checkbox').nth(2)
            await expect(checkbox).toBeVisible();
            await expect(checkbox).toBeChecked();
        });

    }) 
})