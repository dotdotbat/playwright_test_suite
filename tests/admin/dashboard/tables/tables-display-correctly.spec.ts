import test, { expect } from 'playwright/test';
import { expect_table_has_at_least_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
import * as allure from "allure-js-commons";


const errorMessage = "We encountered an error while loading data. Please try again shortly. If the problem persists, right-click the table header and select 'Reset' to attempt recovery."



test.describe("table of", () => {

    [
        {
            tableTitle: 'Merchants',
            filterURL: "/table/merchant?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=QA%20robomerchant",
            table_width_in_scrolls: 2,
        },
        {
            tableTitle: 'Shops',
            filterURL: "/table/shop?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=Qa%20roboshop",
            table_width_in_scrolls: 2,
        },
        {
            tableTitle: 'Roles',
            filterURL: "/table/role?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=Robot",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Basic fees',
            filterURL: "/table/fee/basic?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=8898a76a-710a-4f78-99ac-ee524da985a5",
            table_width_in_scrolls: 2,
        },
        {
            tableTitle: 'invoces',
            filterURL: "/table/incoming_payment_invoice?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=e3b91290-a769-414b-a288-c481031c281e",
            table_width_in_scrolls: 4,
        },
        {
            tableTitle: 'links',
            filterURL: "/table/incoming_payment_link?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=QA%20robopayment%20link",
            table_width_in_scrolls: 2,
        },
        {
            tableTitle: 'locks',
            filterURL: "/table/incoming_payment_lock?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=b77638c3-5893-45cc-a627-21af33cb1649",
            table_width_in_scrolls: 2,
        },
        {
            tableTitle: 'Admin Rights',
            filterURL: "/table/admin_privileges_list?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=admin_privileges_list",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Admins',
            filterURL: "/table/admin?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=contains&filterModel%5Btitle%5D%5Bfilter%5D=QA%20roboadmin",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Alerts',
            filterURL: "/table/alert?page=1&pageSize=25&filterModel%5Bid%5D%5BfilterType%5D=number&filterModel%5Bid%5D%5Btype%5D=equals&filterModel%5Bid%5D%5Bfilter%5D=297",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Users',
            filterURL: "/table/user?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=equals&filterModel%5Buuid%5D%5Bfilter%5D=4969c8af-0e8d-49b7-a39f-acd1230a0387",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'User rights',
            filterURL: "/table/user_privileges_list?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=Robot%20Rights",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Individual fees table shows basic fees',
            filterURL: "/table/fee?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=8898a76a-710a-4f78-99ac-ee524da985a5",
            table_width_in_scrolls: 2,
        },
        {
            tableTitle: 'Individual fees table shows individual fee',
            filterURL: "/table/fee?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=cdbc6530-bd12-437a-abca-37217f3a72fd",
            table_width_in_scrolls: 2,
        },
        {
            tableTitle: 'Outgoing payments',
            filterURL: "/table/outgoing_payment?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=73d3a550-879b-4458-b250-af1591829bce",
            table_width_in_scrolls: 4,
        },
        {
            tableTitle: 'Transactions', is_slow_loading_table : true,
            filterURL: "/table/transaction?page=1&pageSize=25&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=equals&filterModel%5Buuid%5D%5Bfilter%5D=a2e586f1-9185-48eb-8ead-d05a7dd97bec",
            table_width_in_scrolls: 2,
        },
        {
            tableTitle: 'FAQ',
            filterURL: "/table/faq?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=What%20is%20DeltaPlan%3F",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Blockchain',
            filterURL: "/table/blockchain?page=1&pageSize=25&filterModel%5Bid%5D%5BfilterType%5D=number&filterModel%5Bid%5D%5Btype%5D=equals&filterModel%5Bid%5D%5Bfilter%5D=8",
            table_width_in_scrolls: 2,
        },
        {
            tableTitle: 'Currencies',
            filterURL: "/table/currency?page=1&pageSize=25&filterModel%5Biso%5D%5BfilterType%5D=text&filterModel%5Biso%5D%5Btype%5D=equals&filterModel%5Biso%5D%5Bfilter%5D=USDT&sortModel%5B0%5D%5BcolId%5D=title&sortModel%5B0%5D%5Bsort%5D=desc",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Blockchain Currency Links',
            filterURL:"/table/blockchain_currency_link?page=1&pageSize=25&filterModel%5Bid%5D%5BfilterType%5D=number&filterModel%5Bid%5D%5Btype%5D=equals&filterModel%5Bid%5D%5Bfilter%5D=23",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Exchanges',
            filterURL: "/table/exchange?page=1&pageSize=25&filterModel%5Bid%5D%5BfilterType%5D=number&filterModel%5Bid%5D%5Btype%5D=equals&filterModel%5Bid%5D%5Bfilter%5D=1",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Wallets',
            filterURL: "/table/wallet?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=QA%20robowallet%20payout",
            table_width_in_scrolls: 2,
        },
        // {
        //     tableTitle: 'Wallet Balances', is_slow_loading_table : true, //so slow, I made an exception in the loop code
        //     filterURL: "/table/wallet_balance?pageSize=100&filterModel%5Buuid%5D%5BfilterType%5D=text&filterModel%5Buuid%5D%5Btype%5D=contains&filterModel%5Buuid%5D%5Bfilter%5D=a5a86923-d995-11ef-883f-be337fc2f577&filterModel%5Bis_actual%5D%5BfilterType%5D=number&filterModel%5Bis_actual%5D%5Btype%5D=equals&filterModel%5Bis_actual%5D%5Bfilter%5D=0",
        //     table_width_in_scrolls: 2,
        // },
        {
            tableTitle: 'Countries',
            filterURL: "/table/country?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=United%20States",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Authorization', is_slow_loading_table : true,
            filterURL: "/table/authorization?page=1&pageSize=25&filterModel%5Bid%5D%5BfilterType%5D=number&filterModel%5Bid%5D%5Btype%5D=equals&filterModel%5Bid%5D%5Bfilter%5D=1358",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Logs',
            filterURL: "/table/log?page=1&pageSize=25&filterModel%5Bid%5D%5BfilterType%5D=number&filterModel%5Bid%5D%5Btype%5D=equals&filterModel%5Bid%5D%5Bfilter%5D=109805",
            table_width_in_scrolls: 1,
        },
        {
            tableTitle: 'Outgoing Registeries',
            filterURL: "/table/outgoing_registry?page=1&pageSize=25&filterModel%5Btitle%5D%5BfilterType%5D=text&filterModel%5Btitle%5D%5Btype%5D=equals&filterModel%5Btitle%5D%5Bfilter%5D=QA%20Roboregistery&sortModel%5B0%5D%5BcolId%5D=title&sortModel%5B0%5D%5Bsort%5D=desc",
            table_width_in_scrolls: 1,
        },
    ].forEach(({ tableTitle, filterURL, table_width_in_scrolls, is_slow_loading_table = false }) => {
        test(`${tableTitle} table opens without issue`, async ({page})=>{
            const unfilteredUrl = filterURL.split("?")[0]
            await test.step('open table page', async () => {
                await page.goto(unfilteredUrl);
            });
            const expectationPromise =  expect(page.getByText("error").first()).toBeVisible(); 
            await expect_table_has_at_least_n_data_entries(3, page)
            await expect(expectationPromise).rejects.toThrow();
        });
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
            test.setTimeout(3 * timeout)
            for (let i = 0; i < table_width_in_scrolls; i++) {
                const ariaSnapshotPath = `${tableTitle}/${i}.aria.yml`;
                await expect(page.locator('ag-grid-angular')).toMatchAriaSnapshot({ name: ariaSnapshotPath , timeout:timeout});
                await scroll_to_reveal_rest_of_the_table(page);
            }
        });
    });
});
