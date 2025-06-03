import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {
    await page.goto('https://devploua.deltaplan.pro/table/outgoing_registry');
}) ;

test.describe("Outgoing Registeries table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Outgoing Registries' })).toBeVisible();
        await page.getByRole('link', { name: 'Outgoing Registries' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/outgoing_registry');
    });

    test('Has all columns', async ({ page }) => {
        await test.step('wait for the table to load',async () => {
            await page.waitForLoadState('domcontentloaded')
            await expect(page.getByRole('row', { name: 'Loading' })).not.toBeVisible();
        });
        
        await test.step('Filter rows to entry with known values',async () => {
            await expect_table_has_at_least_n_data_entries(2, page)
            
            await page.locator('div:nth-child(2) > .ag-header-cell-comp-wrapper > .ag-cell-label-container > span:nth-child(2) > .ag-icon').click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('QA Roboregistery');
            
            await page.locator('.ag-status-bar').click()
            await expect_table_has_exactly_n_data_entries(1, page)
        });
        
        
        await test.step('UUID',async ()=>{
            await expect(page.getByText('UUID',{ exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: '5c0b...6ace' })).toBeVisible();
        });
        
        await test.step('Title',async ()=>{
            await expect(page.getByText('Title',{exact:true})).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'QA Roboregistery' })).toBeVisible();
        });
        
        await test.step('Trade',async ()=>{
            await expect(page.getByText('Trade')).toBeVisible();
            
            await test.step('Merchant',async ()=>{
                await expect(page.getByText('Merchant', { exact: true })).toBeVisible();
                await expect(page.getByRole('link', { name: 'QA robomerchant' })).toBeVisible();
            });
            
            await test.step('Shop',async ()=>{
                await expect(page.getByText('Shop', { exact: true })).toBeVisible();
                await expect(page.getByRole('link', { name: 'QA roboshop' })).toBeVisible();
            });
        });
        
        await test.step('Payments',async ()=>{
            await expect(page.getByText('Payments', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: '2', exact:true })).toBeVisible();
        });
        
        await test.step('Strict',async ()=>{
            await expect(page.getByText('Strict')).toBeVisible();
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell value (unchecked)' })).toBeVisible();
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell value (unchecked)' })).not.toBeChecked();
        });
        
        await test.step('Valid',async ()=>{
            await expect(page.getByText('Valid')).toBeVisible();
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell value (checked)' })).toBeVisible();
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell value (checked)' })).toBeChecked();
        });
        
        await test.step('Info',async ()=>{
            await expect(page.getByText('Info')).toBeVisible();
            
            await test.step('Created',async ()=>{
                await expect(page.getByText('Created')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'May 26 (05:39)' }).first()).toBeVisible();
            });
            
            await test.step('Updated',async ()=>{
                await expect(page.getByText('Updated')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'May 26 (05:39)' }).nth(1)).toBeVisible();
            });
        });

    }) 
})