//individual fees are a subset of individual fees. Those are fees applied to all merchants

import { test, expect } from '@playwright/test';
require("dotenv").config()

test.beforeEach(async ({ page }) => {
    await page.goto('https://devploua.deltaplan.pro/');
    await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'individual fees' })).toBeVisible();
    await page.getByRole('link', { name: 'individual fees' }).click();
    await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/fee')
}) ;

test.describe("Individual fees table", ()=>{
    test('Shows basic fees', async ({ page }) => {
        await test.step('wait for the table to load',async () => {
            await page.waitForLoadState('domcontentloaded')
            await expect(page.getByRole('row', { name: 'Loading' })).not.toBeVisible();
        });
        
        await test.step('Filter rows to known Individual fees entry',async () => {
            const rows_number = await page.getByRole('row').count()
            const header_rows_number = 2;
            const content_rows = rows_number-header_rows_number
            expect(content_rows,"Expect many rows").toBeGreaterThan(1);

            await page.locator('.ag-cell-label-container > span:nth-child(2) > .ag-icon').first().click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('8898a76a-710a-4f78-99ac-ee524da985a5');
            await page.getByRole('grid').locator('div').filter({ hasText: '8898...85a5 Outgoing' }).nth(2).click();
            
            await expect(page.getByRole('row'), "Expect number of rows to be one").toHaveCount(1+header_rows_number)
        });

        await test.step('The basic fees filter',async () => {
            await expect(page.locator('input[type="text"]')).toBeVisible();
        });
        
        await test.step('UUID',async () => {
            await expect(page.getByText('UUID')).toBeVisible();
            await expect(page.getByRole('link', { name: '8898...85a5' })).toBeVisible();
        });
        
        await test.step('Fee Characteristic',async () => {
            await expect(page.getByText('Fee Characteristic')).toBeVisible();      
    
            await test.step('Type',async () => {
                await expect(page.getByText('Type')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'Outgoing Payment' })).toBeVisible();        
            });
            
            await test.step('Blockchain',async () => {
                await expect(page.getByText('Blockchain')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'Polygon' })).toBeVisible();        
            });
            
            await test.step('Currency',async () => {
                await expect(page.getByText('Currency')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'POL', exact: true })).toBeVisible();        
            });
            
            await test.step('Active',async () => {
                await expect(page.getByText('Active')).toBeVisible();
                await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell' })).toBeVisible();        
            });
        });
        
        await test.step('Amount',async () => {
            await expect(page.getByText('Amount')).toBeVisible();        
            
            await test.step('%',async () => {
                await expect(page.getByText('%')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: '1.0' }).first()).toBeVisible();        
            });
            
            await test.step('Min, USD',async () => {
                await expect(page.getByText('Min, USD')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: '2.0' })).toBeVisible();        
            });
            
            await test.step('Fixed',async () => {
                await expect(page.getByText('Fixed')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: '4.0' })).toBeVisible();        
            });
        });
        
        await test.step('scroll the fake scroll table',async () => {
            await page.mouse.wheel(1000,0)//its a fake scroll table, the other columns don't exist until scrolled near the view
            await expect(page.getByText('Updated')).toBeVisible();
        });

        await test.step('Other',async () => {
            await expect(page.getByRole('columnheader', { name: 'Other' }).locator('div').first()).toBeVisible();        
            
            await test.step('Gas',async () => {
                await expect(page.getByText('Gas')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'notless' })).toBeVisible();        
            });
            
            await test.step('Acts',async () => {
                await expect(page.getByText('Acts From')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: '1.0' }).nth(1)).toBeVisible();        
            });
        });
        
        await test.step('Period of Validity',async () => {
            await expect(page.getByRole('columnheader', { name: 'Period of Validity' }).locator('div').nth(1)).toBeVisible();
    
            await test.step('Start',async () => {
                await expect(page.getByText('Start')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'May 22 (21:00)' })).toBeVisible();        
            });
            
            await test.step('End',async () => {
                await expect(page.getByText('End')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'Dec 31 (20:00)' })).toBeVisible();        
            });
        });
        
        await test.step('Info',async () => {
            await expect(page.getByRole('columnheader', { name: 'Info' }).locator('div').first()).toBeVisible();        
            await test.step('Created',async () => {
                await expect(page.getByText('Created')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'May 23 (10:07)' })).toBeVisible();        
            });
            
            await test.step('Updated',async () => {
                await expect(page.getByText('Updated')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'May 23 (10:15)' })).toBeVisible();
            });
        });
        
    }) ;
    test('Displays the merchant for individual fees', async ({page})=>{
        
        await test.step('wait for the table to load',async () => {
            await page.waitForLoadState('domcontentloaded')
            await expect(page.getByRole('row', { name: 'Loading' })).not.toBeVisible();
        });
        
        await test.step('Filter rows to known Individual fees entry',async () => {
            const rows_number = await page.getByRole('row').count()
            const header_rows_number = 2;
            const content_rows = rows_number-header_rows_number
            expect(content_rows,"Expect many rows").toBeGreaterThan(1);

            await page.locator('.ag-cell-label-container > span:nth-child(2) > .ag-icon').first().click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('cdbc6530-bd12-437a-abca-37217f3a72fd');
            await page.getByRole('grid').locator('div').filter({ hasText: 'Outgoing' }).nth(2).click();
            await expect(page.getByRole('row'), "Expect number of rows to be one").toHaveCount(1+header_rows_number)
        });
        
        await test.step('UUID',async () => {
            await expect(page.getByText('Merchant', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'Test_Merchant_M' })).toBeVisible();
        });
    })
})