import { test, expect } from '@playwright/test';
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/');
    await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Incoming Payment Links' })).toBeVisible();
    await page.getByRole('link', { name: 'Incoming Payment Links' }).click();
    await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/incoming_payment_link')
}) ;

test.describe("Incoming Payment Links table", ()=>{
    test('Has all columns', async ({ page }) => {
        await test.step('wait for the table to load',async () => {
            await page.waitForLoadState('domcontentloaded')
            await expect(page.getByRole('row', { name: 'Loading' })).not.toBeVisible();
        });
        
        await test.step('Filter rows to shop with known values',async ()=>{
            const rows_number = await page.getByRole('row').count()
            const table_head_rows = 2
            expect(rows_number,"Expect many rows").toBeGreaterThan(1+table_head_rows);
            
            await page.locator('div:nth-child(2) > .ag-header-cell-comp-wrapper > .ag-cell-label-container > span:nth-child(2) > .ag-icon').click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('QA robopayment link');
            await page.getByRole('grid').locator('div').filter({ hasText: '8c02...273b QA robopayment' }).nth(2).click();
            
            await expect(page.getByRole('row'), "Expect number of rows to be one").toHaveCount(1+table_head_rows)
        });
                
        await test.step('UUID',async () => {
            await expect(page.getByText('UUID')).toBeVisible();
            await expect(page.getByRole('link', { name: '8c02...273b' })).toBeVisible();
        });
        
        await test.step('Title',async () => {
            await expect(page.getByText('Title')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'QA robopayment link' })).toBeVisible();
        });
        
        await test.step('Description',async () => {
            await expect(page.getByText('Description')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'A payment link created for QA' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('A payment link created for QA automation.');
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
        
        await test.step('Payments number',async () => {
            await expect(page.getByText('Payments', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: '0', exact: true })).toBeVisible();
        });
        
        await test.step('Url',async () => {
            await expect(page.getByText('Url')).toBeVisible();
            await expect(page.getByRole('link', { name: 'qa_robopayment_link' })).toBeVisible();
        });
        
        
        await test.step('scroll the fake scroll table',async () => {
            await page.mouse.wheel(1000,0)//its a fake scroll table, the other columns don't exist until scrolled near the view
            await expect(page.getByText('Updated')).toBeVisible();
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
        
        await test.step('Sum',async () => {
            await expect(page.getByText('Sum')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: '4.2' })).toBeVisible();
        });
        
        await test.step('Active',async () => {
            await expect(page.getByText('Active')).toBeVisible();
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell' })).toBeVisible();
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell' })).toBeChecked();
        });
        
        await test.step('Info',async () => {
            await expect(page.getByText('Info')).toBeVisible();
            
            await test.step('Created',async () => {
                await expect(page.getByText('Created', { exact: true })).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'May 26 (11:22)' }).first()).toBeVisible();
            });
            
            await test.step('Updated',async () => {
                await expect(page.getByText('Updated')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'May 26 (11:22)' }).nth(1)).toBeVisible();
            });
        });
    }) 
})