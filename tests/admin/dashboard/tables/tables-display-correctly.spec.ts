import test, { expect } from 'playwright/test';
import { scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';

test.describe("table", () => {

    [
        {
            tableTitle: 'Merchants', loadCheckValueName: 'UUID', loadCheckValue: "e0f6...9057",
            filterURL: "https://devploua.deltaplan.pro/table/merchant?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=QA%20robomerchant",
            table_width_in_scrolls: 2,
        },
    ].forEach(({ tableTitle, filterURL, loadCheckValueName, loadCheckValue, table_width_in_scrolls }) => {

        test(`${tableTitle} displays values correctly`, async ({ page }) => {

            await test.step('filter entry with known values', async () => {
                await page.goto(filterURL);
            });

            await test.step(loadCheckValueName, async () => {
                await expect(page.getByRole('grid')).toContainText(loadCheckValueName);
                await expect(page.getByRole('grid')).toContainText(loadCheckValue);
            });
            for (let i = 0; i < table_width_in_scrolls; i++) {
                const ariaSnapshotPath = `${tableTitle}/${i}.aria.yml`;
                await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot({ name: ariaSnapshotPath })
                await scroll_to_reveal_rest_of_the_table(page);
            }
        });
    });
});
