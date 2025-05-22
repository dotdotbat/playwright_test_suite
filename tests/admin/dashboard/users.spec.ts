import { test, expect } from '@playwright/test';
require("dotenv").config()
import * as allure from "allure-js-commons";

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/');
    await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Users' })).toBeVisible();
    await page.getByRole('link', { name: 'Users' }).click();
    await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/user')
}) ;

test.describe("Users table", ()=>{
    test('Has all columns', async ({ page }) => {
        await allure.step('wait for the table to load',async () => {
            await page.waitForLoadState('domcontentloaded')
            await expect(page.getByRole('row', { name: 'Loading' })).not.toBeVisible();
        });
        
        await allure.step('',async () => {
            await page.locator('.ag-cell-label-container > span:nth-child(2) > .ag-icon').first().click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('4969c8af-0e8d-49b7-a39f-acd1230a0387');
            await page.getByRole('grid').locator('div').filter({ hasText: '4969...0387 QA robouserA user' }).nth(2).click();
        });

        await allure.step('UUID',async () => {
            await expect(page.getByText('UUID', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: '4969...0387' })).toBeVisible();
        });
        
        await allure.step('Title',async () => {
            await expect(page.getByText('Title')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'QA robouser' })).toBeVisible();
        });
        
        await allure.step('Description',async () => {
            await expect(page.getByText('Description')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'A user created for auto' })).toBeVisible();
        });
        
        await allure.step('Email',async () => {
            await expect(page.getByText('Email')).toBeVisible();
            await expect(page.getByRole('link', { name: 'dotdotbat+qarobouser0@gmail.' })).toBeVisible();
        });
        
        await allure.step('Merchant',async () => {
            await expect(page.getByText('Merchant', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'QA robomerchant' })).toBeVisible();
        });
        
        await allure.step('Role',async () => {
            await expect(page.getByText('Role', { exact: true })).toBeVisible();
            await expect(page.getByRole('link', { name: 'Owner' })).toBeVisible();
        });


        await allure.step('Scroll to reveal the rest of the table',async () => {
            await page.mouse.wheel(1000,0)//its a fake scroll table, the other columns don't exist until scrolled near the view
            await expect(page.getByText('Updated')).toBeVisible();
        });

        
        await allure.step('Active',async () => {
            await expect(page.getByText('Active')).toBeVisible();
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell' })).toBeChecked();
        });
        
        await allure.step('Info',async () => {
            await expect(page.getByText('Info')).toBeVisible();
        });
        
        await allure.step('Created',async () => {
            await expect(page.getByText('Created', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'May 16 (11:18)' })).toBeVisible();
        });
        
        await allure.step('Updated',async () => {
            await expect(page.getByText('Updated')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'May 16 (11:23)' })).toBeVisible();
        });
        
        await allure.step('Export button',async () => {
            await expect(page.getByRole('button', { name: 'Export' })).toBeVisible();
        });
        
        await allure.step('Create button',async () => {
            await expect(page.getByRole('button', { name: 'Create' })).toBeVisible();     
        });
    }) 
})