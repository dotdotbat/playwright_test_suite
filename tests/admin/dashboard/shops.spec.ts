import { test, expect } from '@playwright/test';
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/');
    await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Shops' })).toBeVisible();
    await page.getByRole('link', { name: 'Shops' }).click();
    await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/shop')
}) ;

test.describe("Shops table", ()=>{
    test('Has all columns', async ({ page }) => {
        await test.step('wait for the table to load',async () => {
            await page.waitForLoadState('domcontentloaded')
            await expect(page.getByRole('row', { name: 'Loading' })).not.toBeVisible();
        });
     
        await test.step('Filter rows to shop with known values',async ()=>{
            const rows_number = await page.getByRole('row').count()
            const table_head_rows = 2
            expect(rows_number,"Expect many rows").toBeGreaterThan(1+table_head_rows);
            await page.locator('div:nth-child(2) > .ag-header-cell-comp-wrapper > .ag-cell-label-container > span:nth-child(2) > .ag-icon').click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('QA robo');
            await expect(page.getByRole('link', { name: '3f7f...0bdd' })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'QA roboshop' })).toBeVisible();
            await page.getByRole('grid').locator('div').filter({ hasText: '3f7f...0bdd QA roboshopshop' }).nth(2).click();
            await expect(page.getByRole('row'), "Expect number of rows to be one").toHaveCount(1+table_head_rows)
        });

        await test.step('UUID',async () => {
            await expect(page.getByText('UUID')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('UUID');
            await expect(page.getByRole('link', { name: '3f7f...0bdd' })).toBeVisible();
        });

        await test.step('Title',async () => {
            await expect(page.getByText('Title', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'QA roboshop' })).toBeVisible();
        });

        await test.step('Description',async () => {
            await expect(page.getByText('Description')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'shop used for automated' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('shop used for automated testing by the server at https://v2202505271859338500.powersrv.de/');
        });

        await test.step('Merchant',async () => {
            await expect(page.getByText('Merchant', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'QA robomerchant' })).toBeVisible();
        });
        
        await test.step('Moderation',async () => {
            await expect(page.getByText('Moderation')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'not_needed' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('not_needed');
        });


        await test.step('URL',async () => {
            await expect(page.getByText('URL', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'https://v2202505271859338500.powersrv.de/', exact: true })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('https://v2202505271859338500.powersrv.de/');
        });

        await test.step('scroll the fake scroll table',async () => {
            await page.mouse.wheel(1000,0)//its a fake scroll table, the other columns don't exist until scrolled near the view
            await expect(page.getByText('Updated')).toBeVisible();
        });

        await test.step('Callback URL',async () => {
            await expect(page.getByText('Callback URL')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('https://v2202505271859338500.powersrv.de/callback');
        });
            
        await test.step('Success URL',async () => {
            await expect(page.getByText('Success URL')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('https://v2202505271859338500.powersrv.de/success');
        });

        await test.step('Fail URL',async () => {
            await expect(page.getByText('Fail URL')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('https://v2202505271859338500.powersrv.de/fail');
        });

        await test.step('Active',async () => {
            await expect(page.getByText('Active')).toBeVisible();
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell' })).toBeChecked();
        });

        await test.step('Info',async () => {
            await expect(page.getByText('Info')).toBeVisible();
        });

        await test.step('Created',async () => {
            await expect(page.getByText('Created')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('2025, May 16 (09:15)');
        });

        await test.step('Updated',async () => {
            await expect(page.getByText('Updated')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('2025, May 16 (09:15)');
        });

        await test.step('Export button',async () => {
            await expect(page.getByRole('button', { name: 'Export' })).toBeVisible();
        });

        await test.step('Create button',async () => {
            await expect(page.getByRole('button', { name: 'Create' })).toBeVisible();
        });
      
    }) 
})