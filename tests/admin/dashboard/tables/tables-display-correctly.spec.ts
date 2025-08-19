import test, { expect } from 'playwright/test';
import { scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
import * as allure from "allure-js-commons";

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
        {
            tableTitle: 'Users',
            filterURL: "https://devploua.deltaplan.pro/table/user?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=equals&filterModel%5Buuid%5D%5Bfilter%5D=4969c8af-0e8d-49b7-a39f-acd1230a0387",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'User rights',
            filterURL: "https://devploua.deltaplan.pro/table/user_privileges_list?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=Robot%20Rights",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Individual fees table shows basic fees',
            filterURL: "https://devploua.deltaplan.pro/table/fee?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=8898a76a-710a-4f78-99ac-ee524da985a5",
            table_width_in_scrolls: 2,
        },
        {
            tableTitle: 'Individual fees table shows individual fee',
            filterURL: "https://devploua.deltaplan.pro/table/fee?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=cdbc6530-bd12-437a-abca-37217f3a72fd",
            table_width_in_scrolls: 2,
        },
        {
            tableTitle: 'Outgoing payments',
            filterURL: "https://devploua.deltaplan.pro/table/outgoing_payment?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=73d3a550-879b-4458-b250-af1591829bce",
            table_width_in_scrolls: 4,
        },
        {
            tableTitle: 'Transactions', is_slow_loading_table : true,
            filterURL: "https://devploua.deltaplan.pro/table/transaction?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=equals&filterModel%5Buuid%5D%5Bfilter%5D=a2e586f1-9185-48eb-8ead-d05a7dd97bec",
            table_width_in_scrolls: 2,
        },
        {
            tableTitle: 'FAQ',
            filterURL: "https://devploua.deltaplan.pro/table/faq?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=What%20is%20DeltaPlan%3F",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Blockchain',
            filterURL: "https://devploua.deltaplan.pro/table/blockchain?page=1&pageSize=25&filterModel%5Bid%5D%5BfilterType%5D=number&filterModel%5Bid%5D%5Btype%5D=equals&filterModel%5Bid%5D%5Bfilter%5D=8",
            table_width_in_scrolls: 2,
        },
        {
            tableTitle: 'Currencies',
            filterURL: "https://devploua.deltaplan.pro/table/currency?page=1&pageSize=25&filterModel%5Biso%5D%5BfilterType%5D=text&filterModel%5Biso%5D%5Btype%5D=equals&filterModel%5Biso%5D%5Bfilter%5D=USDT&sortModel%5B0%5D%5BcolId%5D=title&sortModel%5B0%5D%5Bsort%5D=desc",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Blockchain Currency Links',
            filterURL:"https://devploua.deltaplan.pro/table/blockchain_currency_link?page=1&pageSize=25&filterModel%5Bid%5D%5BfilterType%5D=number&filterModel%5Bid%5D%5Btype%5D=equals&filterModel%5Bid%5D%5Bfilter%5D=23",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Exchanges',
            filterURL: "https://devploua.deltaplan.pro/table/exchange?page=1&pageSize=25&filterModel%5Bid%5D%5BfilterType%5D=number&filterModel%5Bid%5D%5Btype%5D=equals&filterModel%5Bid%5D%5Bfilter%5D=1",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Wallets',
            filterURL: "https://devploua.deltaplan.pro/table/wallet?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=QA%20robowallet%20payout",
            table_width_in_scrolls: 2,
        },
        {
            tableTitle: 'Wallet Balances', is_slow_loading_table : true, //so slow, I made an exception in the loop code
            filterURL: "https://devploua.deltaplan.pro/table/wallet_balance?pageSize=100&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=a5a86923-d995-11ef-883f-be337fc2f577&filterModel%5Bis_actual%5D%5BfilterType%5D=number&filterModel%5Bis_actual%5D%5Btype%5D=equals&filterModel%5Bis_actual%5D%5Bfilter%5D=0",
            table_width_in_scrolls: 2,
        },
        {
            tableTitle: 'Countries',
            filterURL: "https://devploua.deltaplan.pro/table/country?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=United%20States",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Authorization', is_slow_loading_table : true,
            filterURL: "https://devploua.deltaplan.pro/table/authorization?page=1&pageSize=25&filterModel%5Bid%5D%5BfilterType%5D=number&filterModel%5Bid%5D%5Btype%5D=equals&filterModel%5Bid%5D%5Bfilter%5D=1358",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Logs',
            filterURL: "https://devploua.deltaplan.pro/table/log?page=1&pageSize=25&filterModel%5Bid%5D%5BfilterType%5D=number&filterModel%5Bid%5D%5Btype%5D=equals&filterModel%5Bid%5D%5Bfilter%5D=109805",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Outgoing Registeries',
            filterURL: "https://devploua.deltaplan.pro/table/outgoing_registry?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=QA%20Roboregistery&sortModel%5B0%5D%5BcolId%5D=title&sortModel%5B0%5D%5Bsort%5D=desc",
            table_width_in_scrolls: 1,
        },
    ].forEach(({ tableTitle, filterURL, table_width_in_scrolls, is_slow_loading_table = false }) => {

        test(`${tableTitle} table values are displayed as expected`, async ({ page }) => {
            // allure.parameter("Table Title", tableTitle);
            
            if(is_slow_loading_table){
                test.slow();
            }
            await test.step('filter entry with known values', async () => {
                await page.goto(filterURL);
            });
            const table_loading_timeout = 8000;
            const slow_loading_table_timeout = 20000;
            let timeout = is_slow_loading_table ? slow_loading_table_timeout : table_loading_timeout;
            if(tableTitle == "Wallet Balances"){
                timeout = 60000;
                allure.issue("https://trello.com/c/stIIKUbH","фильтрация по uuid для wallet balances fees и некоторых других таблиц" )
            }
            for (let i = 0; i < table_width_in_scrolls; i++) {
                const ariaSnapshotPath = `${tableTitle}/${i}.aria.yml`;
                await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot({ name: ariaSnapshotPath , timeout:timeout});
                await scroll_to_reveal_rest_of_the_table(page);
            }
        });
    });
});
