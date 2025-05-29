import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/admin');
}) ;

test.describe.only("Admins table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Admin', exact: true })).toBeVisible();
        }catch{
            await page.getByText('chevron_right Logs and').click();
        }
        await page.getByRole('link', { name: 'Admin', exact: true }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/admin')
    });

    test('Has all columns', async ({ page }) => {        
        await test.step('Filter rows to entry with known values',async () => {
            await expect_table_has_at_least_n_data_entries(2, page)
            
            await page.locator('div:nth-child(2) > .ag-header-cell-comp-wrapper > .ag-cell-label-container > span:nth-child(2) > .ag-icon').click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('QA roboadmin');
            
            await page.locator('.ag-status-bar').click();
            await expect_table_has_exactly_n_data_entries(1, page);
        });
        
        await test.step('UUID',async () => {
            await expect(page.getByText('UUID')).toBeVisible();
            await expect(page.getByRole('link', { name: 'ae8c...278c' })).toBeVisible();
        });
        
        await test.step('Title',async () => {
            await expect(page.getByText('Title', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'QA roboadmin' })).toBeVisible();
        });
        
        await test.step('Description',async () => {
            await expect(page.getByText('Description')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'This time with write rights.' })).toBeVisible();
        });
        
        await test.step('Email',async () => {
            await expect(page.getByText('Email')).toBeVisible();
            await expect(page.getByRole('link', { name: 'dotdotbat+qaroboadmin@gmail.' })).toBeVisible();
        });
        
        await test.step('Privileges',async () => {
            await expect(page.getByText('Privileges')).toBeVisible();
            await expect(page.getByText('JSON')).toBeVisible();
            
            await test.step('JSON viewing',async () => {
                await page.getByText('JSON').click();
                await expect(page.getByRole('heading', { name: 'Pretty Printed Json' })).toBeVisible();
                await expect(page.getByText('{ "rights": { "')).toBeVisible();
                await expect(page.locator('pre')).toContainText('{ "rights": { "incoming_payment_lock": [ "r", "w" ], "incoming_payment_link": [ "r", "w" ], "incoming_payment_invoice": [ "r", "w" ], "incoming_payment": [], "restriction": [ "r", "w" ], "regulatory_report": [ "r", "w" ], "wallet_transaction": [ "r" ], "alert": [ "r", "w" ], "faq": [ "r", "w" ], "wallet": [ "r", "w" ], "user_privileges_list": [ "r", "w" ], "user": [ "r", "w" ], "transaction": [ "r", "w" ], "tariff": [ "r", "w" ], "shop": [ "r", "w" ], "role": [ "r", "w" ], "outgoing_registry": [ "r", "w" ], "outgoing_payment": [ "r" ], "merchant": [ "r", "w" ], "log_full": [], "log": [ "r" ], "localization": [ "r", "w" ], "exchange": [ "r", "w" ], "currency": [ "r", "w" ], "country": [ "r", "w" ], "blockchain_currency_link": [ "r", "w" ], "blockchain": [ "r", "w" ], "balance": [ "r", "w" ], "authorization": [ "r" ], "admin_privileges_list": [ "r" ], "admin": [ "r", "w" ] }, "merchant_types": [ "full", "partial", "card", "own" ] }');
                await page.getByRole('button', { name: 'Close' }).click();
            });
        });
        
        await test.step('Active',async () => {
            await expect(page.getByText('Active')).toBeVisible();
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell' })).toBeChecked();
        });
        
        await test.step('Info',async () => {
            await expect(page.getByText('Info')).toBeVisible();
            
            await test.step('Created',async () => {
                await expect(page.getByText('Created')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'May 20 (06:27)' })).toBeVisible();
            });
            
            await test.step('Updated',async () => {
                await expect(page.getByText('Updated')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'May 29 (09:57)' })).toBeVisible();
            });
        });
        
    }) 
})