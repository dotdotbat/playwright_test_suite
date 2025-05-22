

import { test as setup, expect } from '@playwright/test';
import path from 'path';
import { generateOTP } from '../../../lib/helpers/otp';
require('dotenv').config()

const authFile = path.join(__dirname, '../../../playwright/.auth/user.json');
setup.use({storageState:authFile})

setup('authenticate', async ({ page }) => {
    await page.goto('https://devdashboard.deltaplan.pro/');

    const isLoggedOut = await page.getByRole('textbox', { name: 'Password' }).isVisible()
    if (!isLoggedOut) {
        //multiple autherization attempts will get an account blocked. 
        //For that reason we authorize only when logged out authomatically. 
        setup.skip();
    }

    await expect(page.getByRole('textbox', { name: 'E-mail address' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    //grab credentials
    const username = String(process.env.PLAYWRIGHT_WORKER_USERNAME);
    const password = String(process.env.PLAYWRIGHT_WORKER_PASSWORD);
    const otpKey = String(process.env.OTP_KEY);


    //log in
    await page.getByRole('textbox', { name: 'E-mail address' }).fill(username);
    await page.getByRole('textbox', { name: 'Password' }).fill(password);
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByRole('textbox', { name: 'Code from Google Authenticator' })).toBeVisible();
    const otpCode = generateOTP(otpKey);
    await page.getByRole('textbox', { name: 'Code from Google Authenticator' }).fill(String(otpCode));
    await page.getByRole('button', { name: 'Sign in' }).click();


    //check visibility of key features
    await expect(page.locator('div').filter({ hasText: /^Transactions$/ }).getByRole('link')).toBeVisible();
    await expect(page.getByRole('link', { name: 'DeltaPlan' })).toBeVisible();
    await expect(page.getByText('QA robouser')).toBeVisible();
    await expect(page.getByText('QA robomerchant')).toBeVisible();
    await expect(page.locator('div').filter({ hasText: /^Balances$/ }).getByRole('link')).toBeVisible();
    await expect(page.getByRole('link', { name: ' Receipts of funds' })).toBeVisible();
    await expect(page.getByRole('link', { name: ' Sending funds' })).toBeVisible();
    await expect(page.getByRole('link', { name: ' Withdrawals' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sign in' })).not.toBeVisible();

    // End of authentication steps. Store state for other tests to reuse.

    await page.context().storageState({ path: authFile });
});