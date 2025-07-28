import { expect, test } from "@playwright/test";
import * as allure from "allure-js-commons";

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
        url: "https://devploua.deltaplan.pro/table/merchant/48b8c7c9-2dee-4b6d-96fa-ffb286e7d6b3",
        links: {
            'Alerts': { expectedText: 'Wallet moderation needed' },
            'Incoming Payment Invoices': { expectedText: 'Relatively large sum', entry_count:5 },
            'Incoming Payment Links': { expectedText: 'Re link tive' },
            'Incoming Payment Locks': { expectedText: 'Ethereum', entry_count:4 },
            'Outgoing Payments': { expectedText: 'Ethereum' },
            'Outgoing Registries': { expectedText: 'Relationship registery' },
            // 'Regulatory Reports': { expectedText: 'Regulatory reports are not implemented yet' },
            'Shops': { expectedText: 'Relations testing merchant' },
            'Transactions': { expectedText: 'Outgoing Payment' },
            'Users': { expectedText: 'Relativist user', entry_count: 2 },
            'Wallets': { expectedText: 'allert generating wallet', entry_count: 2 },
            'Balances': { expectedText: 'Ethereum', entry_count: 2 },
            'Fees': { expectedText: '12f4...98c9' }
        }
    },
    shop: {
        url: "https://devploua.deltaplan.pro/table/shop/1e2f1c8e-ea20-40b5-a62d-e4fc8aa0eef5",
        links: {
            'Incoming Payment Invoices': { expectedText: 'Relatively large sum',entry_count:5 },
            'Incoming Payment Links': { expectedText: 'Re link tive' },
            'Incoming Payment Locks': { expectedText: 'Ethereum', entry_count:4 },
            'Outgoing Payments': { expectedText: 'Ethereum' },
            'Outgoing Registries': { expectedText: 'Relationship registery' },
            // 'Regulatory Reports': { expectedText: 'Regulatory reports are not implemented yet' },
            'Transactions': { expectedText: 'Outgoing Payment' },
            'Balances': { expectedText: 'Ethereum', entry_count: 2 },
            'Logs': { expectedText: 'read', entry_count:5},
            //'Alerts': { expectedText: 'did not manage to create an allert' },
        }
    }
};

test.describe('Entity card links checks', {tag:"@dev-aid"}, () => {
    Object.entries(test_cases).forEach(([entityType, entityData]) => {
        const { url: prepated_entity_url, links } = entityData;
        test.describe(`${entityType} card's links lead to filtered tables`, () => {
            Object.entries(links).forEach(([linkTitle, linkData]) => {
                const { expectedText, entry_count = 1 } = linkData;
                test(`${linkTitle} link from ${entityType}'s card will lead to filtered tables`, async ({ page }) => {
                    await allure.parameter('Entity type', entityType);
                    await allure.parameter('link', linkTitle);
                    if(linkTitle == 'Outgoing Payments'){
                        allure.issue('https://trello.com/c/5kydHiK1')
                    }
                    await test.step(`open prepared ${entityType}'s card`, async () => {
                        await page.goto(prepated_entity_url);
                    });
                    let recieved_url:string = '';
                    await test.step('find the link and click it', async () => {
                        const linkLocator = page.getByRole('cell', { name: linkTitle }).getByRole('link');
                        const failCondition = `The link titled '${linkTitle}' was not visible on the ${entityType} card.`;
                        await expect(linkLocator, failCondition).toBeVisible();
                        recieved_url = String(await linkLocator.getAttribute('href'));
                        await linkLocator.click();
                    });
                    expect(recieved_url, ).toBeTruthy();
                    const helpful_link = `\nThe link leads to the following url:\n ${recieved_url}`;
                    await test.step('url miss check', async () => {
                        await test.step('are we on home page?', async () => {
                            const failCondition = `After clicking the '${linkTitle}' link, on ${entityType}s card, the user was sent to the Home Page.`+helpful_link;
                            await expect(page.getByRole('heading', { name: 'Home page' }), failCondition).not.toBeVisible();
                        });
                        await test.step(`or maybe still in the ${entityType} card`, async () => {
                            const failCondition = `After clicking the '${linkTitle}' link, on ${entityType}s card, the user was incorrectly still on the ${entityType} card.`+helpful_link;
                            await expect(page.locator('mat-card-header').first(), failCondition).not.toBeVisible();
                        });
                    });
                    await test.step('check expected text in the grid', async () => {
                        const failCondition = `Have not found the expected entry on page after clicking the '${linkTitle}' link on ${entityType}s card. Searching for this text in the grid: '${expectedText}'`+helpful_link;
                        await expect(page.getByRole('grid'), failCondition).toContainText(String(expectedText));
                    });

                    if (linkTitle != "Fees") {
                        await test.step('assert a limited amount of rows', async () => {
                            const failCondition = `The pagination text did not show the expected limited row count for '${linkTitle}' filtered by the ${entityType} view.`+helpful_link;
                            await expect(page.getByText(`Page Size: 25 1 to ${entry_count} of ${entry_count}`), failCondition).toBeVisible();
                        });
                    }
                });
            });
        });
    });
});