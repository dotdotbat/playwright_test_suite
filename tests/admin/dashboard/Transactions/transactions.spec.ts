import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
import * as allure from "allure-js-commons";
require("dotenv").config()

test.beforeEach(async ({ page }) => {
    await page.goto('https://devploua.deltaplan.pro/table/transaction');
}) ;

test.describe("Transactions table", ()=>{
    test.skip('can be navigated to', async ({ page }) => {
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Transactions' }).first()).toBeVisible();
        }catch{
            await page.getByText('expand_more Transactions').click();
        }
        await page.getByRole('link', { name: 'Transactions' }).first().click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/transaction')
    });

    test('Has all columns', async ({ page }) => {
        await test.step('Filter rows to entry with known values',async () => {
            await expect_table_has_at_least_n_data_entries(2, page)
            
            await page.locator('.ag-cell-label-container > span:nth-child(2) > .ag-icon').first().click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('a2e586f1-9185-48eb-8ead-d05a7dd97bec');
            
            await page.locator('.ag-status-bar').click()
            await expect_table_has_exactly_n_data_entries(1, page)
        });
        
        await test.step('UUID',async () => {
            await expect(page.getByText('UUID',{ exact: true })).toBeVisible();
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
                await expect(page.getByRole('grid').getByText('Blockchain')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'Polygon' })).toBeVisible();
            });
            
            await test.step('Currency',async () => {
                await expect(page.getByRole('grid').getByText('Currency')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'USDT' })).toBeVisible();
            });
        });
        
        await test.step('Amount',async () => {
            await expect(page.getByText('Amount')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: '0.08' })).toBeVisible();
        });

        await scroll_to_reveal_rest_of_the_table(page)
        
        await test.step('TX',async () => {
            await expect(page.getByText('TX')).toBeVisible();
        });
        
        allure.issue("https://trello.com/c/WE1UTkJ0", 'The "Created" value depends on the OS time')
        await test.step('Created',async () => {
            await expect(page.getByText('Created', {exact:true})).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'May 26 (10:17)' })).toBeVisible();
        });
        
        
        
    });
    test('Displays TX value', async ({page})=>{
        await test.step('filter to a Transaction with a non-empty TX entry',async () => {
            await page.locator('.ag-cell-label-container > span:nth-child(2) > .ag-icon').first().click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('62e55a0c-370b-11f0-91b8-be337fc2f577');
            await page.locator('body').click();
        });
        
        await scroll_to_reveal_rest_of_the_table(page)
        
        await test.step('TX',async () => {
            await expect(page.getByText('TX')).toBeVisible();
            await expect(page.getByRole('link', { name: '0x209...efb85' })).toBeVisible();
        });
    });
})