

import { test as setup, expect } from '@playwright/test';
import path from 'path';
import { generateOTP } from '../../../lib/helpers/otp';
require('dotenv').config()

const authFile = path.join(__dirname, '../../../playwright/.auth/admin.json');
setup.use({storageState:authFile})
setup('authenticate', async ({ page }) => {
    const http_popup_username =     String(process.env.HTTP_POPUP_USERNAME);
    const http_popup_password =     String(process.env.HTTP_POPUP_PASSWORD);
    const dashboard_username =      String(process.env.ADMIN_DASHBOARD_USERNAME);
    const dashboard_password =      String(process.env.ADMIN_DASHBOARD_PASSWORD);
    const otpKey =                  String(process.env.ADIMN_OTP_KEY);

    //go through the popup 
    //Have I no way of detecting an Http popup? Is there any harm in overwriting the context headers or adding new ones? We will find out soon.
    const context = await page.context()
    const buffer = Buffer.from(http_popup_username+':'+http_popup_password)
    const authHeader = 'Basic '+ buffer.toString('base64');
    context.setExtraHTTPHeaders({
        Authorization : authHeader
    })

    await page.goto('https://devploua.deltaplan.pro/');

    // locator('mat-card-title')
    // getByRole('textbox', { name: 'Email' })
    // locator('div').filter({ hasText: 'Email' }).first()
    // const isLoggedOut = await page.getByRole('textbox', { name: 'Password' }).isVisible()
    const isLoggedOut = await page.getByRole('button', { name: 'Login' }).isVisible()
    if (!isLoggedOut) {
        //so we are logged in
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        //multiple authorization attempts will get an account blocked. 
        //For that reason we authorize only when logged out automatically. 
        setup.skip();
    }
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    //authorization
    await page.getByRole('textbox', { name: 'Email' }).fill(dashboard_username);
    await page.getByRole('textbox', { name: 'Password' }).fill(dashboard_password);
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByText('Google Authenticator Code').click();
    const otpCode = generateOTP(otpKey);
    await page.getByRole('textbox', { name: 'Google Authenticator Code' }).fill(String(otpCode));
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();

    await page.context().storageState({ path: authFile });
    
});