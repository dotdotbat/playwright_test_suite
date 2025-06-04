import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/blockchain_currency_link');
}) ;

test.describe("Blockchain Currency links table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Blockchain Currency links' })).toBeVisible();
        }
        catch{
            await page.getByText('chevron_right System Settings').click();
        }
        await page.getByRole('link', { name: 'Blockchain Currency links' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/blockchain_currency_link')
    });

    test('Has all columns', async ({ page }) => {        
        await test.step('contract address',async ()=>{
            
        await expect(page.getByText('Contract Address')).toBeVisible();
        await expect(page.getByRole('gridcell', { name: 'https://Test_Shop_M.com' })).toBeVisible();
        });
        
        
        await test.step('Filter rows to entry with known values',async () => {
            await expect_table_has_at_least_n_data_entries(2, page,1)
            
            await page.locator('span:nth-child(2) > .ag-icon').first().click();
            await page.getByRole('spinbutton', { name: 'Filter Value' }).fill('8');

            await page.locator('.ag-status-bar').click();
            await expect_table_has_exactly_n_data_entries(1, page,1);
        });

        
        await test.step('Number',async ()=>{
            await expect(page.getByText('#',{exact:true})).toBeVisible();
            await expect(page.getByRole('link', { name: '8' })).toBeVisible();
        });
            
        await test.step('',async ()=>{
        });
        
        await expect(page.getByRole('grid').getByText('Blockchain')).toBeVisible();
        await expect(page.getByRole('gridcell', { name: 'Polygon' })).toBeVisible();
        
        await test.step('',async ()=>{
        });
        await expect(page.getByRole('grid').getByText('Currency')).toBeVisible();
        await expect(page.getByRole('gridcell', { name: 'USDT' })).toBeVisible();
        
        await test.step('',async ()=>{
        });
        await expect(page.getByText('For Outgoing')).toBeVisible();
        await expect(page.getByRole('checkbox').first()).toBeChecked();
        
        await test.step('',async ()=>{
        });
        await expect(page.getByText('For Incoming')).toBeVisible();
        await expect(page.getByRole('checkbox').nth(1)).toBeChecked();
        
        await test.step('',async ()=>{
        });
        await expect(page.getByText('Decimals')).toBeVisible();
        await expect(page.getByRole('gridcell', { name: '0' })).toBeVisible();
        
        await test.step('Contract Address',async ()=>{
        });
        await expect(page.getByText('Contract Address')).toBeVisible();

        
        await test.step('Native',async ()=>{
        });
        await expect(page.getByText('Native')).toBeVisible();
        await expect(page.getByRole('checkbox').nth(2)).not.toBeChecked();
        
        await test.step('Active',async ()=>{
        });
        await expect(page.getByText('Active')).toBeVisible();
        await expect(page.locator('div:nth-child(9) > .ag-cell-wrapper')).toBeVisible();
        await expect(page.getByRole('checkbox').nth(3)).toBeChecked();
    }) 
})