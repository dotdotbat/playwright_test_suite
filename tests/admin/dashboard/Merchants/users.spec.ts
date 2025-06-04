import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {
    await page.goto('https://devploua.deltaplan.pro/table/user');
}) ;

test.describe("Users table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Users' })).toBeVisible();
        }catch{
            await page.getByText('chevron_right Merchants').click();
        }
        await page.getByRole('link', { name: 'Users' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/user');
    });
    
    test('Has all columns', async ({ page }) => {
        
        await test.step('Filter rows to entry with known values',async () => {
            await expect_table_has_at_least_n_data_entries(2, page)

            await page.locator('.ag-cell-label-container > span:nth-child(2) > .ag-icon').first().click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('4969c8af-0e8d-49b7-a39f-acd1230a0387');
            
            await page.locator('.ag-status-bar').click()
            await expect_table_has_exactly_n_data_entries(1, page)
        });

        await test.step('UUID',async () => {
            await expect(page.getByText('UUID', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: '4969...0387' })).toBeVisible();
        });
        
        await test.step('Title',async () => {
            await expect(page.getByText('Title')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'QA robouser' })).toBeVisible();
        });
        
        await test.step('Description',async () => {
            await expect(page.getByText('Description')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'A user created for auto' })).toBeVisible();
        });
        
        await test.step('Email',async () => {
            await expect(page.getByText('Email')).toBeVisible();
            await expect(page.getByRole('link', { name: 'dotdotbat+qarobouser0@gmail.' })).toBeVisible();
        });
        
        await test.step('Merchant',async () => {
            await expect(page.getByText('Merchant', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'QA robomerchant' })).toBeVisible();
        });
        
        await test.step('Role',async () => {
            await expect(page.getByText('Role', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'Owner' })).toBeVisible();
        });


        await test.step('Scroll to reveal the rest of the table',async () => {
            await page.mouse.wheel(1000,0)//its a fake scroll table, the other columns don't exist until scrolled near the view
            await expect(page.getByText('Updated')).toBeVisible();
        });

        
        await test.step('Active',async () => {
            await expect(page.getByText('Active')).toBeVisible();
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell' })).toBeChecked();
        });
        
        await test.step('Info',async () => {
            await expect(page.getByText('Info')).toBeVisible();
        });
        
        await test.step('Created',async () => {
            await expect(page.getByText('Created', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'May 16 (11:18)' })).toBeVisible();
        });
        
        await test.step('Updated',async () => {
            await expect(page.getByText('Updated')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'May 16 (11:23)' })).toBeVisible();
        });
        
        await test.step('Export button',async () => {
            await expect(page.getByRole('button', { name: 'Export' })).toBeVisible();
        });
        
        await test.step('Create button',async () => {
            await expect(page.getByRole('button', { name: 'Create' })).toBeVisible();     
        });
    }) 
})