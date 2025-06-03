import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
import * as allure from "allure-js-commons";
require("dotenv").config()

test.beforeEach(async ({ page }) => {
    await page.goto('https://devploua.deltaplan.pro/table/outgoing_payment');
}) ;

test.describe("Outgoing Payments table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Outgoing Payments' })).toBeVisible();
        await page.getByRole('link', { name: 'Outgoing Payments' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/outgoing_payment');
    });

    test('Has all columns', async ({ page }) => {
        
        await test.step('Filter rows to entry with known values',async () => {
            await expect_table_has_at_least_n_data_entries(2, page)

            await page.locator('.ag-cell-label-container > span:nth-child(2) > .ag-icon').first().click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('73d3a550-879b-4458-b250-af1591829bce');
            
            await page.locator('.ag-status-bar').click()
            await expect_table_has_exactly_n_data_entries(1, page);
        });

        
        await test.step('UUID',async ()=>{
            await expect(page.getByText('UUID',{ exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: '73d3...9bce' })).toBeVisible();
        });
        
        await test.step('Type',async ()=>{
            await expect(page.getByText('Type')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'Outgoing Payment' })).toBeVisible();
        });
        
        await test.step('Outgoing Registry',async ()=>{
            await expect(page.getByText('Outgoing Registry')).toBeVisible();
            await expect(page.getByRole('link', { name: 'QA Roboregistery' })).toBeVisible();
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
        
        await test.step('Amount',async ()=>{
            await expect(page.getByText('Amount')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: '2' })).toBeVisible();
        });
        
        await test.step('Fee',async ()=>{
            await expect(page.getByText('Fee', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'withdrawal' })).toBeVisible();
        });
        
        await scroll_to_reveal_rest_of_the_table(page)

        await test.step('Status',async ()=>{
            await expect(page.getByText('Status')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'created' })).toBeVisible();
        });
        
        await test.step('Beneficiary',async ()=>{
            await expect(page.getByText('Beneficiary', { exact: true })).toBeVisible();
            
            await test.step('Name',async ()=>{
                await expect(page.getByText('Name')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'QA robobeneficiary' })).toBeVisible();
            });
            
            await test.step('Reference',async ()=>{
                await expect(page.getByText('Reference')).toBeVisible();
                await expect(page.getByRole('link', { name: 'refertomyshinymetal@s.s' })).toBeVisible();
                await expect(page.getByRole('grid')).toContainText('refertomyshinymetal@s.s');
            });
            
            await test.step('Address',async ()=>{
                await expect(page.getByText('Address', { exact: true })).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'Directly above the sewers of' })).toBeVisible();
                await expect(page.getByRole('grid')).toContainText('Directly above the sewers of New York');
            });
            
    
            await test.step('Country',async ()=>{
                await expect(page.getByText('Country')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'United States' })).toBeVisible();
            });
        });
        
        await test.step('Wallet',async ()=>{
            await expect(page.getByText('Wallet', { exact: true })).toBeVisible();
    
            await test.step('Address To',async ()=>{
                await expect(page.getByText('Address To')).toBeVisible();
                await expect(page.getByRole('link', { name: 'Direc... York' })).toBeVisible();
                await expect(page.getByRole('grid')).toContainText('Direc... York');
            });
    
            await test.step('Wallet From',async ()=>{
                await expect(page.getByText('Wallet From')).toBeVisible();
                await expect(page.getByRole('link', { name: 'QA robowallet payout' })).toBeVisible();
            });
        });

        await test.step('TX',async ()=>{
            await expect(page.getByText('TX')).toBeVisible();
        });
        
        await test.step('Second scroll of the fake scroll table',async () => {
            await page.mouse.wheel(1000,0)
            await expect(page.getByText('Updated')).toBeVisible();
        });

        await test.step('Fee',async ()=>{
            await expect(page.getByText('Fee', { exact: true })).toBeVisible();

            allure.issue("https://trello.com/c/dRjI3cT5", "Админка: приведение чисел к одному формату")
            await test.step('Sum',async ()=>{
                await expect(page.getByText('Sum')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: '0.06' })).toBeVisible();
            });
    
            await test.step('Percent',async ()=>{
                await expect(page.getByText('Percent')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: '3' })).toBeVisible();
            });
            
            allure.issue("https://trello.com/c/dRjI3cT5", "Админка: приведение чисел к одному формату")
            await test.step('Notless',async ()=>{
                await expect(page.getByText('Notless')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: '0.07' })).toBeVisible();
            });
            
            allure.issue("https://trello.com/c/dRjI3cT5", "Админка: приведение чисел к одному формату")
            await test.step('Fix',async ()=>{
                await expect(page.getByText('Fix')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: '0.01' })).toBeVisible();
            });
    
            await test.step('Reference',async ()=>{
                await expect(page.getByText('Reference', { exact: true })).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'th@tstheproduct.reference' })).toBeVisible();
                await expect(page.getByRole('grid')).toContainText('th@tstheproduct.reference');
            });
    
            await test.step('Scope',async ()=>{
                await expect(page.getByText('Scope')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'single' })).toBeVisible();
            });
    
            await test.step('Start At',async ()=>{
                await expect(page.getByText('Start At')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'May 25 (21:00)' })).toBeVisible();
            });
        });

        await test.step('Info',async ()=>{
            await expect(page.getByText('Info')).toBeVisible();
    
            await test.step('Created',async ()=>{
                await expect(page.getByText('Created')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'May 26 (07:46)' }).first()).toBeVisible();
            });
    
            await test.step('Updated',async ()=>{
                await expect(page.getByText('Updated')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'May 26 (07:46)' }).nth(1)).toBeVisible();
            });
        });

    });
    
    test('displays TX value for entries with it', async ({page})=>{
        await test.step('filter to entry with a non-empty TX value',async ()=>{
            await page.locator('.ag-cell-label-container > span:nth-child(2) > .ag-icon').first().click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('db2fc459-3704-11f0-91b8-be337fc2f577');
            await page.getByRole('grid').locator('div').filter({ hasText: 'db2f...f577 Outgoing Payment' }).nth(2).click();
            await page.getByRole('grid').locator('div').filter({ hasText: 'db2f...f577 Outgoing Payment' }).nth(2).click();
        });

        await test.step('scroll the fake scroll table to make the TX value visible',async () => {
            await page.mouse.wheel(1000,0)//its a fake scroll table, the other columns don't exist until scrolled near the view
            await expect(page.getByText('TX')).toBeVisible();
        });

        await test.step('TX',async ()=>{
            await expect(page.getByText('TX')).toBeVisible();
            await expect(page.getByRole('link', { name: '0x209...efb85' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('0x209...efb85');
        });
    });
})