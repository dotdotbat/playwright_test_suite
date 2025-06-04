import { test, expect, Page } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
import * as allure from "allure-js-commons";
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/merchant');
});

test.describe("Merchant table", () => {
    test('can be navigated to', async ({ page }) => {
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Merchants' })).toBeVisible();
        }catch{
            await page.getByText('chevron_right Merchants').click();
        }
        await page.getByRole('link', { name: 'Merchants' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/merchant')
    });

    test('Has all columns', async ({ page }) => {
        await test.step('filter to QA robomerchant', async () => {
            await expect_table_has_at_least_n_data_entries(2, page)

            await page.locator('div:nth-child(2) > .ag-header-cell-comp-wrapper > .ag-cell-label-container > span:nth-child(2) > .ag-icon').click();
            await page.getByRole('textbox', { name: 'Filter Value' }).fill('QA robo');
            await expect(page.getByRole('link', { name: 'e0f6...9057' })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'QA robomerchant' })).toBeVisible();

            await page.locator('.ag-status-bar').click()
            await expect_table_has_exactly_n_data_entries(1, page)
        });


        await test.step('UUID', async () => {
            await expect(page.getByText('UUID')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('UUID');
            await expect(page.locator('app-link-cell-renderer')).toContainText('e0f6...9057');
            await expect(page.getByRole('link', { name: 'e0f6...9057' })).toBeVisible();
        });
        await test.step('Title', async () => {
            await expect(page.getByText('Title', { exact: true })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Title');
            await expect(page.getByRole('gridcell', { name: 'QA robomerchant' , exact:true})).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('QA robomerchant');
        });
        await test.step('Description', async () => {
            await expect(page.getByText('Description')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Description');
            await expect(page.getByRole('gridcell', { name: 'The merchant used by the' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('The merchant used by the automated QA server at https://v2202505271859338500.powersrv.de/');
        });

        await test.step('Country', async () => {
            await expect(page.getByText('Country')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Country');
            await expect(page.getByRole('grid')).toContainText('Israel');
            await expect(page.getByRole('gridcell', { name: 'Israel' })).toBeVisible();
        });

        await test.step('Address', async () => {
            await expect(page.getByText('Address')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Address');
            await expect(page.getByRole('gridcell', { name: 'Cloud' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Cloud');
        });

        await test.step('Reg. Number', async () => {
            await expect(page.getByText('Reg. Number')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Reg. Number');
            await expect(page.getByRole('gridcell', { name: '0', exact: true })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('0');
        });

        await test.step('TAX ID', async () => {
            await expect(page.getByText('TAX ID')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('TAX ID');
            await expect(page.getByRole('grid')).toContainText('1');
            await expect(page.getByRole('gridcell', { name: '1', exact: true })).toBeVisible();
        });

        await test.step('Manager', async () => {
            await expect(page.getByText('Manager')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Manager');
            await expect(page.getByRole('grid')).toContainText('Daniel');
            await expect(page.getByRole('gridcell', { name: 'Daniel' })).toBeVisible();
        });

        await test.step('Law Type', async () => {
            await expect(page.getByText('Law Type')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Full');
            await expect(page.getByRole('gridcell', { name: 'Full' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Law Type');
        });

        await scroll_to_reveal_rest_of_the_table(page)

        await test.step('Own Wallet', async () => {
            await expect(page.getByText('Own Wallet')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Own Wallet');
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell value (unchecked)' })).not.toBeChecked();
        });

        await test.step('Active', async () => {
            await expect(page.getByText('Active')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Active');
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell value (checked)' })).toBeChecked();
        });

        await test.step('Info', async () => {
            await expect(page.getByText('Info')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Info');
        });

        await test.step('Created', async () => {
            await expect(page.getByText('Created')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Created');
            await expect(page.getByRole('gridcell', { name: 'May 16 (09:12)' }).first()).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('2025, May 16 (09:12)');
        });

        await test.step('Updated', async () => {
            await expect(page.getByText('Updated')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('Updated');
            await expect(page.getByRole('gridcell', { name: 'May 16 (09:12)' }).nth(1)).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('2025, May 16 (09:12)');
        });
    })
})



/** @returns UUID(a string) or null if merchant is not found */
async function getMerchantUuidByTitle(page: Page, title: string): Promise<string | null> {
    await expect(page).toHaveURL("https://devploua.deltaplan.pro/table/merchant")
    await page.locator('div:nth-child(2) > .ag-header-cell-comp-wrapper > .ag-cell-label-container > span:nth-child(2) > .ag-icon').click();
    await page.getByRole('textbox', { name: 'Filter Value' }).fill(title);
    try {
        await expect_table_has_exactly_n_data_entries(1, page)
        await expect(page.getByRole('gridcell', { name: title, exact: true })).toBeVisible();
        const link = await page.getByRole('row').nth(2).locator('[col-id="uuid"]').getByRole('link');
        const url = String(await link.getAttribute("href"));
        const UUID = url.split('/').pop();
        expect(UUID).not.toBeUndefined();
        expect(UUID).not.toContain('.');
        return String(UUID);
    } catch {
        //there isn't a merchant with the specified UUID
        return null;
    }

};

async function deleteMerchant(page: Page, uuid: string) {
    await page.goto(`https://devploua.deltaplan.pro/table/merchant/${uuid}`);


    page.once('dialog', dialog => {
        dialog.accept().catch(() => { });
    });
    await page.getByRole('button', { name: 'Delete' }).click();
};

const temporaryMerchantTitle = "Temp QA roboMerchant";
const temporaryMerchantDescription = "A mayfly merchant created for automated testing purposes, should be deleted at the end of a test suit. So if you see me, something must have gone wrong.";
const temporaryMerchantCountry = 'Cook Islands';
const temporaryMerchantAddress = "somewhere on this planet";
const temporaryMerchantRegistrationNumber = '421';
const temporaryMerchantTAXID = '142';
const temporaryMerchantManager = 'QA autotester';


//only full and partial are actually used. 
const LawTypeOptions = ['Full', 'Partial'] //'Own', 'Card']; 
const OwnWalletOptions = [true, false];

const merchantCreationTestCases = LawTypeOptions.flatMap(lawType =>
    OwnWalletOptions.map(ownWallet => ({
        lawType,
        ownWallet,
    }))
);


test.describe("Merchant", () => {
    test.describe("Can be created with", () => {
        merchantCreationTestCases.forEach(({ lawType, ownWallet }) => {
            const distinct_temporaryMerchantTitle = temporaryMerchantTitle + `with ${lawType} law type and ${ownWallet ? "his own wallet" : "no own wallet"}`;

            test(`${lawType} law type and ${ownWallet ? "his own wallet" : "no own wallet"}`, async ({ page }) => {
                allure.parameter("Law type", lawType);
                allure.parameter("Own Wallet", ownWallet.toString());
                test.slow()
                let UUID = await getMerchantUuidByTitle(page, distinct_temporaryMerchantTitle);
                if (UUID != null) {
                    await deleteMerchant(page, String(UUID));
                }

                await test.step('Click "Create" button', async () => {
                    await page.getByRole('button', { name: 'Create' }).click();
                });

                await test.step('fill in details', async () => {
                    await page.getByRole('textbox', { name: 'Title' }).fill(distinct_temporaryMerchantTitle);
                    await page.getByRole('textbox', { name: 'Description' }).fill(temporaryMerchantDescription);
                    await page.getByRole('combobox', { name: 'Country' }).click();
                    await page.getByRole('option', { name: 'Cook Islands' }).click();

                    await page.getByRole('textbox', { name: 'Address' }).fill(temporaryMerchantAddress);
                    await page.getByRole('textbox', { name: 'Registration Number' }).fill(temporaryMerchantRegistrationNumber);
                    await page.getByRole('textbox', { name: 'TAX ID' }).fill(temporaryMerchantTAXID);
                    await page.getByRole('textbox', { name: 'Manager' }).fill(temporaryMerchantManager);

                    await page.getByRole('combobox', { name: 'Law Type' }).click();
                    await page.getByRole('option', { name: lawType }).click();

                    await page.getByRole('switch', { name: 'Own Wallet' }).setChecked(ownWallet)

                });

                await test.step('click save button', async () => {
                    await page.getByRole('button', { name: 'Save' }).click();
                });


                await test.step('Check entity card values', async () => {
                    await expect(page.getByRole('cell', { name: 'UUID' })).toBeVisible();
                    await expect(page.getByRole('cell', { name: 'Title', exact: true })).toBeVisible();
                    await expect(page.locator('app-view-entity')).toContainText(distinct_temporaryMerchantTitle);
                    await expect(page.getByRole('cell', { name: 'Description', exact: true })).toBeVisible();
                    await expect(page.locator('app-view-entity')).toContainText(temporaryMerchantDescription);
                    await expect(page.getByRole('cell', { name: 'Country' })).toBeVisible();
                    await expect(page.locator('app-view-entity')).toContainText(temporaryMerchantCountry);
                    await expect(page.getByRole('cell', { name: 'Address' })).toBeVisible();
                    await expect(page.locator('app-view-entity')).toContainText(temporaryMerchantAddress);
                    await expect(page.getByRole('cell', { name: 'Registration Number' })).toBeVisible();
                    await expect(page.locator('app-view-entity')).toContainText(temporaryMerchantRegistrationNumber);
                    await expect(page.getByRole('cell', { name: 'TAX ID' })).toBeVisible();
                    await expect(page.locator('app-view-entity')).toContainText(temporaryMerchantTAXID);
                    await expect(page.getByRole('cell', { name: 'Manager' })).toBeVisible();
                    await expect(page.locator('app-view-entity')).toContainText(temporaryMerchantManager);
                    await expect(page.getByRole('cell', { name: 'Law Type', exact: true })).toBeVisible();
                    await expect(page.locator('app-view-entity')).toContainText(lawType);
                    await expect(page.getByRole('cell', { name: 'Own Wallet', exact: true })).toBeVisible();
                    const icontext = ownWallet ? 'done' : 'clear'
                    await expect(page.locator('app-view-entity')).toContainText(icontext);
                    //we are not gonna test for time values, as there isn't a nice way to do it.
                    await expect(page.getByRole('cell', { name: 'Created', exact: true })).toBeVisible();
                    await expect(page.getByRole('cell', { name: 'Updated', exact: true })).toBeVisible();
                });


                await test.step('delete the merchant', async () => {
                    await page.once('dialog', dialog => {
                        dialog.accept().catch(() => { });
                    });
                    await page.getByRole('button', { name: 'Delete' }).click();
                });

                await test.step('make sure the entity is deleted', async () => {
                    UUID = await getMerchantUuidByTitle(page, distinct_temporaryMerchantTitle);
                    await expect(UUID).toBe(null);
                });
            });
        });
    });
})