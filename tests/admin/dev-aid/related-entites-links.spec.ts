import { expect, test } from "@playwright/test";
import * as allure from "allure-js-commons";
import { adminDashboardURL } from "../../../playwright.config";

type LinkData = {
    expectedText: string;
    entry_count?: number;
};

type TestCase = {
    url: string;
    links: { [key: string]: LinkData };
};

const test_cases: { [key: string]: TestCase } = {
    merchant: {
        url: "/table/merchant/48b8c7c9-2dee-4b6d-96fa-ffb286e7d6b3",
        links: {
            'Alerts': { expectedText: 'Wallet moderation needed' },
            'Incoming Payment Invoices': { expectedText: 'Relatively large sum', entry_count: 5 },
            'Incoming Payment Links': { expectedText: 'Re link tive' },
            'Incoming Payment Locks': { expectedText: 'Ethereum', entry_count: 4 },
            'Outgoing Payments': { expectedText: 'Ethereum' },
            'Outgoing Registries': { expectedText: 'Relationship registery' },
            // 'Regulatory Reports': { expectedText: 'Regulatory reports are not implemented yet' },
            'Shops': { expectedText: 'Relations testing merchant' },
            'Transactions': { expectedText: 'Outgoing Payment' },
            'Users': { expectedText: 'Relativist user', entry_count: 2 },
            'Wallets': { expectedText: 'allert generating wallet', entry_count: 2 },
            'Balances': { expectedText: 'Ethereum', entry_count: 2 },
            'Fees': { expectedText: '12f49cf8-b' }
        }
    },
    shop: {
        url: "/table/shop/1e2f1c8e-ea20-40b5-a62d-e4fc8aa0eef5",
        links: {
            'Incoming Payment Invoices': { expectedText: 'Relatively large sum', entry_count: 5 },
            'Incoming Payment Links': { expectedText: 'Re link tive' },
            'Incoming Payment Locks': { expectedText: 'Ethereum', entry_count: 4 },
            'Outgoing Payments': { expectedText: 'Ethereum' },
            'Outgoing Registries': { expectedText: 'Relationship registery' },
            // 'Regulatory Reports': { expectedText: 'Regulatory reports are not implemented yet' },
            'Transactions': { expectedText: 'Outgoing Payment' },
            'Balances': { expectedText: 'Ethereum', entry_count: 2 },
            'Logs': { expectedText: 'read', entry_count: 5 },
            //'Alerts': { expectedText: 'did not manage to create an allert' },//so I will test it in a separate shop
        }
    },
    'shop with alert': {
        url: "https://dev2ploua.deltaplan.pro/table/shop/6b2038e5-a60a-11ef-883f-be337fc2f577",
        links: { "Alerts": { expectedText: "Top balance (Shop #1)", entry_count: 2 } }
    },
    user: {
        url: "/table/user/35a5eee4-4401-49e9-a8f8-2d3f7d3d3393",
        links: {
            'Logs': { expectedText: 'wallet', entry_count: 25 },
            'Authorizations': { expectedText: "2025" },
            // 'Alerts': { expectedText: 'did not manage to create an allert' },//so separate user for that
        }
    },
    'user with alert': {
        url: "https://dev2ploua.deltaplan.pro/table/user/89512fa3-c6ff-42c1-b84f-6c10b4a7f11b",
        links: { "Alerts": { expectedText: "Support Inquiry" } }
    },
    role: {
        url: "/table/role/37",
        links: { 'Users': { expectedText: "konovladov" } }
    },
    'basic fee': {
        url: "/table/fee/a5e424fc-0670-48c0-9d5a-44843fb2f80e",
        links: {
            'Incoming Payment Invoices': {
                expectedText: "Relatively large sum"
            }
        }
    },
    transaction: {
        url: "/table/transaction/b06f3a09-3b5f-11f0-91b8-be337fc2f577",
        links: {
            WalletTransactions: { expectedText: "Incoming Payment" }
        }
    },
    'withdrawal wallet transaction': {
        url: "/table/wallet_transaction/6fe6df8b-8443-11f0-8515-be337fc2f577",
        links: {
            "Outgoing Payments": { expectedText: "flowers shop" }
        }
    },
    "incoming payment wallet transaction": {
        url: "/table/wallet_transaction/b06f60da-3b5f-11f0-91b8-be337fc2f577",
        links: {
            "Incoming Payment Invoices": { expectedText: "Dear friend" }
        }
    },
    "incoming payment link": {
        url: "/table/incoming_payment_link/7f5576db-6f9d-11f0-9633-be337fc2f577",
        links: {
            "Incoming Payment Invoices": { expectedText: "Test for 839" }
        }
    },
    "incoming payment invoice": {
        url: "/table/incoming_payment_invoice/d21fb613-8442-11f0-8515-be337fc2f577",
        links: {
            "Incoming Payment Locks": { expectedText: "flowers shop" }
        }
    },
    "incoming payment lock": {
        url: "/table/incoming_payment_lock/d22a1dd7-8442-11f0-8515-be337fc2f577",
        links: {
            "Incoming Payment Invoices": { expectedText: "flowers shop" }
        }
    },
    "outgoing payment": {
        url: "/table/outgoing_payment/93722e77-2078-11f0-bf08-be337fc2f577",
        links: { alert: { expectedText: "Insufficient balance of shop" } }
    },
    "outgoing registery": {
        url: "/table/outgoing_registry/c4c811cd-7ce6-11f0-8515-be337fc2f577",
        links: {
            "Outgoing Payments": { entry_count: 9, expectedText: "Northern Store" }
        }
    },
    "blockchain": {
        url: "/table/blockchain/2",
        links: {
            balances: { expectedText: "Company test", entry_count: 76 },
            'Blockchain Currency Links': { expectedText: "TRX", entry_count: 2 },
            "Incoming Payment Invoices": { expectedText: "Incoming Payment", entry_count: 55 },
            "Incoming Payment Links": { expectedText: "XIKYDY", entry_count: 10 },
            "Incoming Payment Locks": { expectedText: "Incoming Payment", entry_count: 106 },
            "Outgoing Payments": { expectedText: "Withdrawal", entry_count: 93 },
            //regulatory reports are not implemented yet.
            Fees: { expectedText: "Tron", entry_count: 197 },//no page in basic or individual fees can show all the fees for the blockchain - this test will fail no matter what. 
            Transactions: { expectedText: "Tron", entry_count: 81 },
            Wallets: { expectedText: "Tron", entry_count: 18 },
            WalletTransactions: { expectedText: "Tron", entry_count: 27 }
        }
    },
    "currency": {
        url: "/table/currency/16",
        links: {
            balances: { expectedText: "TRX", entry_count: 29 },
            'Blockchain Currency Links': { expectedText: "TRX", entry_count: 2 },
            "Exchange Rates": { expectedText: "TRX", entry_count: -1 },
            "Incoming Payment Invoices": { expectedText: "Incoming Payment", entry_count: 25 },
            "Incoming Payment Links": { expectedText: "XIKYDY", entry_count: 7 },
            "Incoming Payment Locks": { expectedText: "Incoming Payment", entry_count: 45 },
            "Outgoing Payments": { expectedText: "Withdrawal", entry_count: 50 },
            //regulatory reports are not implemented yet.
            Fees: { expectedText: "Tron", entry_count: 102 },//no page in basic or individual fees can show all the fees for the blockchain - this test will fail no matter what. 
            Transactions: { expectedText: "Tron", entry_count: 39 },
            WalletTransactions: { expectedText: "Tron", entry_count: 15 }
        }
    },
    //internal transfers - couldn't find an alert about any of them. 
    //internal transfers > transactions - same thing, but with wallet transactions. Try creating one. 
    "wallet": {
        url: "https://dev2ploua.deltaplan.pro/table/wallet/8d41d5a5-7c69-11f0-8515-be337fc2f577",
        links: {
            "Incoming Payment Invoices": { expectedText: "Incoming Payment" },
            "Incoming Payment Locks": { expectedText: "Incoming Payment", entry_count: 2 },
            "Outgoing Payments": { expectedText: "Withdrawal", entry_count: 6 },
            "WalletTransactions": { expectedText: "Polygon", entry_count: 7 },
            "Alerts": { expectedText: "Wallet moderation needed" }
        }
    },
    "country": {
        url: "https://dev2ploua.deltaplan.pro/table/country/95",
        links: {
            "Merchants": { expectedText: "QA robomerchant" }
        }
    },
    "admin": {
        url: "https://dev2ploua.deltaplan.pro/table/admin/53fb7cb4-a60a-11ef-883f-be337fc2f577",
        links: {
            "Logs": { expectedText: "auth", entry_count: 6 },
            "Authorizations": { expectedText: "2024, Sep 16" }
        }
    }
};

