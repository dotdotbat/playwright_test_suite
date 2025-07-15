import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://devdashboard.deltaplan.pro/');
});

test.describe("Navigation", () => {
  
  test('Home Page Navigation', async ({ page }) => {
    await expect(page.getByRole('link', { name: ' Sending funds' })).toBeVisible();
    await expect(page.locator('body')).toContainText('Balances');
  });

  test('Dashboard Page', async ({ page }) => {
    await page.getByRole('link', { name: 'Dashboard' }).click();
    await expect(page.locator('body')).toContainText('Balances');
  });

  test('Balances Page', async ({ page }) => {
    test.slow()
    await page.getByRole('link', { name: 'Balances' }).nth(1).click();
    
    await expect(page.getByRole('heading', { name: 'Balances' })).toBeVisible();
    await expect(page.getByRole('link', { name: ' Export to CSV' })).toBeVisible();
  });

  test('Top Up Balance', async ({ page }) => {
    await page.getByRole('link', { name: ' Top up balance' }).click();
    await expect(page.getByRole('heading')).toContainText('Top up balance');
    await expect(page.getByRole('button', { name: 'Top up' })).toBeVisible();
  });

  test('Transactions Page', async ({ page }) => {
    await page.getByRole('link', { name: 'Transactions' }).nth(1).click();
    await expect(page.getByRole('heading')).toContainText('Transactions of merchant');
    await expect(page.locator('thead')).toContainText('UUID');
    await expect(page.locator('thead')).toContainText('Shop');
    await expect(page.locator('thead')).toContainText('Type');
    await expect(page.locator('thead')).toContainText('Related');
    await expect(page.locator('thead')).toContainText('Wallet');
    await expect(page.locator('thead')).toContainText('Recipient');
  });

  test('Incoming Payments', async ({ page }) => {
    await page.getByRole('link', { name: 'Incoming payments' }).click();
    await expect(page.getByRole('heading')).toContainText('Incoming payments');
    await expect(page.locator('thead')).toContainText('Description');
  });

  test('Payment Links', async ({ page }) => {
    await page.getByRole('link', { name: 'Payment links' }).click();
    await expect(page.getByRole('heading')).toContainText('Payment links');
    await expect(page.getByRole('link', { name: ' New' })).toBeVisible();
  });

  test('Create New Payment Link', async ({ page }) => {
    await page.getByRole('link', { name: ' Create payment link' }).click();
    await expect(page.getByRole('heading')).toContainText('New payment link');
    await expect(page.getByRole('button')).toContainText('Save');
    await expect(page.locator('form')).toContainText('Cancel')
  });

  test('Outgoing Registries', async ({ page }) => {
    await page.getByRole('link', { name: 'Outgoing registries' }).click();
    await expect(page.getByRole('heading')).toContainText('Outgoing registries');
    await expect(page.getByText('Columns shownUUIDTitleShopPaymentsCreated')).toBeVisible();
  });

  test('Outgoing Payments', async ({ page }) => {
    await page.getByRole('link', { name: 'Outgoing payments' }).click();
    await expect(page.getByRole('heading')).toContainText('Outgoing payments');
    await expect(page.locator('body')).toContainText('Create payment');
  });

  test('Create Outgoing Payment - Single', async ({ page }) => {
    await page.getByRole('link', { name: ' Create payment', exact: true }).click();
    await expect(page.getByText('Single')).toBeVisible();
    await expect(page.getByRole('heading')).toContainText('Create outgoing payment');
    await expect(page.getByText('Single')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Registry' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Using API' })).toBeVisible();
    await expect(page.getByRole('button')).toContainText('Create payment');
  });


  test('Create Outgoing Payment - Registry', async ({ page }) => {
    await page.getByRole('link', { name: ' Create payment', exact: true }).click();
    await page.getByRole('link', { name: 'Registry' }).click();
    await expect(page.getByRole('button', { name: 'Upload' })).toBeVisible();
  });

  test('Create Outgoing Payment - API', async ({ page }) => {
    await page.getByRole('link', { name: ' Create payment', exact: true }).click();
    await page.getByRole('link', { name: 'Using API' }).click();
    await expect(page.locator('body')).toContainText('Use API Reference to learn how to create Outgoing Payments via API requests. All created payments will be displayed at Outgoing payments page.');
  });

  test('Withdrawals', async ({ page }) => {
    await page.getByRole('link', { name: 'Withdrawals', exact: true }).click();
    await expect(page.getByRole('heading')).toContainText('Withdrawals');
  });

  test('Create Withdrawal', async ({ page }) => {
    await page.getByRole('link', { name: 'Withdrawals', exact: true }).click();
    await page.getByRole('link', { name: ' Create withdrawal' }).click();

    await expect(page.getByRole('heading')).toContainText('Create withdrawal payment');
  });

  test('Users Page', async ({ page }) => {
    await page.getByRole('link', { name: 'Users' }).click();
    await expect(page.locator('tbody')).toContainText('QA robouser owner you');
  });

  test('Shops Page', async ({ page }) => {
    await page.getByRole('link', { name: 'Shops' }).click();
    await expect(page.locator('tbody')).toContainText('QA roboshop');
  });

  test('Wallets Page', async ({ page }) => {
    await page.getByRole('link', { name: 'Wallets' }).click();
    await expect(page.getByRole('link', { name: ' New' })).toBeVisible();
  });

  test('Payment Rates', async ({ page }) => {
    await page.getByRole('link', { name: 'Payment rates' }).click();
    await expect(page.locator('thead')).toContainText('Blockchain gas');
  });

  test('Exchange Rates', async ({ page }) => {
    await page.getByRole('link', { name: 'Exchange rates' }).click();
    await expect(page.locator('body')).toContainText('Exchange rates are for indicative purposes only.');
  });

  test('Help - FAQ', async ({ page }) => {
    await page.getByText('Help').click();
    await page.getByRole('link', { name: 'FAQ' }).click();
    await expect(page.getByRole('heading')).toContainText('Frequently Asked Questions');
  });

  test('Help - API Reference', async ({ page }) => {
    await page.getByText('Help').click();
    await page.getByRole('link', { name: 'API Reference' }).click();
    await expect(page.locator('body')).toContainText('Main URL:');

  });

  test('Help - Support', async ({ page }) => {
    await page.getByText('Help').click();
    await page.getByRole('link', { name: 'Support' }).click();
    await expect(page.locator('form')).toContainText('Issue type');
    await expect(page.getByRole('button', { name: 'Send inquiry' })).toBeVisible();
    await expect(page.locator('form')).toContainText('Description');
    await page.locator('form div').filter({ hasText: 'Issue typeOutgoing' }).getByRole('textbox').click();
    // await page.locator('form i').click();
    await expect(page.locator('div').filter({ hasText: /^Technical issue$/ })).toBeVisible();
    await expect(page.locator('div').filter({ hasText: /^Incoming payment$/ })).toBeVisible();
    await expect(page.locator('div').filter({ hasText: /^Incorrect balance$/ })).toBeVisible();
    await expect(page.locator('div').filter({ hasText: /^Other$/ })).toBeVisible();
  });

  test('DeltaPlan Logo', async ({ page }) => {
    await page.getByRole('link', { name: 'DeltaPlan' }).click();
    await expect(page.getByRole('link', { name: ' Receipts of funds' })).toBeVisible();
  });

})