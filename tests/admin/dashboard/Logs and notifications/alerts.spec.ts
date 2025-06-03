import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/alert');
}) ;

test.describe("Alerts table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Alerts', exact: true })).toBeVisible();
        }catch{
            await page.getByText('chevron_right Logs and').click();
        }
        await page.getByRole('link', { name: 'Alerts', exact: true }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/alert')
    });

    test('Has all columns', async ({ page }) => {        
        await test.step('Filter rows to entry with known values',async () => {
            await expect_table_has_at_least_n_data_entries(2, page)
            
            await page.locator('.ag-cell-label-container > span:nth-child(2) > .ag-icon').first().click();
            await page.getByRole('spinbutton', { name: 'Filter Value' }).fill('2');
            
            await page.locator('.ag-status-bar').click();
            await expect_table_has_exactly_n_data_entries(1, page);
        });
        
        await test.step('Number',async () => {
            await expect(page.getByText('#', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: '2', exact:true })).toBeVisible();
        });
        
        await test.step('Title',async () => {
            await expect(page.getByText('Title')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'Support Inquiry' })).toBeVisible();
        });
        
        await test.step('Description',async () => {
            await expect(page.getByText('Description')).toBeVisible();
            await test.step('Open description',async () => {
                await page.getByText('View').click();
                await expect(page.getByRole('heading', { name: 'Description' })).toBeVisible();
                await expect(page.getByText('Kirill (User ID: 4, email:')).toBeVisible();
                await expect(page.getByRole('textbox')).toContainText('Kirill (User ID: 4, email: kirillpanfilov@gmail.com, merchant: Deltaplan LTD, merchant ID: 1): Technical issue Ничего не работает, пожалуйста, почините всё...');
                await page.getByRole('button', { name: 'Close' }).click();
            });
        });
        
        await test.step('Subject',async () => {
            await expect(page.getByText('Subject', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'user' })).toBeVisible();
        });
        
        await test.step('Subject ID',async () => {
            await expect(page.getByText('Subject ID')).toBeVisible();
            await expect(page.getByRole('link', { name: 'Kirill' })).toBeVisible();
        });
            
        await test.step('Merchant',async () => {
            await expect(page.getByText('Merchant', { exact: true })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('');
        });
        
        await test.step('Status',async () => {
            await expect(page.getByText('Status', { exact: true })).toBeVisible();
            await expect(page.getByText('Closed')).toBeVisible();
        });
        
        await test.step('Info',async () => {
            await expect(page.getByText('Info')).toBeVisible();
            
            await test.step('Created',async () => {
                await expect(page.getByText('Created')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'Oct 25 (20:25)' })).toBeVisible();
            });
            
            await test.step('Updated',async () => {
                await expect(page.getByText('Updated')).toBeVisible();
                await expect(page.getByRole('gridcell', { name: 'Mar 04 (13:19)' })).toBeVisible();
            });
        });
    }) 
})