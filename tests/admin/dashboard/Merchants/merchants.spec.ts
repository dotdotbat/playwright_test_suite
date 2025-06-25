import { test, expect, Page, request } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
import * as allure from "allure-js-commons";
import { delete_all_merchants_with_title } from '../../../../api-functions';
import { title } from 'process';
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/merchant');
});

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
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/merchant')
    });

    test('Has all columns', async ({ page }) => {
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
    })
})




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
    test.only("card can be viewed", async ({ page }) => {
        await test.step("open card with known values", async () => {
            await page.goto("https://devploua.deltaplan.pro/table/merchant/e0f63f86-c399-4d6a-8506-e0bfec7b9057");
        })

        //Merchants fields
        await expect(page.getByText('Qa Robomerchant(Merchant)UUID')).toMatchAriaSnapshot(`
          - text: Qa Robomerchant (Merchant)
          - table:
            - row /UUID e0f63f86-c399-4d6a-\\d+-e0bfec7b9057/:
              - cell "UUID"
              - cell /e0f63f86-c399-4d6a-\\d+-e0bfec7b9057/
            - row "Title QA robomerchant":
              - cell "Title"
              - cell "QA robomerchant"
            - row "Description The merchant used by the automated QA server at https://v2202505271859338500.powersrv.de/":
              - cell "Description"
              - cell "The merchant used by the automated QA server at https://v2202505271859338500.powersrv.de/"
            - row "Country Israel":
              - cell "Country"
              - cell "Israel":
                - link "Israel":
                  - /url: https://devploua.deltaplan.pro/manage/country/95
            - row "Address Cloud":
              - cell "Address"
              - cell "Cloud"
            - row "Registration Number 0":
              - cell "Registration Number"
              - cell "0"
            - row "TAX ID 1":
              - cell "TAX ID"
              - cell "1"
            - row "Manager Daniel":
              - cell "Manager"
              - cell "Daniel"
            - row "Law Type Full":
              - cell "Law Type"
              - cell "Full"
            - row "Own Wallet":
              - cell "Own Wallet"
              - cell
            - row /Created \\d+, May \\d+ \\(\\d+:\\d+\\)/:
              - cell "Created"
              - cell /\\d+, May \\d+ \\(\\d+:\\d+\\)/
            - row /Updated \\d+, May \\d+ \\(\\d+:\\d+\\)/:
              - cell "Updated"
              - cell /\\d+, May \\d+ \\(\\d+:\\d+\\)/
          - button "Delete"
          - button "Deactivate"
          - link "Edit":
            - /url: https://devploua.deltaplan.pro/table/merchant/e0f63f86-c399-4d6a-8506-e0bfec7b9057/edit
          `);
        
        //connected entities
        await expect(page.getByText('Related Data Alerts')).toMatchAriaSnapshot(`
          - text: Related Data
          - table:
            - row "Alerts 0 items Add New":
              - cell "Alerts":
                - link "Alerts":
                  - /url: https://devploua.deltaplan.pro/table/alert?filterModel%5Bmerchant_id%5D%5BfilterType%5D=text&filterModel%5Bmerchant_id%5D%5Btype%5D=equals&filterModel%5Bmerchant_id%5D%5Bfilter%5D=e0f63f86-c399-4d6a-8506-e0bfec7b9057
              - cell "0 items"
              - cell
              - cell "Add New":
                - link "Add New":
                  - /url: https://devploua.deltaplan.pro/table/alert/new?merchant_id=e0f63f86-c399-4d6a-8506-e0bfec7b9057
            - row "Incoming Payment Invoices 2 items Add New":
              - cell "Incoming Payment Invoices":
                - link "Incoming Payment Invoices":
                  - /url: https://devploua.deltaplan.pro/table/incoming_payment_invoice?filterModel%5Bmerchant_id%5D%5BfilterType%5D=text&filterModel%5Bmerchant_id%5D%5Btype%5D=equals&filterModel%5Bmerchant_id%5D%5Bfilter%5D=e0f63f86-c399-4d6a-8506-e0bfec7b9057
              - cell "2 items"
              - cell
              - cell "Add New":
                - link "Add New":
                  - /url: https://devploua.deltaplan.pro/table/incoming_payment_invoice/new?merchant_id=e0f63f86-c399-4d6a-8506-e0bfec7b9057
            - row "Incoming Payment Links 1 items Add New":
              - cell "Incoming Payment Links":
                - link "Incoming Payment Links":
                  - /url: https://devploua.deltaplan.pro/table/incoming_payment_link?filterModel%5Bmerchant_id%5D%5BfilterType%5D=text&filterModel%5Bmerchant_id%5D%5Btype%5D=equals&filterModel%5Bmerchant_id%5D%5Bfilter%5D=e0f63f86-c399-4d6a-8506-e0bfec7b9057
              - cell "1 items"
              - cell
              - cell "Add New":
                - link "Add New":
                  - /url: https://devploua.deltaplan.pro/table/incoming_payment_link/new?merchant_id=e0f63f86-c399-4d6a-8506-e0bfec7b9057
            - row "Incoming Payment Locks 2 items Add New":
              - cell "Incoming Payment Locks":
                - link "Incoming Payment Locks":
                  - /url: https://devploua.deltaplan.pro/table/incoming_payment_lock?filterModel%5Bmerchant_id%5D%5BfilterType%5D=text&filterModel%5Bmerchant_id%5D%5Btype%5D=equals&filterModel%5Bmerchant_id%5D%5Bfilter%5D=e0f63f86-c399-4d6a-8506-e0bfec7b9057
              - cell "2 items"
              - cell
              - cell "Add New":
                - link "Add New":
                  - /url: https://devploua.deltaplan.pro/table/incoming_payment_lock/new?merchant_id=e0f63f86-c399-4d6a-8506-e0bfec7b9057
            - row "Outgoing Payments 2 items":
              - cell "Outgoing Payments":
                - link "Outgoing Payments":
                  - /url: https://devploua.deltaplan.pro/table/outgoing_payment?filterModel%5Bmerchant_id%5D%5BfilterType%5D=text&filterModel%5Bmerchant_id%5D%5Btype%5D=equals&filterModel%5Bmerchant_id%5D%5Bfilter%5D=e0f63f86-c399-4d6a-8506-e0bfec7b9057
              - cell "2 items"
              - cell
              - cell
            - row "Outgoing Registries 1 items Add New":
              - cell "Outgoing Registries":
                - link "Outgoing Registries":
                  - /url: https://devploua.deltaplan.pro/table/outgoing_registry?filterModel%5Bmerchant_id%5D%5BfilterType%5D=text&filterModel%5Bmerchant_id%5D%5Btype%5D=equals&filterModel%5Bmerchant_id%5D%5Bfilter%5D=e0f63f86-c399-4d6a-8506-e0bfec7b9057
              - cell "1 items"
              - cell
              - cell "Add New":
                - link "Add New":
                  - /url: https://devploua.deltaplan.pro/table/outgoing_registry/new?merchant_id=e0f63f86-c399-4d6a-8506-e0bfec7b9057
            - row "Regulatory Reports 0 items Add New":
              - cell "Regulatory Reports":
                - link "Regulatory Reports":
                  - /url: https://devploua.deltaplan.pro/table/regulatory_report?filterModel%5Bmerchant_id%5D%5BfilterType%5D=text&filterModel%5Bmerchant_id%5D%5Btype%5D=equals&filterModel%5Bmerchant_id%5D%5Bfilter%5D=e0f63f86-c399-4d6a-8506-e0bfec7b9057
              - cell "0 items"
              - cell
              - cell "Add New":
                - link "Add New":
                  - /url: https://devploua.deltaplan.pro/table/regulatory_report/new?merchant_id=e0f63f86-c399-4d6a-8506-e0bfec7b9057
            - row "Shops 1 items Add New":
              - cell "Shops":
                - link "Shops":
                  - /url: https://devploua.deltaplan.pro/table/shop?filterModel%5Bmerchant_id%5D%5BfilterType%5D=text&filterModel%5Bmerchant_id%5D%5Btype%5D=equals&filterModel%5Bmerchant_id%5D%5Bfilter%5D=e0f63f86-c399-4d6a-8506-e0bfec7b9057
              - cell "1 items"
              - cell
              - cell "Add New":
                - link "Add New":
                  - /url: https://devploua.deltaplan.pro/table/shop/new?merchant_id=e0f63f86-c399-4d6a-8506-e0bfec7b9057
            - row "Fees 0 items Copy Base Fees Add New":
              - cell "Fees":
                - link "Fees":
                  - /url: https://devploua.deltaplan.pro/table/fee/merchant/e0f63f86-c399-4d6a-8506-e0bfec7b9057
              - cell "0 items"
              - cell "Copy Base Fees"
              - cell "Add New":
                - link "Add New":
                  - /url: https://devploua.deltaplan.pro/table/tariff/new?merchant_id=e0f63f86-c399-4d6a-8506-e0bfec7b9057
            - row "Transactions 1 items Add New":
              - cell "Transactions":
                - link "Transactions":
                  - /url: https://devploua.deltaplan.pro/table/transaction?filterModel%5Bmerchant_id%5D%5BfilterType%5D=text&filterModel%5Bmerchant_id%5D%5Btype%5D=equals&filterModel%5Bmerchant_id%5D%5Bfilter%5D=e0f63f86-c399-4d6a-8506-e0bfec7b9057
              - cell "1 items"
              - cell
              - cell "Add New":
                - link "Add New":
                  - /url: https://devploua.deltaplan.pro/table/transaction/new?merchant_id=e0f63f86-c399-4d6a-8506-e0bfec7b9057
            - row "Users 2 items Add New":
              - cell "Users":
                - link "Users":
                  - /url: https://devploua.deltaplan.pro/table/user?filterModel%5Bmerchant_id%5D%5BfilterType%5D=text&filterModel%5Bmerchant_id%5D%5Btype%5D=equals&filterModel%5Bmerchant_id%5D%5Bfilter%5D=e0f63f86-c399-4d6a-8506-e0bfec7b9057
              - cell "2 items"
              - cell
              - cell "Add New":
                - link "Add New":
                  - /url: https://devploua.deltaplan.pro/table/user/new?merchant_id=e0f63f86-c399-4d6a-8506-e0bfec7b9057
            - row "Wallets 1 items Add New":
              - cell "Wallets":
                - link "Wallets":
                  - /url: https://devploua.deltaplan.pro/table/wallet?filterModel%5Bmerchant_id%5D%5BfilterType%5D=text&filterModel%5Bmerchant_id%5D%5Btype%5D=equals&filterModel%5Bmerchant_id%5D%5Bfilter%5D=e0f63f86-c399-4d6a-8506-e0bfec7b9057
              - cell "1 items"
              - cell
              - cell "Add New":
                - link "Add New":
                  - /url: https://devploua.deltaplan.pro/table/wallet/new?merchant_id=e0f63f86-c399-4d6a-8506-e0bfec7b9057
            - row /Balances \\d+ items Add New/:
              - cell "Balances":
                - link "Balances":
                  - /url: https://devploua.deltaplan.pro/table/balance?subject=merchant&subject_id=e0f63f86-c399-4d6a-8506-e0bfec7b9057
              - cell /\\d+ items/
              - cell
              - cell "Add New":
                - link "Add New":
                  - /url: https://devploua.deltaplan.pro/table/balance/new?subject=merchant&subject_id=e0f63f86-c399-4d6a-8506-e0bfec7b9057
          `);

    

    });

    test.describe("Can be created with", () => {
        merchantCreationTestCases.forEach(({ lawType, ownWallet }) => {
            const distinct_temporaryMerchantTitle = temporaryMerchantTitle + `with ${lawType} law type and ${ownWallet ? "his own wallet" : "no own wallet"}`;

            test(`${lawType} law type and ${ownWallet ? "his own wallet" : "no own wallet"}`, async ({ page }) => {
                allure.parameter("Law type", lawType);
                allure.parameter("Own Wallet", ownWallet.toString());
                test.slow()
                await delete_all_merchants_with_title(page, distinct_temporaryMerchantTitle)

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
                    await delete_all_merchants_with_title(page, distinct_temporaryMerchantTitle);
                });
            });
        });
    });
})