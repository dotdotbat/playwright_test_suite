import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/currency');
}) ;

test.describe("Currencies table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Currencies' })).toBeVisible();
        }
        catch{
            await page.getByText('chevron_right System Settings').click();
        }
        await page.getByRole('link', { name: 'Currencies' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/currency')
    });

    test('Has all columns', async ({ page }) => {        
        await test.step('Filter rows to entry with known values',async () => {
            await expect_table_has_at_least_n_data_entries(2, page,1)
            
            await page.locator('div:nth-child(3) > .ag-header-cell-comp-wrapper > .ag-cell-label-container > span:nth-child(2) > .ag-icon').click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('USDT');
            
            await page.locator('.ag-status-bar').click();
            await expect_table_has_exactly_n_data_entries(1, page,1);
        });

        
        await test.step('Number',async ()=>{
            await expect(page.getByText('#')).toBeVisible();
            await expect(page.getByRole('link', { name: '1' })).toBeVisible();
        });
            
        await test.step('Title',async ()=>{
            await expect(page.getByText('Title')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'USDT' }).first()).toBeVisible();
        });
            
        await test.step('ISO',async ()=>{
            await expect(page.getByText('ISO', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'USDT' }).nth(1)).toBeVisible();
        });
        
        await test.step('Active',async ()=>{
            await expect(page.getByText('Active')).toBeVisible();
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell' })).toBeChecked();
        });
        
        await test.step('Blockchains',async ()=>{
            await expect(page.getByText('Blockchains')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'USDT, USDC, NOT, ETH, CAD,' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('USDT, USDC, NOT, ETH, CAD, BTC, TRX');
        });
     
    }) 
})