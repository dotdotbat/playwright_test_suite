import { test, expect } from '@playwright/test';
require("dotenv").config()
import * as allure from "allure-js-commons";
import { Status } from "allure-js-commons";

test.beforeEach(async ({ page }) => {
    const http_popup_username =     String(process.env.HTTP_POPUP_USERNAME);
    const http_popup_password =     String(process.env.HTTP_POPUP_PASSWORD);

    //go through the popup 
    const context = await page.context()
    const buffer = Buffer.from(http_popup_username+':'+http_popup_password)
    const authHeader = 'Basic '+ buffer.toString('base64');
    await context.setExtraHTTPHeaders({
        Authorization : authHeader
    })

    await page.goto('https://devploua.deltaplan.pro/');
    await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Merchants' })).toBeVisible();
    await page.getByRole('link', { name: 'Merchants' }).click();
    await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/merchant')
}) ;

test.describe("Merchant table", ()=>{
    test('Has all columns', async ({ page }) => {
        await allure.step('wait for the table to load',async () => {
            await page.waitForLoadState('domcontentloaded')
            await expect(page.getByRole('row', { name: 'Loading' })).not.toBeVisible();
        });
        
        await allure.step('filter to QA robomerchant',async ()=>{
            await page.locator('div:nth-child(2) > .ag-header-cell-comp-wrapper > .ag-cell-label-container > span:nth-child(2) > .ag-icon').click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('QA robo');
            //await page.goto('https://devploua.deltaplan.pro/table/merchant?page=1&pageSizawait expect(page.getByRole('link', { name: 'e0f6...9057' })).toBeVisible();e=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=contains&filterModel%5Btitle%5D%5Bfilter%5D=QA%20robo');
            await expect(page.getByRole('link', { name: 'e0f6...9057' })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'QA robomerchant' })).toBeVisible();
            await page.getByRole('grid').locator('div').filter({ hasText: 'e0f6...9057 QA' }).nth(2).click();
        });


        await allure.step('UUID',async () => {
            await expect(page.getByText('UUID')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('UUID');
            await expect(page.locator('app-link-cell-renderer')).toContainText('e0f6...9057');
            await expect(page.getByRole('link', { name: 'e0f6...9057' })).toBeVisible();
        });
        await allure.step('Title',async () => {
            await expect(page.getByText('Title', { exact: true })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Title');
            await expect(page.getByRole('gridcell', { name: 'QA robomerchant' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('QA robomerchant');
        });
        await allure.step('Description',async () => {
            await expect(page.getByText('Description')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Description');
            await expect(page.getByRole('gridcell', { name: 'The merchant used by the' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('The merchant used by the automated QA server at https://v2202505271859338500.powersrv.de/');
        });

        await allure.step('Country',async () => {
            await expect(page.getByText('Country')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Country');
            await expect(page.getByRole('grid')).toContainText('Israel');
            await expect(page.getByRole('gridcell', { name: 'Israel' })).toBeVisible();
        });

        await allure.step('Address',async () => {
            await expect(page.getByText('Address')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Address');
            await expect(page.getByRole('gridcell', { name: 'Cloud' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Cloud');
        });

        await allure.step('Reg. Number',async () => {
            await expect(page.getByText('Reg. Number')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Reg. Number');
            await expect(page.getByRole('gridcell', { name: '0', exact: true })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('0');
        });

        await allure.step('TAX ID',async () => {
            await expect(page.getByText('TAX ID')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('TAX ID');
            await expect(page.getByRole('grid')).toContainText('1');
            await expect(page.getByRole('gridcell', { name: '1', exact: true })).toBeVisible();
        });

        await allure.step('Manager',async () => {
            await expect(page.getByText('Manager')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Manager');
            await expect(page.getByRole('grid')).toContainText('Daniel');
            await expect(page.getByRole('gridcell', { name: 'Daniel' })).toBeVisible();
        });

        await allure.step('Law Type',async () => {
            await expect(page.getByText('Law Type')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Full');
            await expect(page.getByRole('gridcell', { name: 'Full' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Law Type');
        });

        await allure.step('scroll the fake scroll table',async () => {
            await page.mouse.wheel(1000,0)//its a fake scroll table, the other columns don't exist until scrolled near the view
            await expect(page.getByText('Updated')).toBeVisible();
        });

        await allure.step('Own Wallet',async () => {
            await expect(page.getByText('Own Wallet')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Own Wallet');
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell value (unchecked)' })).not.toBeChecked();
        });

        await allure.step('Active',async () => {
            await expect(page.getByText('Active')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Active');
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell value (checked)' })).toBeChecked();
        });

        await allure.step('Info',async () => {
            await expect(page.getByText('Info')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Info');
        });

        await allure.step('Created',async () => {
            await expect(page.getByText('Created')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Created');
            await expect(page.getByRole('gridcell', { name: 'May 16 (09:12)' }).first()).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('2025, May 16 (09:12)');
        });
        
        await allure.step('Updated',async () => {
            await expect(page.getByText('Updated')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Updated');
            await expect(page.getByRole('gridcell', { name: 'May 16 (09:12)' }).nth(1)).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('2025, May 16 (09:12)');
        });        
    }) 
})