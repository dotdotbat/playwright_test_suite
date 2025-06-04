import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {
    await page.goto('https://devploua.deltaplan.pro/table/user_privileges_list');
}) ;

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

    test('Has all columns', async ({ page }) => {
        
        await test.step('Filter rows to entry with known values',async () => {
            await expect_table_has_at_least_n_data_entries(2, page, 1)

            await page.locator('div:nth-child(2) > .ag-header-cell-comp-wrapper > .ag-cell-label-container > span:nth-child(2) > .ag-icon').click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('Robot Rights');

            await page.locator('.ag-status-bar').click()
            await expect_table_has_exactly_n_data_entries(1, page, 1)
        });

        await test.step('number',async () => {
            await expect(page.getByText('#')).toBeVisible();
            await expect(page.getByRole('link', { name: '18' })).toBeVisible();
        });

        await test.step('Title',async () => {
            await expect(page.getByText('Title',{exact:true})).toBeVisible();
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