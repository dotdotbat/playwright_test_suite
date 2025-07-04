import test, { expect } from 'playwright/test';
import { scroll_to_reveal_rest_of_the_table } from '../../../../../util-steps';

test.describe("Merchant table", () => {
  test('can be navigated to',{
    tag:"@smoke"
  }, async ({ page }) => {
    await page.goto('https://devploua.deltaplan.pro/');
    await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
    try {
      await expect(page.getByRole('link', { name: 'Merchants' })).toBeVisible();
    } catch {
      await page.getByText('chevron_right Merchants').click();
    }
    await page.getByRole('link', { name: 'Merchants' }).click();
    await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/merchant');
  });
});
