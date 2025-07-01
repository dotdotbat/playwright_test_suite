import test, { expect } from 'playwright/test';
import { scroll_to_reveal_rest_of_the_table } from '../../../../../util-steps';

test.describe("Merchant table", () => {
  test('can be navigated to', async ({ page }) => {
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

  test.skip('Has all columns', async ({ page }) => {
    await test.step('filter to QA robomerchant', async () => {
      await page.goto("https://devploua.deltaplan.pro/table/merchant?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=QA%20robomerchant");
    });


    await test.step('UUID', async () => {
      await expect(page.getByText('UUID')).toBeVisible();
      await expect(page.getByRole('grid')).toContainText('UUID');
      await expect(page.locator('app-link-cell-renderer')).toContainText('e0f6...9057');
      await expect(page.getByRole('link', { name: 'e0f6...9057' })).toBeVisible();
    });

    await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot(`
          - text: 1 to 1 of 1. Page 1 of 1
          - grid:
            - rowgroup:
              - row
              - row "UUID Title Description Country Address Reg. Number TAX ID Manager Law Type":
                - columnheader "UUID"
                - columnheader "Title"
                - columnheader "Description"
                - columnheader "Country"
                - columnheader "Address"
                - columnheader "Reg. Number"
                - columnheader "TAX ID"
                - columnheader "Manager"
                - columnheader "Law Type"
            - rowgroup:
              - row /e0f6\\.\\.\\.\\d+ QA robomerchant The merchant used by the automated QA server at https:\\/\\/v2202505271859338500\\.powersrv\\.de\\/ Israel Cloud 0 1 Daniel Full/:
                - gridcell /e0f6\\.\\.\\.\\d+/:
                  - link /e0f6\\.\\.\\.\\d+/:
                    - /url: https://devploua.deltaplan.pro/table/merchant/e0f63f86-c399-4d6a-8506-e0bfec7b9057
                - gridcell "QA robomerchant"
                - gridcell "The merchant used by the automated QA server at https://v2202505271859338500.powersrv.de/"
                - gridcell "Israel"
                - gridcell "Cloud"
                - gridcell "0"
                - gridcell "1"
                - gridcell "Daniel"
                - gridcell "Full"
            - rowgroup
            - rowgroup
            - rowgroup
          - status
          - status
          - status
          - text: "Page Size:"
          - combobox "Page Size"
          - text: 1 to 1 of 1
          - button "First Page" [disabled]
          - button "Previous Page" [disabled]
          - text: Page 1 of 1
          - button "Next Page" [disabled]
          - button "Last Page" [disabled]
        `);

    await scroll_to_reveal_rest_of_the_table(page);

    await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot(`
          - text: 1 to 1 of 1. Page 1 of 1
          - grid:
            - rowgroup:
              - row "Info":
                - columnheader "Info"
              - row "Country Address Reg. Number TAX ID Manager Law Type Own Wallet Active Created Updated":
                - columnheader "Country"
                - columnheader "Address"
                - columnheader "Reg. Number"
                - columnheader "TAX ID"
                - columnheader "Manager"
                - columnheader "Law Type"
                - columnheader "Own Wallet"
                - columnheader "Active"
                - columnheader "Created"
                - columnheader "Updated"
            - rowgroup:
              - row /Israel Cloud 0 1 Daniel Full Press SPACE to toggle cell value \\(unchecked\\) Press SPACE to toggle cell value \\(checked\\) \\d+, May \\d+ \\(\\d+:\\d+\\) \\d+, Jun \\d+ \\(\\d+:\\d+\\)/:
                - gridcell "Israel"
                - gridcell "Cloud"
                - gridcell "0"
                - gridcell "1"
                - gridcell "Daniel"
                - gridcell "Full"
                - gridcell "Press SPACE to toggle cell value (unchecked)":
                  - checkbox "Press SPACE to toggle cell value (unchecked)"
                - gridcell "Press SPACE to toggle cell value (checked)":
                  - checkbox "Press SPACE to toggle cell value (checked)" [checked]
                - gridcell /\\d+, May \\d+ \\(\\d+:\\d+\\)/
                - gridcell /\\d+, Jun \\d+ \\(\\d+:\\d+\\)/
            - rowgroup
            - rowgroup
            - rowgroup
          - status
          - status
          - status
          - text: "Page Size:"
          - combobox "Page Size"
          - text: 1 to 1 of 1
          - button "First Page" [disabled]
          - button "Previous Page" [disabled]
          - text: Page 1 of 1
          - button "Next Page" [disabled]
          - button "Last Page" [disabled]
        `);
  });
});
