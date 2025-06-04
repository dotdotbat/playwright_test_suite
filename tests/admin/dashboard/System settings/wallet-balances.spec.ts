import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
import * as allure from "allure-js-commons";

require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/wallet_balance');
}) ;

test.describe("Wallet Balances table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Wallet Balances' })).toBeVisible();
        }
        catch{
            await page.getByText('chevron_right System Settings').click();
        }        
        
        await page.getByRole('link', { name: 'Wallet Balances' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/wallet_balance')
    });

    test('Has all columns', async ({ page }) => {        
        test.slow()//this table is vast. This test isn't doing anything special, but its execution takes 29.2 seconds - 0.8 seconds shy of a timeout. 
        await test.step('Filter rows to entry with known values',async () => {
            await expect_table_has_at_least_n_data_entries(2, page)
            
            await page.locator('.ag-cell-label-container > span:nth-child(2) > .ag-icon').first().click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('a5a86923-d995-11ef-883f-be337fc2f577');
            
            await page.locator('.ag-status-bar').click();
            await expect(page.getByRole('link', { name: 'a5a8...f577' })).toBeVisible({timeout:10000});
            await expect_table_has_exactly_n_data_entries(1, page);
        });
        
        await test.step('UUID',async () => {
            await expect(page.getByText('UUID', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'a5a8...f577' })).toBeVisible();
        });
        
        await test.step('Subject',async () => {
            await expect(page.getByText('Subject')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'wallet_api' })).toBeVisible();
        });
        
        await test.step('Wallet',async () => {
            await expect(page.getByText('Wallet', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'TestEVM' })).toBeVisible();
        });
        
        await test.step('Ecosystem',async () => {
            await expect(page.getByText('Ecosystem')).toBeVisible();
            
            await test.step('Blockchain',async () => {
                await expect(page.getByRole('grid').getByText('Blockchain')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'Ethereum' })).toBeVisible();
            });
            
            await test.step('Currency',async () => {
                await expect(page.getByText('Currency', { exact: true })).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'ETH', exact: true })).toBeVisible();
            });
        });
        
        await test.step('Wallet Address',async () => {
            await expect(page.getByText('Wallet Address')).toBeVisible();
            await expect(page.getByRole('link', { name: '0x359...FC1B7' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('0x359...FC1B7');
        });
        
        await test.step('Sum',async () => {
            await expect(page.getByText('Sum')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: '0.00002' })).toBeVisible();
        });
        
        await scroll_to_reveal_rest_of_the_table(page)

        await test.step('Recounted',async () => {
            await expect(page.getByText('Recounted')).toBeVisible();
            await expect(page.getByRole('checkbox').first()).not.toBeChecked();
        });
        
        await test.step('Current',async () => {
            await expect(page.getByText('Current')).toBeVisible();
            await expect(page.getByRole('checkbox').last()).not.toBeChecked();
        });
        
        allure.issue("https://trello.com/c/WE1UTkJ0", 'The "Created" value depends on the OS time');
        await test.step('Created',async () => {
            await expect(page.getByText('Created',{ exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'Jan 23 (12:23)' })).toBeVisible();
        });

    }) 
})