
import { test as setup, expect } from '@playwright/test';
import path from 'path';
import { generateOTP } from '../../../lib/helpers/otp';
import * as allure from "allure-js-commons";

require('dotenv').config()

const authFile = path.join(__dirname, '../../../playwright/.auth/user.json');
setup.use({storageState:authFile})

setup('authenticate', async ({ page }) => {
    await page.goto('https://devdashboard.deltaplan.pro/');
    try{
        await allure.step('check login status',async () => {
            await expect(page.locator('div').filter({ hasText: /^Balances$/ }).getByRole('link')).toBeVisible({timeout:10000})
        });
    }catch{
        await allure.step('Confirm log out status',async () => {
            await expect(page.getByRole('textbox', { name: 'E-mail address' })).toBeVisible();
            await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
        });
        
        //grab credentials
        const username = String(process.env.PLAYWRIGHT_WORKER_USERNAME);
        const password = String(process.env.PLAYWRIGHT_WORKER_PASSWORD);
        const otpKey = String(process.env.OTP_KEY);
        
        await allure.step('Authorization',async () => {
            await page.getByRole('textbox', { name: 'E-mail address' }).fill(username);
            await page.getByRole('textbox', { name: 'Password' }).fill(password);
            await page.getByRole('button', { name: 'Sign in' }).click();
            await expect(page.getByRole('textbox', { name: 'Code from Google Authenticator' })).toBeVisible();
            const otpCode = generateOTP(otpKey);
            await page.getByRole('textbox', { name: 'Code from Google Authenticator' }).fill(String(otpCode));
            await page.getByRole('button', { name: 'Sign in' }).click();
        });
    }
        

    await allure.step('confirm logged in status',async () => {
        await expect(page.getByText('QA robouser')).toBeVisible();
        await expect(page.getByText('QA robomerchant')).toBeVisible();
    });
        
    await allure.step('Store cookies',async () => {
        await page.context().storageState({ path: authFile });
    });
});