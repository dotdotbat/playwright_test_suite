import {
  test, expect
} from '@playwright/test';

test('UI availability', async ({ page }) => {
  await page.goto('https://devzapada.deltaplan.pro/api-docs');
  await expect(page.getByRole('button', { name: 'Authorize' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'App' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Core API 1.0 OAS' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'transactions', exact: true })).toBeVisible();
});

test('API health', async ({page})=>{
  const response = await page.request.get("https://devzapada.deltaplan.pro/health");
  expect(response.ok()).toBeTruthy();
})


