import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/wallet');
}) ;

test.describe("Wallets table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Wallets' })).toBeVisible();
        }
        catch{
            await page.getByText('chevron_right System Settings').click();
        }     
        
        await page.getByRole('link', { name: 'Wallets' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/wallet')
    });

    test('Has all columns', async ({ page }) => {        
        await test.step('Filter rows to entry with known values',async () => {
            await expect_table_has_at_least_n_data_entries(2, page)
            
            
            await page.locator('div:nth-child(2) > .ag-header-cell-comp-wrapper > .ag-cell-label-container > span:nth-child(2) > .ag-icon').click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('QA robowallet payout');
            
            await page.locator('.ag-status-bar').click();
            await expect_table_has_exactly_n_data_entries(1, page);
        });
        
        await test.step('UUID',async () => {
            await expect(page.getByText('UUID')).toBeVisible();
            await expect(page.getByRole('link', { name: '95f3...c07a' })).toBeVisible();
        });
        
        await test.step('Title',async () => {
            await expect(page.getByText('Title', { exact: true })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('QA robowallet payout');
            await expect(page.getByRole('gridcell', { name: 'QA robowallet payout' })).toBeVisible();
        });
        
        await test.step('Description',async () => {
            await expect(page.getByText('Description')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'A wallet created for' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('A wallet created for automation QA purposes');
        });
        
        await test.step('Law type',async () => {
            await expect(page.getByText('Law type')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'full' })).toBeVisible();
        });
        
        await test.step('Use type',async () => {
            await expect(page.getByText('Use type')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'Merchant Payout' })).toBeVisible();
        });
        
        await test.step('Moderation',async () => {
            await expect(page.getByText('Moderation')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'not_needed' })).toBeVisible();
        });
            
        await test.step('Blockchain',async () => {
            await expect(page.getByRole('grid').getByText('Blockchain')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'Polygon' })).toBeVisible();
        });
        
        await test.step('Merchant',async () => {
            await expect(page.getByText('Merchant', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'QA robomerchant' })).toBeVisible();
        });

        await scroll_to_reveal_rest_of_the_table(page)
        
        await test.step('Shop IDs',async () => {
            await expect(page.getByText('Shop IDs')).toBeVisible();
            await expect(page.getByRole('gridcell').filter({ hasText: /^$/ })).toBeVisible();
        });
        
        await test.step('Address',async () => {
            await expect(page.getByText('Address')).toBeVisible();
            await expect(page.getByRole('link', { name: 'somek...dress' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('somek...dress');
        });
        
        await test.step('Incoming Priority',async () => {
            await expect(page.getByText('Incoming Priority')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: '4', exact: true })).toBeVisible();
        });
        
        await test.step('Outgoing Priority',async () => {
            await expect(page.getByText('Outgoing Priority')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: '3' })).toBeVisible();
        });
            
        await test.step('Active',async () => {
            await expect(page.getByText('Active')).toBeVisible();
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell' })).toBeChecked();
        });
        
        await test.step('Info',async () => {
            await expect(page.getByText('Info')).toBeVisible();
            
            await test.step('Created',async () => {
                await expect(page.getByText('Created')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'May 26 (06:24)' }).first()).toBeVisible();
            });
            
            await test.step('Updated',async () => {
                await expect(page.getByText('Updated')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'May 26 (06:24)' }).nth(1)).toBeVisible();
            });
        });
     
    }) 
})