require("dotenv").config()
import { test, expect } from '@playwright/test';
import { generateOTP } from '../lib/helpers/otp';


test('Login sequence', async ({ page }) => {
  
  await page.goto('https://devdashboard.deltaplan.pro/');
  await expect(page.getByRole('textbox', { name: 'E-mail address' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
  
  //log in with wrong credentials
  await page.getByRole('textbox', { name: 'E-mail address' }).fill('asdf@sdfa');
  await page.getByRole('textbox', { name: 'Password' }).fill("password");
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByText('Wrong credentials')).toBeVisible();
  
  //grab credentials
  const username = String(process.env.PLAYWRIGHT_WORKER_USERNAME);
  const password = String(process.env.PLAYWRIGHT_WORKER_PASSWORD);
  const otpKey = String(process.env.OTP_KEY);
  await expect(username).not.toBe("undefined")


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

  //must log out or the user will get blocked.
  await page.locator('div').filter({ hasText: /^QA robouserEdit profileLog out$/ }).locator('i').click();
  await page.getByRole('link', { name: 'Log out' }).click();
  await expect(page.getByText('QA robouser')).not.toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible(); 
});