test.describe('Entity card links checks', { tag: "@dev-aid" }, () => {
    Object.entries(test_cases).forEach(([entityType, entityData]) => {
        const { url: prepated_entity_url, links } = entityData;
        test.describe(`${entityType} card's links lead to filtered tables`, () => {
            Object.entries(links).forEach(([linkTitle, linkData]) => {
                const { expectedText, entry_count = 1 } = linkData;
                test(`${linkTitle} link from ${entityType}'s card will lead to filtered tables`, async ({ page }) => {
                    await allure.parameter('Entity type', entityType);
                    await allure.parameter('link', linkTitle);
                    let exec_report = "";
                    await test.step(`open prepared ${entityType}'s card`, async () => {
                        await page.goto(prepated_entity_url);
                        exec_report += `opened ${entityType} card at ${adminDashboardURL + prepated_entity_url}\n`
                    });
                    if (entry_count >= 0) {
                        await test.step(`item count displayed somewhere in the card`, async () => {

                            const itemCount = `${entry_count} items`
                            const failCondition = exec_report + `expected to find at least one "${itemCount}" note in the card, as this is the number of related entities counted during the creation of this test. `;
                            await expect.soft(page.getByText(itemCount).first(), { message: failCondition }).toBeVisible()
                        });
                    }
                    let recieved_url: string = '';
                    await test.step('find the link and click it', async () => {
                        const linkLocator = page.getByRole('cell', { name: linkTitle, exact: true}).getByRole('link');
                        const failCondition = `The link titled '${linkTitle}' was not visible on the ${entityType} card.`;
                        await expect(linkLocator, failCondition).toBeVisible();
                        recieved_url = String(await linkLocator.getAttribute('href'));
                        exec_report += `followed the ${linkTitle} link which lead to ${recieved_url}\n`
                        await linkLocator.click();
                    });
                    expect(recieved_url, { message: exec_report }).toBeTruthy();
                    await test.step('url miss check', async () => {
                        await test.step('are we on home page?', async () => {
                            const failCondition = `After clicking the '${linkTitle}' link, on ${entityType}s card, the user was sent to the Home Page.`;
                            await expect(page.getByRole('heading', { name: 'Home page' }), exec_report + failCondition).not.toBeVisible();
                        });
                        await test.step(`or maybe still in the ${entityType} card`, async () => {
                            const failCondition = `After clicking the '${linkTitle}' link, on ${entityType}s card, the user was incorrectly still on the ${entityType} card.`;
                            await expect(page.locator('mat-card-header').first(), { message: exec_report + failCondition }).not.toBeVisible();
                        });
                    });
                    await test.step('check expected text in the grid', async () => {
                        const failCondition = `Have not found the expected entry on page after clicking the '${linkTitle}' link on ${entityType}s card. Searching for this text in the grid: '${expectedText}'`;
                        await expect(page.getByRole('grid'), exec_report + failCondition).toContainText(String(expectedText));
                    });

                    if (linkTitle != "Fees" && entry_count >= 0) {
                        await test.step('assert a limited amount of rows', async () => {
                            const onPageCount = entry_count > 25 ? 25 : entry_count;
                            const expected_pagination_text = `Page Size: 25 1 to ${onPageCount} of ${entry_count}`;
                            const failCondition = `expected "${expected_pagination_text}" on page with '${linkTitle}' filtered by ${entityType}`;
                            await expect(page.getByText(expected_pagination_text), exec_report + failCondition).toBeVisible();
                        });
                    }
                });
            });
        });
    });
});