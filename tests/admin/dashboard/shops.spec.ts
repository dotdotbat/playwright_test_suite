import { test, expect } from '@playwright/test';
require("dotenv").config()
import * as allure from "allure-js-commons";
import { Status } from "allure-js-commons";

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/');
    await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Shops' })).toBeVisible();
    await page.getByRole('link', { name: 'Shops' }).click();
    await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/shop')
}) ;

test.describe("Shops table", ()=>{
    test('Has all columns', async ({ page }) => {
        await allure.step('wait for the table to load',async () => {
            await page.waitForLoadState('domcontentloaded')
            await expect(page.getByRole('row', { name: 'Loading' })).not.toBeVisible();
        });
        
        await allure.step('filter to QA roboshop',async ()=>{
            await page.locator('div:nth-child(2) > .ag-header-cell-comp-wrapper > .ag-cell-label-container > span:nth-child(2) > .ag-icon').click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('QA robo');
            await expect(page.getByRole('link', { name: '3f7f...0bdd' })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'QA roboshop' })).toBeVisible();
            await page.getByRole('grid').locator('div').filter({ hasText: '3f7f...0bdd QA roboshopshop' }).nth(2).click();
        });

        await allure.step('UUID',async () => {
            await expect(page.getByText('UUID')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('UUID');
            await expect(page.getByRole('link', { name: '3f7f...0bdd' })).toBeVisible();
        });

        await allure.step('Title',async () => {
            await expect(page.getByText('Title', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'QA roboshop' })).toBeVisible();
        });

        await allure.step('Description',async () => {
            await expect(page.getByText('Description')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'shop used for automated' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('shop used for automated testing by the server at https://v2202505271859338500.powersrv.de/');
        });

        await allure.step('Merchant',async () => {
            await expect(page.getByText('Merchant', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'QA robomerchant' })).toBeVisible();
        });
        
        await allure.step('Moderation',async () => {
            await expect(page.getByText('Moderation')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'not_needed' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('not_needed');
        });


        await allure.step('URL',async () => {
            await expect(page.getByText('URL', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'https://v2202505271859338500.powersrv.de/', exact: true })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('https://v2202505271859338500.powersrv.de/');
        });

        await allure.step('scroll the fake scroll table',async () => {
            await page.mouse.wheel(1000,0)//its a fake scroll table, the other columns don't exist until scrolled near the view
            await expect(page.getByText('Updated')).toBeVisible();
        });

        await allure.step('Callback URL',async () => {
            await expect(page.getByText('Callback URL')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('https://v2202505271859338500.powersrv.de/callback');
        });
            
        await allure.step('Success URL',async () => {
            await expect(page.getByText('Success URL')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('https://v2202505271859338500.powersrv.de/success');
        });

        await allure.step('Fail URL',async () => {
            await expect(page.getByText('Fail URL')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('https://v2202505271859338500.powersrv.de/fail');
        });

        await allure.step('Active',async () => {
            await expect(page.getByText('Active')).toBeVisible();
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell' })).toBeChecked();
        });

        await allure.step('Info',async () => {
            await expect(page.getByText('Info')).toBeVisible();
        });

        await allure.step('Created',async () => {
            await expect(page.getByText('Created')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('2025, May 16 (09:15)');
        });

        await allure.step('Updated',async () => {
            await expect(page.getByText('Updated')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('2025, May 16 (09:15)');
        });

        await allure.step('Export button',async () => {
            await expect(page.getByRole('button', { name: 'Export' })).toBeVisible();
        });

        await allure.step('Create button',async () => {
            await expect(page.getByRole('button', { name: 'Create' })).toBeVisible();
        });
      
    }) 
})