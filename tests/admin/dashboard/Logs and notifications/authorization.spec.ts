import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/authorization');
}) ;

test.describe("Authorization table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Authorization', exact: true })).toBeVisible();
        }catch{
            await page.getByText('chevron_right Logs and').click();
        }
        await page.getByRole('link', { name: 'Authorization', exact: true }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/authorization')
    });

    test('Has all columns', async ({ page }) => {        

        await test.step('Actions',async () => {
            await expect(page.getByText('Actions', { exact: true })).toBeVisible();
            await expect(page.getByRole('row').nth(1).getByRole('button')).toBeEnabled();
        });
        
        await test.step('Filter rows to entry with known values',async () => {
            await expect_table_has_at_least_n_data_entries(2, page,1)

            
            await page.locator('span:nth-child(2) > .ag-icon').first().click();
            await page.getByRole('spinbutton', { name: 'Filter Value' }).fill('1358');
            
            await page.locator('.ag-status-bar').click();
            await expect_table_has_exactly_n_data_entries(1, page,1);
        });
        
        await test.step('Number',async () => {
            await expect(page.getByText('#', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: '1358' })).toBeVisible();
        });
        
        await test.step('Subject',async () => {
            await expect(page.getByText('Subject', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'admin', exact: true })).toBeVisible();
        });
        
        await test.step('Subject ID',async () => {
            await expect(page.getByText('Subject ID')).toBeVisible();
            await expect(page.getByRole('link', { name: 'QA roboadmin' })).toBeVisible();
        });
        
        await test.step('Second Auth',async () => {
            await expect(page.getByText('Second Auth')).toBeVisible();
            await expect(page.getByRole('checkbox').first()).toBeChecked();
        });
        
        await test.step('Expired',async () => {
            await expect(page.getByText('Expired')).toBeVisible();
            await expect(page.getByRole('checkbox').nth(1)).toBeChecked();
        });
        
        await test.step('Active',async () => {
            await expect(page.getByText('Active')).toBeVisible();
            await expect(page.getByRole('checkbox').last()).toBeChecked();
        });
            
        await test.step('Actions',async () => {
            await expect(page.getByText('Actions', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell').filter({ hasText: /^$/ })).toBeVisible();
        });
        
        await test.step('Created',async () => {
            await expect(page.getByText('Created', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'May 28 (08:13)' })).toBeVisible();
        });
        
        await test.step('Updated',async () => {
            await expect(page.getByText('Updated')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'May 28 (12:48)' })).toBeVisible();
        });
    }) 
})