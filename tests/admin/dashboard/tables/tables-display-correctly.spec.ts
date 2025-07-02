import test, { expect } from 'playwright/test';
import { scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';

test.describe("table of", () => {

    [
        {
            tableTitle: 'Merchants',
            filterURL: "https://devploua.deltaplan.pro/table/merchant?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=QA%20robomerchant",
            table_width_in_scrolls: 2,
        },
        {
            tableTitle: 'Shops',
            filterURL: "https://devploua.deltaplan.pro/table/shop?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=Qa%20roboshop",
            table_width_in_scrolls: 2,
        },
        {
            tableTitle: 'Roles',
            filterURL: "https://devploua.deltaplan.pro/table/role?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=Robot",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Basic fees',
            filterURL: "https://devploua.deltaplan.pro/table/fee/basic?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=8898a76a-710a-4f78-99ac-ee524da985a5",
            table_width_in_scrolls: 2,
        },
        {
            tableTitle: 'invoces',
            filterURL: "https://devploua.deltaplan.pro/table/incoming_payment_invoice?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=e3b91290-a769-414b-a288-c481031c281e",
            table_width_in_scrolls: 4,
        },
        {
            tableTitle: 'links',
            filterURL: "https://devploua.deltaplan.pro/table/incoming_payment_link?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=QA%20robopayment%20link",
            table_width_in_scrolls: 2,
        },
        {
            tableTitle: 'locks',
            filterURL: "https://devploua.deltaplan.pro/table/incoming_payment_lock?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=b77638c3-5893-45cc-a627-21af33cb1649",
            table_width_in_scrolls: 2,
        },
        {
            tableTitle: 'Admin Rights',
            filterURL: "https://devploua.deltaplan.pro/table/admin_privileges_list?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=admin_privileges_list",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Admins',
            filterURL: "https://devploua.deltaplan.pro/table/admin?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=contains&filterModel%5Btitle%5D%5Bfilter%5D=QA%20roboadmin",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Alerts',
            filterURL: "https://devploua.deltaplan.pro/table/alert?page=1&pageSize=25&filterModel%5Bid%5D%5BfilterType%5D=number&filterModel%5Bid%5D%5Btype%5D=equals&filterModel%5Bid%5D%5Bfilter%5D=297",
            table_width_in_scrolls: 1,
        },
        // {
        //     tableTitle: '',
        //     filterURL: "",
        //     table_width_in_scrolls: 1,
        // },
    ].forEach(({ tableTitle, filterURL, table_width_in_scrolls }) => {

        test(`${tableTitle} values`, async ({ page }) => {

            await test.step('filter entry with known values', async () => {
                await page.goto(filterURL);
            });

            for (let i = 0; i < table_width_in_scrolls; i++) {
                const ariaSnapshotPath = `${tableTitle}/${i}.aria.yml`;
                await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot({ name: ariaSnapshotPath })
                await scroll_to_reveal_rest_of_the_table(page);
            }
        });
    });
});
