import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
import * as allure from "allure-js-commons";
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/incoming_payment_invoice');
}) ;

test.describe("Incoming Payment Invoices table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Incoming Payment Invoices' })).toBeVisible();
        await page.getByRole('link', { name: 'Incoming Payment Invoices' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/incoming_payment_invoice')
    });

    test('Has all columns', async ({ page }) => {        
        await test.step('Filter rows to entry with known values',async () => {
            await expect_table_has_at_least_n_data_entries(2, page)
            
            await page.locator('.ag-cell-label-container > span:nth-child(2) > .ag-icon').first().click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('e3b91290-a769-414b-a288-c481031c281e');
            
            await page.locator('.ag-status-bar').click();
            await expect_table_has_exactly_n_data_entries(1, page);
        });


        await test.step('UUID',async ()=>{
            await expect(page.getByText('UUID', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'e3b9...281e' })).toBeVisible();
        });
        

        await test.step('Type',async ()=>{
            await expect(page.getByText('Type')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'Incoming Payment', exact: true })).toBeVisible();
        });
        

        await test.step('Description',async ()=>{
            await expect(page.getByText('Description')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'An incoming payment invoice' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('An incoming payment invoice created for automatic QA testing purposes.');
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
        

        await test.step('Wallet',async ()=>{
            await expect(page.getByText('Wallet', { exact: true })).toBeVisible();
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
            await expect(page.getByText('Sum').first()).toBeVisible();
            await expect(page.getByRole('gridcell', { name: '0.67' })).toBeVisible();
        });

        await scroll_to_reveal_rest_of_the_table(page)
        

        await test.step('Fee',async ()=>{
            await expect(page.locator('ng-component').filter({ hasText: 'Fee' }).locator('div')).toBeVisible();
            
    
            // await test.step('Fee link',async ()=>{
            //     await expect(page.locator('span').filter({ hasText: /^Fee$/ })).toBeVisible();
            //     await expect(page.getByRole('link', { name: 'outgoing_payment' })).toBeVisible();
            // });
            
            allure.issue("https://trello.com/c/dRjI3cT5", "Админка: приведение чисел к одному формату")
            await test.step('Sum',async ()=>{
                await expect(page.getByText('Sum').nth(1)).toBeVisible();
                await expect(page.getByRole('gridcell', { name: '0.03' })).toBeVisible();
            });
            
    
            await test.step('Percent',async ()=>{
                await expect(page.getByText('Percent')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: '30' })).toBeVisible();
            });
            
    
            await test.step('Notless',async ()=>{
                await expect(page.getByText('Notless')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: '0.032' })).toBeVisible();
            });
            
            allure.issue("https://trello.com/c/dRjI3cT5", "Админка: приведение чисел к одному формату")
            await test.step('Fix',async ()=>{
                await expect(page.getByText('Fix')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: '0.04' })).toBeVisible();
            });
        });
        

        await test.step('Reference',async ()=>{
            await expect(page.getByText('Reference')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'oxford' })).toBeVisible();
        });
        

        await test.step('Scope',async ()=>{
            await expect(page.getByText('Scope')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'link' })).toBeVisible();
        });
        

        await test.step('Status',async ()=>{
            await expect(page.getByText('Status')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'failed' })).toBeVisible();
        });
        
        await scroll_to_reveal_rest_of_the_table(page)

        await test.step('Related',async ()=>{
            await expect(page.getByText('Related')).toBeVisible();
            
    
            await test.step('Payment Link',async ()=>{
                await expect(page.getByText('Payment Link', { exact: true })).toBeVisible();
                await expect(page.getByRole('link', { name: 'TOQOZB' })).toBeVisible();
            });
            
    
            await test.step('Payment Lock',async ()=>{
                await expect(page.getByText('Payment Lock', { exact: true })).toBeVisible();
                await expect(page.getByRole('link', { name: 'payment', exact: true })).toBeVisible();
            });
            
    
            await test.step('Transaction',async ()=>{
                await expect(page.getByText('Transaction', { exact: true })).toBeVisible();
                await expect(page.getByRole('link', { name: 'outgoing_payment' })).toBeVisible();
            });
        });
        

        await test.step('From Address',async ()=>{
            await expect(page.getByText('From Address')).toBeVisible();
        });
        

        await test.step('Received At',async ()=>{
            await expect(page.getByText('Received At')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'Jul 23 (18:00)' })).toBeVisible();
        });
        

        await test.step('Finish At',async ()=>{
            await expect(page.getByText('Finish At')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'Mar 18 (19:00)' })).toBeVisible();
        });
        
        await scroll_to_reveal_rest_of_the_table(page)

        await test.step('Info',async ()=>{
            await expect(page.getByText('Info')).toBeVisible();
            
        
            await test.step('Created',async ()=>{
                await expect(page.getByText('Created', { exact: true })).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'May 27 (12:06)' })).toBeVisible();
            });
            
        
            await test.step('Updated',async ()=>{
                await expect(page.getByText('Updated')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'May 27 (12:06)' })).toBeVisible();
            });
        });
    }) 
})