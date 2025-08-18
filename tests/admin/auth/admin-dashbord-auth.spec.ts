import test, { test as setup, expect } from '@playwright/test';
import path from 'path';
import { generateOTP } from '../../../lib/helpers/otp';
import dotenv from 'dotenv';
dotenv.config();
const __dirname = import.meta.dirname;
const authFile = path.join(__dirname, '../../../playwright/.auth/admin.json');
setup.use({ storageState: authFile })
test.describe(`admin setup`, () => {
    test.describe.configure({
        retries:5,
    })
    setup('authenticate', async ({ page }) => {
        const dashboard_username = String(process.env.ADMIN_DASHBOARD_USERNAME);
        const dashboard_password = String(process.env.ADMIN_DASHBOARD_PASSWORD);
        const otpKey = String(process.env.ADIMN_OTP_KEY);

        await setup.step('Enter page', async () => {
            await page.goto('https://devploua.deltaplan.pro/');
            await page.waitForLoadState('domcontentloaded');
        });

        try {
            //can we see the main page as if we are logged in?
            await setup.step('Auth status check', async () => {
                await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible({ timeout: 8000 })
            });
        } catch {
            setup.setTimeout(90000);
            await setup.step('Logged out status confirmation', async () => {
                await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
            });

            await setup.step('authorization', async () => {
                await page.getByRole('textbox', { name: 'Email' }).fill(dashboard_username);
                await page.getByRole('textbox', { name: 'Password' }).fill(dashboard_password);
                await page.getByRole('button', { name: 'Login' }).click();
                await page.getByText('Google Authenticator Code').click();
                const otpCode = generateOTP(otpKey);
                await page.getByRole('textbox', { name: 'Google Authenticator Code' }).pressSequentially(String(otpCode));
                await page.getByRole('button', { name: 'Submit' }).click();
            });
        }
        await setup.step('login status confirmation', async () => {
            await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible({ timeout: 10000 });
        });

        await setup.step('Ensure +0 timezone', async () => {
            await page.getByRole('button', { name: ':' }).click();
            await page.getByRole('menuitem', { name: '+00:00' }).click();
        });

        await setup.step('Save cookies', async () => {
            await page.context().storageState({ path: authFile });
        });
    });
});