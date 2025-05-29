//e3b91290-a769-414b-a288-c481031c281e
import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/faq');
}) ;

test.describe("Faq table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Faq' })).toBeVisible();
        await page.getByRole('link', { name: 'Faq' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/faq')
    });

    test('Has all columns', async ({ page }) => {        
        await test.step('Filter rows to entry with known values',async () => {
            await expect_table_has_at_least_n_data_entries(2, page)
            
            await page.locator('div:nth-child(2) > .ag-header-cell-comp-wrapper > .ag-cell-label-container > span:nth-child(2) > .ag-icon').click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('DeltaPlan');
            
            await page.locator('.ag-status-bar').click();
            await expect_table_has_exactly_n_data_entries(1, page);
        });
        
        
        await test.step('Number',async ()=>{
            await expect(page.getByText('#')).toBeVisible();
            await expect(page.getByRole('link', { name: '1' })).toBeVisible();
        });
        
        await test.step('Title',async ()=>{
            await expect(page.getByText('Title', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'What is DeltaPlan?' })).toBeVisible();
        });
        
        await test.step('Description',async ()=>{
            await expect(page.getByText('Description')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'DeltaPlan is a service for' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('DeltaPlan is a service for creating outgoing and incoming payments in crypto currencies.');
        });
        
        await test.step('URL',async ()=>{
            await expect(page.getByText('URL')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'about' })).toBeVisible();
        });
        
        await test.step('Priority',async ()=>{
            await expect(page.getByText('Priority', { exact: true })).toBeVisible();
            await expect(page.locator('div').filter({ hasText: /^1$/ })).toBeVisible();
        });
        
        await test.step('Language',async ()=>{
            await expect(page.getByText('Language')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'English' })).toBeVisible();
        });
        
        await test.step('Law Type',async ()=>{
            await expect(page.getByText('Law Type')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'All' })).toBeVisible();
        });
        
        await test.step('Active',async ()=>{
            await expect(page.getByText('Active')).toBeVisible();
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell' })).toBeChecked();
        });
        
        await test.step('Info',async ()=>{
            await expect(page.getByText('Info')).toBeVisible();
            
            await test.step('Created',async ()=>{
                await expect(page.getByText('Created')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'Oct 24 (05:18)' })).toBeVisible();
            });
            
            await test.step('Updated',async ()=>{
                await expect(page.getByText('Updated')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'Apr 25 (14:03)' })).toBeVisible();
            });
        });

     
    }) 
})