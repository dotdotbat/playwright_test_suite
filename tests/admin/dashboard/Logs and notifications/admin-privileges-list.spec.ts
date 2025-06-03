import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/admin_privileges_list');
}) ;

test.describe("Admin Rights table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Admin Rights', exact: true })).toBeVisible();
        }catch{
            await page.getByText('chevron_right Logs and').click();
        }
        await page.getByRole('link', { name: 'Admin Rights', exact: true }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/admin_privileges_list')
    });

    test('Has all columns', async ({ page }) => {        
        await test.step('Filter rows to entry with known values',async () => {
            await expect_table_has_at_least_n_data_entries(2, page,1)

            await page.locator('div:nth-child(2) > .ag-header-cell-comp-wrapper > .ag-cell-label-container > span:nth-child(2) > .ag-icon').click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('admin_privileges_list');
            
            await page.locator('.ag-status-bar').click();
            await expect_table_has_exactly_n_data_entries(1, page,1);
        });
        
        await test.step('Number',async () => {
            await expect(page.getByText('#', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: '2', exact:true })).toBeVisible();
        });
        
        await test.step('Title',async () => {
            await expect(page.getByText('Title', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'admin_privileges_list' })).toBeVisible();
        });
            
        await test.step('Description',async () => {
            await expect(page.getByText('Description')).toBeVisible();
            await expect(page.getByRole('gridcell').filter({ hasText: /^$/ })).toBeVisible();
        });
        
        await test.step('Readable',async () => {
            await expect(page.getByText('Readable')).toBeVisible();
            await expect(page.getByRole('checkbox').first()).toBeChecked();
        });
        
        await test.step('Writeable',async () => {
            await expect(page.getByText('Writeable')).toBeVisible();
            await expect(page.getByRole('checkbox').nth(1)).not.toBeChecked();
        });
        
        await test.step('Active',async () => {
            await expect(page.getByText('Active')).toBeVisible();
            await expect(page.getByRole('checkbox').last()).toBeChecked();
        });
    }) 
})