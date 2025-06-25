import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries } from '../../../../util-steps';
import * as allure from "allure-js-commons";
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/exchange');
});

test.describe("Exchanges table", () => {
    test('can be navigated to', async ({ page }) => {
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Exchanges' })).toBeVisible();
        }
        catch{
            await page.getByText('chevron_right System Settings').click();
        }
        await page.getByRole('link', { name: 'Exchanges' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/exchange')
    });

    test('Has all columns', async ({ page }) => {
        await test.step('Filter rows to entry with known values', async () => {
            await expect_table_has_at_least_n_data_entries(2, page, 1)

            await page.locator('span:nth-child(2) > .ag-icon').first().click();
            await page.getByRole('spinbutton', { name: 'Filter Value' }).fill('1');

            await page.locator('.ag-status-bar').click();
            await expect_table_has_exactly_n_data_entries(1, page, 1);
        });

        await test.step('Number', async () => {
            await expect(page.getByText('#', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: '1' })).toBeVisible();
        });

        await test.step('Currency', async () => {
            await expect(page.getByText('Currency', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'ETH' })).toBeVisible();
        });

        await test.step('Main Currency', async () => {
            await expect(page.getByText('Main Currency')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'USDT' })).toBeVisible();
        });

        await test.step('Sum 1', async () => {
            await expect(page.getByText('Sum 1')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: '2353.02' })).toBeVisible();
        });

        await test.step('Sum 2', async () => {
            await expect(page.getByText('Sum 2')).toBeVisible();
            await expect(page.getByRole('gridcell').filter({ hasText: /^$/ })).toBeVisible();
        });

        await test.step('Source', async () => {
            await expect(page.getByText('Source')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'binance' })).toBeVisible();
        });

        await test.step('Actual', async () => {
            await expect(page.getByText('Actual')).toBeVisible();
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell' })).toBeChecked();
        });

        // allure.issue("https://trello.com/c/WE1UTkJ0", 'The "Created" value depends on the OS time')
        await test.step('Created', async () => {
            await expect(page.getByText('Created')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'Sep 17 (20:16)' })).toBeVisible();
        });


    })
})