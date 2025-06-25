import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {
    await page.goto('https://devploua.deltaplan.pro/table/role');
})

test.describe("Roles table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Roles' })).toBeVisible();
        }catch{
            await page.getByText('chevron_right Merchants').click();
        }
        await page.getByRole('link', { name: 'Roles' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/role')
    });


    test('Has all columns', async ({ page }) => {
        
        await test.step('Filter rows to entry with known values',async () => {
            await expect_table_has_at_least_n_data_entries(2, page)

            await page.locator('div:nth-child(2) > .ag-header-cell-comp-wrapper > .ag-cell-label-container > span:nth-child(2) > .ag-icon').click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('Robot');
            
            await page.locator('.ag-status-bar').click()
            await expect_table_has_exactly_n_data_entries(1, page)
        });

        await test.step('Number',async () => {
            await expect(page.getByText('#')).toBeVisible();
            await expect(page.locator('app-link-cell-renderer')).toContainText('10');
            await expect(page.getByRole('link', { name: '10' })).toBeVisible();
        });

        await test.step('Title',async () => {
            await expect(page.getByText('Title',{ exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'Robot' })).toBeVisible();
        });

        await test.step('Description',async () => {
            await expect(page.getByText('Description')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'Role created for automatic QA' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Role created for automatic QA testing.');
        });

        await test.step('Priority',async () => {
            await expect(page.getByText('Priority')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: '3', exact: true })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('3');
        });


        await test.step('scroll to the right to reveal the rest of the table',async () => {
            await page.mouse.wheel(1000,0)//its a fake scroll table, the other columns don't exist until scrolled near the view
            await expect(page.getByText('Updated')).toBeVisible();
        });


        await test.step('Active',async () => {
            await expect(page.getByText('Active')).toBeVisible();
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell' })).toBeVisible();
        });

        await test.step('Info',async () => {
            await expect(page.getByText('Info')).toBeVisible();
        });

        await test.step('Created',async () => {
            await expect(page.getByText('Created', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'May 23 (06:40)' })).toBeVisible();
        });

        await test.step('Updated',async () => {
            await expect(page.getByText('Updated')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'May 23 (06:41)' })).toBeVisible();
        });
    }) 
    test('role with privilages shows a json with pivilages', async ({page})=>{
        await test.step('Setup: open roles table filtered by the owner role', async ()=>{
            await page.goto("https://devploua.deltaplan.pro/table/role?page=1&pageSize=25&filterModel%5Bid%5D%5BfilterType%5D=number&filterModel%5Bid%5D%5Btype%5D=equals&filterModel%5Bid%5D%5Bfilter%5D=1")
        })
      
        await test.step('column visibility',async () => {
            await expect(page.getByText('Privileges')).toBeVisible();
            await expect(page.getByText('JSON')).toBeVisible();
        });

        await test.step('Clickable',async () => {
            await page.getByText('JSON').click();
        });

        await test.step('Pretty Printed Json',async () => {
            await expect(page.getByRole('heading', { name: 'Pretty Printed Json' })).toBeVisible();
        });

        await test.step('assert non empty',async () => {
            var withdrawal_privilage = 
`"withdrawal": [
    "r",
    "w"
  ],`
            await expect(page.locator('pre')).toContainText(withdrawal_privilage);
        });

        await test.step('Close button',async () => {
            await page.getByRole('button', { name: 'Close' }).click();
            await expect(page.getByRole('heading', { name: 'Pretty Printed Json' })).not.toBeVisible();
        });
    })
})