//e3b91290-a769-414b-a288-c481031c281e
import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/localization');
}) ;

test.describe("Localization table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Localization' })).toBeVisible();
        await page.getByRole('link', { name: 'Localization' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/localization')
    });

    test('Has all columns', async ({ page }) => {        
        await test.step('Filter rows to entry with known values',async () => {
            await expect_table_has_at_least_n_data_entries(2, page)

            await page.locator('div:nth-child(5) > .ag-header-cell-comp-wrapper > .ag-cell-label-container > span:nth-child(2) > .ag-icon').click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('interviewer');
            
            await page.locator('.ag-status-bar').click();
            await expect_table_has_exactly_n_data_entries(1, page);
        });

        await test.step('Number',async ()=>{
            await expect(page.getByText('#', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: '4', exact:true })).toBeVisible();
            await expect(page.getByRole('link', { name: '4', exact:true })).toBeVisible();
        });
        
        await test.step('Type',async ()=>{
            await expect(page.getByText('Type')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'message' })).toBeVisible();
        });
        
        await test.step('Language',async ()=>{
            await expect(page.getByText('Language')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'en' })).toBeVisible();
        });
        
        await test.step('Key',async ()=>{
            await expect(page.getByText('Key', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: '8', exact: true })).toBeVisible();
        });
        
        await test.step('Text',async ()=>{
            await expect(page.getByText('Text', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'Interviewer' })).toBeVisible();
        });
        
        await test.step('Active',async ()=>{
            await expect(page.getByText('Active')).toBeVisible();
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell' })).toBeChecked();
        });
        
        await test.step('Info',async ()=>{
            await expect(page.getByText('Info')).toBeVisible();
            
            await test.step('Created',async ()=>{
                await expect(page.getByText('Created')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'May 28 (10:03)' }).first()).toBeVisible();
            });
            
            await test.step('Updated',async ()=>{
                await expect(page.getByText('Updated')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'May 28 (10:03)' }).nth(1)).toBeVisible();
            });
        });
        

     
    }) 
})