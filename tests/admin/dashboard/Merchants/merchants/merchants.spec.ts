import { test, expect } from '@playwright/test';
import * as allure from "allure-js-commons";
import { create_standard_entity_with_title, delete_all_entities_with_title, delete_entity, does_entity_exist, is_entity_active } from '../../api-helpers';
require("dotenv").config()

const temporaryMerchantTitle = "Temporary merchant";
const temporaryMerchantDescription = "A mayfly merchant created for automated testing purposes, should be deleted at the end of a test suit. So if you see me, something must have gone wrong.";
const temporaryMerchantCountry = 'Cook Islands';
const temporaryMerchantAddress = "somewhere on this planet";
const temporaryMerchantRegistrationNumber = '421';
const temporaryMerchantTAXID = '142';
const temporaryMerchantManager = 'QA autotester (Daniel)';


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
  test("card fields", async ({ page, request }) => {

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
        - row /Updated \\d+, Jun \\d+ \\(\\d+:\\d+\\)/:
          - cell "Updated"
          - cell /\\d+, Jun \\d+ \\(\\d+:\\d+\\)/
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
              - /url: https://devploua.deltaplan.pro/table/fee/individual/e0f63f86-c399-4d6a-8506-e0bfec7b9057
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
        - row /Users \\d+ items Add New/:
          - cell "Users":
            - link "Users":
              - /url: https://devploua.deltaplan.pro/table/user?filterModel%5Bmerchant_id%5D%5BfilterType%5D=text&filterModel%5Bmerchant_id%5D%5Btype%5D=equals&filterModel%5Bmerchant_id%5D%5Bfilter%5D=e0f63f86-c399-4d6a-8506-e0bfec7b9057
          - cell /\\d+ items/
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
              - /url: https://devploua.deltaplan.pro/table/balance/merchant?filterModel%5Bsubject_id%5D%5BfilterType%5D=text&filterModel%5Bsubject_id%5D%5Btype%5D=equals&filterModel%5Bsubject_id%5D%5Bfilter%5D=e0f63f86-c399-4d6a-8506-e0bfec7b9057
          - cell /\\d+ items/
          - cell
          - cell "Add New":
            - link "Add New":
              - /url: https://devploua.deltaplan.pro/table/balance/new?subject=merchant&subject_id=e0f63f86-c399-4d6a-8506-e0bfec7b9057
    `);

  });


  test.skip("merchant Activation and Deactivation cascade", async ({ page, request }) => {
    const test_title = "temp merchant for activation and deactivation tests"
    const uuid = await create_standard_entity_with_title(request, "merchant", test_title);


    await test.step("open the card of the merchant created for this test", async () => {
      await page.goto(`https://devploua.deltaplan.pro/table/merchant/${uuid}`);
    })

    expect(await is_entity_active(request, "merchant", uuid), { message: "Created merchant should be active" }).toBeTruthy();
    await page.getByRole('button', { name: 'Deactivate' }).click();
    expect(await is_entity_active(request, "merchant", uuid)).toBeFalsy();
    await expect(page.getByRole('button', { name: 'Activate' })).toBeVisible();
    await page.getByRole('button', { name: 'Activate' }).click();
    expect(await is_entity_active(request, "merchant", uuid)).toBeTruthy();
    await delete_entity(request, "merchant", uuid);
  });

  test.describe("Can be created with", () => {
    merchantCreationTestCases.forEach(({ lawType, ownWallet }) => {
      const distinct_temporaryMerchantTitle = temporaryMerchantTitle + `with ${lawType} law type and ${ownWallet ? "his own wallet" : "no own wallet"}`;

      test(`${lawType} law type and ${ownWallet ? "his own wallet" : "no own wallet"}`, async ({ page, request }) => {
        allure.parameter("Law type", lawType);
        allure.parameter("Own Wallet", ownWallet.toString());
        test.slow()
        await delete_all_entities_with_title(request, "merchant", distinct_temporaryMerchantTitle);
        await page.goto("https://devploua.deltaplan.pro/table/merchant");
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
          await delete_all_entities_with_title(request, "merchant", distinct_temporaryMerchantTitle);
        });
      });
    });
  });

  test("can be deleted", { tag: "@smoke" }, async ({ page, request }) => {
    const test_title = "Doomed merchant created only to be deleted";
    const uuid = await create_standard_entity_with_title(request, "merchant", test_title);
    await page.goto(`https://devploua.deltaplan.pro/table/merchant/${uuid}`)
    expect(await does_entity_exist(request, "merchant", uuid)).toBeTruthy();
    page.once('dialog', dialog => {
      console.log(`Dialog message: ${dialog.message()}`);
      dialog.accept().catch(() => { });
    });
    await page.getByRole('button', { name: 'Delete' }).click();
    await expect(page).toHaveURL("https://devploua.deltaplan.pro/table/merchant")
    expect(await does_entity_exist(request, "merchant", uuid), { message: "deleted merchant still exists in the database" }).toBeFalsy();
  });

  const links_and_checks = [
    { linkTitle: 'Alerts', expectedText: 'Wallet moderation needed' },
    { linkTitle: 'Incoming Payment Invoices', expectedText: 'Relatively large sum' },
    { linkTitle: 'Incoming Payment Links', expectedText: 'Re link tive' },
    { linkTitle: 'Incoming Payment Locks', expectedText: 'Ethereum' },
    { linkTitle: 'Outgoing Payments', expectedText: 'Ethereum' },
    { linkTitle: 'Outgoing Registries', expectedText: 'Relationship registery' },
    //{ linkTitle: 'Regulatory Reports', expectedText: 'Regulatory reports are not implemented yet' },
    { linkTitle: 'Shops', expectedText: 'Relations testing merchant' },
    { linkTitle: 'Transactions', expectedText: 'Outgoing Payment' },
    { linkTitle: 'Users', expectedText: 'Relativist user', entry_count: 2 },
    { linkTitle: 'Wallets', expectedText: 'allert generating wallet', entry_count: 2 },
    { linkTitle: 'Balances', expectedText: 'Ethereum', entry_count: 2 },
    { linkTitle: 'Fees', expectedText: '12f4...98c9' },
  ];
  test.describe.only("merchant card's links lead to filtered tables", {tag:"@dev"},() => {
    links_and_checks.forEach(({ linkTitle, expectedText, entry_count=1 }) => {
      test(`${linkTitle} link from merchant's card will lead to filtered tables`, async ({ page }) => {
        await test.step("open prepared merchant's card", async () => {
          await page.goto("https://devploua.deltaplan.pro/table/merchant/48b8c7c9-2dee-4b6d-96fa-ffb286e7d6b3");
        });

        await test.step('find the link and click it', async () => {
          const linkLocator = page.getByRole('cell', { name: linkTitle }).getByRole('link');
          const failCondition = `The link titled '${linkTitle}' was not visible on the merchant card.`;
          await expect(linkLocator, failCondition).toBeVisible();
          await linkLocator.click();
        });

        await test.step('url miss check', async () => {
          await test.step('are we on home page?', async () => {
            const failCondition = `After clicking the '${linkTitle}' link, the user was sent to the Home Page.`;
            await expect(page.getByRole('heading', { name: 'Home page' }), failCondition).not.toBeVisible();
          });
          await test.step('or maybe still in the merchant card', async () => {
            const failCondition = `After clicking the '${linkTitle}' link, the user was incorrectly still on the merchant card.`;
            await expect(page.locator('mat-card-header').filter({ hasText: 'Relations Testing Merchant(' }), failCondition).not.toBeVisible();
          });
        });
        await test.step('check expected text in the grid', async () => {
          const failCondition = `Have not found the expected entry on page after clicking the '${linkTitle}' link. Expected text: '${expectedText}'`;
          await expect(page.getByRole('grid'), failCondition).toContainText(String(expectedText));
        });
        
        if (linkTitle != "Fees") {
          await test.step('assert a limited amount of rows', async () => {
            const failCondition = `The pagination text did not show the expected limited row count for the '${linkTitle}' filtered view.`;
            await expect(page.getByText(`Page Size: 25 1 to ${entry_count} of ${entry_count}`), failCondition).toBeVisible();
          });
        }
        
      });
    });
  });
});




