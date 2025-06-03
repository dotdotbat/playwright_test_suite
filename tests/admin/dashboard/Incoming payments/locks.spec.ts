//e3b91290-a769-414b-a288-c481031c281e
import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
import * as allure from "allure-js-commons";
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/incoming_payment_lock');
}) ;

test.describe("Incoming Payment Locks table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Incoming Payment Locks' })).toBeVisible();
        await page.getByRole('link', { name: 'Incoming Payment Locks' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/incoming_payment_lock')
    });

    test('Has all columns', async ({ page }) => {        
        await test.step('Filter rows to entry with known values',async () => {
            await expect_table_has_at_least_n_data_entries(2, page)
            
            await page.locator('.ag-cell-label-container > span:nth-child(2) > .ag-icon').first().click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('b77638c3-5893-45cc-a627-21af33cb1649');
            
            await page.locator('.ag-status-bar').click();
            await expect_table_has_exactly_n_data_entries(1, page);
        });
        
        await test.step('UUID',async ()=>{
            await expect(page.getByText('UUID', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'b776...1649' })).toBeVisible();
        });
        
        await test.step('Type',async ()=>{
            await expect(page.getByText('Type')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'Incoming Payment' })).toBeVisible();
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
        
        await test.step('Wallet To',async ()=>{
            await expect(page.getByText('Wallet To')).toBeVisible();
            await expect(page.getByRole('link', { name: 'QA robowallet payout' })).toBeVisible();
        });
        
        await test.step('Ecosystem',async ()=>{
            await expect(page.getByText('Ecosystem')).toBeVisible();
            
            await test.step('Blockchain',async ()=>{
                await expect(page.getByRole('grid').getByText('Blockchain')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'Polygon' })).toBeVisible();
            });
            
            await test.step('Currency',async ()=>{
                await expect(page.getByRole('grid').getByText('Currency')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'USDT' })).toBeVisible();
            });
        });
        allure.issue("https://trello.com/c/dRjI3cT5", "Админка: приведение чисел к одному формату")
        await test.step('Sum',async ()=>{
            await expect(page.getByText('Sum')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: '2.4' })).toBeVisible();
        });
        
        await test.step('Reference',async ()=>{
            await expect(page.getByText('Reference')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'Ora ora' })).toBeVisible();
        });

        await scroll_to_reveal_rest_of_the_table(page);
        
        await test.step('Invoice',async ()=>{
            await expect(page.getByText('Invoice', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'payment', exact: true })).toBeVisible();
        });
        
        await test.step('Inv. Status',async ()=>{
            await expect(page.getByText('Inv. Status')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'failed' })).toBeVisible();
        });
        
        await test.step('TX',async ()=>{
            await expect(page.getByText('TX')).toBeVisible();
        });
        
        await test.step('Finish At',async ()=>{
            await expect(page.getByText('Finish At')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'May 22 (21:00)' })).toBeVisible();
        });
        
        await test.step('Info',async ()=>{
            await expect(page.getByText('Info')).toBeVisible();
            
            await test.step('Created',async ()=>{
                await expect(page.getByText('Created')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'May 28 (08:57)' }).first()).toBeVisible();
            });
            
            await test.step('Updated',async ()=>{
                await expect(page.getByText('Updated')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'May 28 (08:57)' }).nth(1)).toBeVisible();
            });
        });




        

     
    }) 
})