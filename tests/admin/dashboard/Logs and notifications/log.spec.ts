import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/log');
}) ;

test.describe("Log table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Log', exact: true })).toBeVisible();
        }catch{
            await page.getByText('chevron_right Logs and').click();
        }
        await page.getByRole('link', { name: 'Log', exact: true }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/log')
    });

    test('Has all columns', async ({ page }) => {        
        await test.step('Filter rows to entry with known values',async () => {
            await expect_table_has_at_least_n_data_entries(2, page,1)

            
            await page.locator('span:nth-child(2) > .ag-icon').first().click();
            await page.getByRole('spinbutton', { name: 'Filter Value' }).fill('109805');
            
            await page.locator('.ag-status-bar').click();
            await expect_table_has_exactly_n_data_entries(1, page,1);
        });
        
        await test.step('Number',async () => {
            await expect(page.getByText('#', {exact:true})).toBeVisible();
            await expect(page.getByRole('link', { name: '109805' })).toBeVisible();
        });
        
        await test.step('Subject',async () => {
            await expect(page.getByText('Subject', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'admin', exact: true })).toBeVisible();
        });
        
        await test.step('Subject ID',async () => {
            await expect(page.getByText('Subject ID')).toBeVisible();
            await expect(page.getByRole('link', { name: 'QA roboadmin' })).toBeVisible();
        });
        
        await test.step('Action',async () => {
            await expect(page.getByText('Action', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'read' })).toBeVisible();
        });
        
        await test.step('Object',async () => {
            await expect(page.getByText('Object', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'authorization' })).toBeVisible();
        });
        
        await test.step('Object ID',async () => {
            await expect(page.getByText('Object ID')).toBeVisible();
            await expect(page.getByRole('link', { name: '0', exact: true })).toBeVisible();
        });
        
        await test.step('Success',async () => {
            await expect(page.getByText('Success')).toBeVisible();
            await expect(page.getByRole('checkbox')).toBeChecked();
            await expect(page.getByRole('checkbox')).toBeDisabled();
        });
        
        await test.step('Created',async () => {
            await expect(page.getByText('Created')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'May 29 (10:05)' })).toBeVisible();
        });

    }) 
})