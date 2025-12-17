import {
  test, expect
} from '@playwright/test';

test('UI availability', async ({ page }) => {
  await page.goto('https://devmainzapada.deltaplan.pro/api-docs');
  await expect(page.getByRole('button', { name: 'Authorize' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'App' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Core API 1.0 OAS' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'transactions', exact: true })).toBeVisible();
});

test('root', async ({request})=>{
  const response = await request.get("/");
  expect(response.ok()).toBeTruthy();
})

test('API health', async ({request})=>{
  const response = await request.get("https://devmainzapada.deltaplan.pro/health");
  expect(response.ok()).toBeTruthy();
})
