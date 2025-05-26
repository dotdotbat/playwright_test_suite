import { test, expect } from '@playwright/test';
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/');
    await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Transactions' })).toBeVisible();
    await page.getByRole('link', { name: 'Transactions' }).click();
    await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/transaction')
}) ;

test.describe("Transactions table", ()=>{
    test('Has all columns', async ({ page }) => {
        await test.step('wait for the table to load',async () => {
            await page.waitForLoadState('domcontentloaded')
            await expect(page.getByRole('row', { name: 'Loading' })).not.toBeVisible();
        });
        
        await test.step('Filter rows to shop with known values',async ()=>{
            const rows_number = await page.getByRole('row').count()
            const table_head_rows = 2
            expect(rows_number,"Expect many rows").toBeGreaterThan(1+table_head_rows);
            
            await page.locator('.ag-cell-label-container > span:nth-child(2) > .ag-icon').first().click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('a2e586f1-9185-48eb-8ead-d05a7dd97bec');
            await page.getByRole('grid').locator('div').filter({ hasText: 'a2e5...7bec Outgoing' }).nth(2).click();
            
            await expect(page.getByRole('row'), "Expect number of rows to be one").toHaveCount(1+table_head_rows)
        });
        
        
        await test.step('UUID',async () => {
            await expect(page.getByText('UUID')).toBeVisible();
            await expect(page.getByRole('link', { name: 'a2e5...7bec' })).toBeVisible();
        });
        
        await test.step('Subject',async () => {
            await expect(page.getByText('Subject', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'Outgoing Payment' })).toBeVisible();
        });
        
        await test.step('Subject ID',async () => {
            await expect(page.getByText('Subject ID')).toBeVisible();
            await expect(page.getByRole('link', { name: 'payment', exact: true })).toBeVisible();
        });
        
        await test.step('Trade',async () => {
            await expect(page.getByText('Trade')).toBeVisible();
            
            await test.step('Merchant',async () => {
                await expect(page.getByText('Merchant', { exact: true })).toBeVisible();
                await expect(page.getByRole('link', { name: 'QA robomerchant' })).toBeVisible();
            });
            
            await test.step('Shop',async () => {
                await expect(page.getByText('Shop', { exact: true })).toBeVisible();
                await expect(page.getByRole('link', { name: 'QA roboshop' })).toBeVisible();
            });
        });
        
        await test.step('Ecosystem',async () => {
            await expect(page.getByText('Ecosystem')).toBeVisible();
            
            await test.step('Blockchain',async () => {
                await expect(page.getByText('Blockchain')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'Polygon' })).toBeVisible();
            });
            
            await test.step('Currency',async () => {
                await expect(page.getByText('Currency')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'USDT' })).toBeVisible();
            });
        });
        
        await test.step('Amount',async () => {
            await expect(page.getByText('Amount')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: '0.08' })).toBeVisible();
        });

        await test.step('scroll the fake scroll table',async () => {
            await page.mouse.wheel(1000,0)//its a fake scroll table, the other columns don't exist until scrolled near the view
            await expect(page.getByText('Created')).toBeVisible();
        });
        
        await test.step('TX',async () => {
            await expect(page.getByText('TX')).toBeVisible();
        });
        
        await test.step('Created',async () => {
            await expect(page.getByText('Created')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'May 26 (07:17)' })).toBeVisible();
        });
        
        await test.step('filter to a Transaction with a non-empty TX entry',async () => {
            await page.goto('https://devploua.deltaplan.pro/table/transaction');
            await page.locator('.ag-cell-label-container > span:nth-child(2) > .ag-icon').first().click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('62e55a0c-370b-11f0-91b8-be337fc2f577');
            await page.getByRole('grid').locator('div').filter({ hasText: '62e5...f577 Outgoing' }).nth(2).click();
        });
        
        await test.step('scroll the fake scroll table',async () => {
            await page.mouse.wheel(1000,0)//its a fake scroll table, the other columns don't exist until scrolled near the view
            await expect(page.getByText('Created')).toBeVisible();
        });
        
        await test.step('TX',async () => {
            await expect(page.getByText('TX')).toBeVisible();
            await expect(page.getByRole('link', { name: '0x209...efb85' })).toBeVisible();
        });
    }) 
})