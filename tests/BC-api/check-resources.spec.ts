import { test, expect, request } from '@playwright/test';
import { CheckResourcesPayload, checkWalletResourcesForTransaction, CheckResourcesResponse } from '../../lib/BC-API/check-resourses';
import { getSkinniestWalletBalance, getWalletWithPositiveBalance } from '../../lib/helpers/get-wallet-balances';
import * as allure from "allure-js-commons";
import { memoizedBlockchainWithCurrencies } from '../../lib/memo/blockchains_and_currencies';
import { LinkedCurrency } from '../../lib/helpers/pull-blockchain-and-currency-list';

/**
 * NOTE: The 'request' object used in these tests is automatically configured
 * with the 'x-api-key' from your playwright.config.ts 'extraHTTPHeaders'.
 */

test.describe('POST /transactions/check-resources Endpoint', () => {
  test.describe('when accessed without headers', () => {
    test.use({ extraHTTPHeaders: {} });
    test('refuses an unauthorized connection (401 Unauthorized)', async () => {
      const unauthorizedRequest = await request.newContext();
      const payload: CheckResourcesPayload = {
        network: "polygon",
        amount: "1",
        token: "USDC",
        gasUnits: "wei",
        wallets: ["0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B"]
      };

      const response = await unauthorizedRequest.post('https://devzapada.deltaplan.pro/transactions/check-resources', {
        data: payload
      });

      const responseBody = await response.json();
      const responseStatus = response.status();
      const responseHeaders = response.headers();

      const failReport = `
        TEST: Refuses an unauthorized connection (401 Unauthorized)
        FAILURE: The API should have rejected a request made without an API key, but it did not respond with the expected 401 error.
        --------------------------------------------------------------------------------
        - PAYLOAD SENT:
        ${JSON.stringify(payload, null, 2)}
        
        - EXPECTED STATUS: 401
        - ACTUAL STATUS: ${responseStatus}

        - EXPECTED BODY: { error: 'Unauthorized', message: 'API key is missing' }
        - ACTUAL BODY:
        ${JSON.stringify(responseBody, null, 2)}
        
        - RESPONSE HEADERS:
        ${JSON.stringify(responseHeaders, null, 2)}
        --------------------------------------------------------------------------------
      `;

      expect(responseStatus, { message: failReport }).toBe(401);
      expect(responseBody.error, { message: failReport }).toBe('Unauthorized');
      expect(responseBody.message, { message: failReport }).toBe('API key is missing');
    });
  });

  test('returns a bad request error for invalid input (400 Bad Request)', async ({ request }) => {
    const invalidPayload: CheckResourcesPayload = {
      network: "polygon",
      amount: "this-is-not-a-valid-amount", // Invalid 'amount'
      token: "USDC",
      gasUnits: "wei",
      wallets: ["0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B"]
    };

    try {
      await checkWalletResourcesForTransaction(request, invalidPayload);
      test.fail(true, `
        TEST: Returns a bad request error for invalid input (400 Bad Request)
        FAILURE: The API call succeeded when it should have failed with a 400 Bad Request.
        REASON: The 'amount' field in the payload was intentionally malformed.
        --------------------------------------------------------------------------------
        - PAYLOAD SENT:
        ${JSON.stringify(invalidPayload, null, 2)}
        --------------------------------------------------------------------------------
      `);
    } catch (error: any) {
      const failReport = `
        TEST: Returns a bad request error for invalid input (400 Bad Request)
        FAILURE: The API threw an error as expected, but the error message was incorrect.
        REASON: The 'amount' field was malformed, so we expected a 400 error containing 'Amount must be a valid number string'.
        --------------------------------------------------------------------------------
        - PAYLOAD SENT:
        ${JSON.stringify(invalidPayload, null, 2)}
        
        - ACTUAL ERROR MESSAGE:
        ${error.message}
        --------------------------------------------------------------------------------
      `;
      expect(error.message, { message: failReport }).toContain('failed with status 400');
      expect(error.message, { message: failReport }).toContain('Amount must be a valid number string');
    }
  });
  test.describe(`Per blockchain behavior`, () => {


    for (const [_, blockchain] of Object.entries(memoizedBlockchainWithCurrencies)) {
      if (blockchain.isTestnet) {
        continue;
      }
      test.describe(`for ${blockchain.iso} blockchain`, () => {



        for (const [_, currency] of Object.entries(blockchain.currencies)) {
          test.describe(`for ${currency.iso} on the ${blockchain.iso}`, () => {
            const gasUnits = 'gwei' as const;
            blockchain.token_standard
            const is_native = currency.is_native;
            const APItokenISO = is_native ? null : currency.iso;

            test('identifies that a wallet has sufficient resources for a transaction', async ({ request }) => {

              let fatWallet = await getWalletWithPositiveBalance(request, blockchain, currency);
              expect(fatWallet.balances[currency.iso], { message: 'a wallet with insufficient funds was chosen for this test' }).toBeGreaterThan(0);
              console.log(blockchain.iso, " wallet has ", fatWallet.balances[currency.iso], APItokenISO)
              const payload: CheckResourcesPayload = {
                network: blockchain.bcApiLiteral,
                amount: smallAmountWithThisManyDecimals(currency.decimals),
                token: APItokenISO,
                gasUnits: gasUnits,
                wallets: [fatWallet.address]
              };

              const response = await checkWalletResourcesForTransaction(request, payload);
              const result = response.results[0];



              const failReport = `
            TEST: Identifies that a wallet has sufficient resources
            FAILURE: A wallet known to have sufficient funds was incorrectly flagged as failing the resource check.
            REASON: Expected result to be 'success', but it was '${result.result}'.
            --------------------------------------------------------------------------------
            - TEST CONTEXT:
              - Blockchain: ${blockchain.title} (id: ${blockchain.id})
              - Currency: ${currency.title} (id: ${currency.id})
              - Wallet Address: ${fatWallet.address}
              - Wallet's native balance: ${fatWallet.balances[fatWallet.blockchain.native_currency.iso]!}
              - Wallet's Balance Record: ${fatWallet.balances[currency.iso]} ${currency.title}
            
            - PAYLOAD SENT:
            ${JSON.stringify(payload, null, 2)}
            
            - RESPONSE RECEIVED:
            ${JSON.stringify(response, null, 2)}
            --------------------------------------------------------------------------------
          `;

              expect(result.result, { message: failReport }).toBe('success');
              expect(result.wallet, { message: failReport }).toBe(payload.wallets[0]);
              expect(result.resources.estimatedFee, { message: failReport }).not.toBe('');
              const fee = parseFloat(result.resources.estimatedFee)
              if (blockchain.iso != "TRON"){//tron has energy and bandwidth and whatnot
                expect(fee, { message: "fee too low, it shouldn't cost nothing to perform a transaction" }).toBeGreaterThan(0)
              }
              expect(fee, { message: "fee to high, maybe the units are wrong. Expected native currency" }).toBeLessThan(50)//ridiculously high
              expect(fee).toBeLessThan(parseFloat(result.resources.nativeBalance))
              
            });

            test('identifies that a wallet has insufficient balance for a transaction', async ({ request }) => {
              const skinnyWallet = await getSkinniestWalletBalance(request, blockchain.id, currency.id);

              const payload: CheckResourcesPayload = {
                network: blockchain.bcApiLiteral,
                amount: "9999999999999999999999999999999999999", // An impossibly large amount
                token: APItokenISO,
                gasUnits: gasUnits,
                wallets: [skinnyWallet.wallet.address]
              };

              const response = await checkWalletResourcesForTransaction(request, payload);
              const firstResult = response.results[0];

              const failReport = `
            TEST: Identifies that a wallet has insufficient balance
            FAILURE: A wallet with insufficient funds was incorrectly approved for a transaction with an astronomical amount.
            REASON: Expected result to be 'fail', but it was '${firstResult.result}'. This is a critical error.
            --------------------------------------------------------------------------------
            - TEST CONTEXT:
              - Blockchain: ${blockchain.title} (id: ${blockchain.id})
              - Currency: ${currency.title} (id: ${currency.id})
              - Wallet Address: ${skinnyWallet.wallet.address}
              - Wallet's Balance Record: ${skinnyWallet.sum} ${currency.title}
            
            - PAYLOAD SENT:
            ${JSON.stringify(payload, null, 2)}
            
            - RESPONSE RECEIVED:
            ${JSON.stringify(response, null, 2)}
            --------------------------------------------------------------------------------
          `;

              expect(firstResult.result, { message: failReport }).toBe('fail');
              expect(firstResult.wallet, { message: failReport }).toBe(payload.wallets[0]);
            });

            test('returns a failure for a syntactically invalid wallet address', async ({ request }) => {
              const payloadWithInvalidWallet: CheckResourcesPayload = {
                network: blockchain.bcApiLiteral,
                amount: smallAmountWithThisManyDecimals(currency.decimals),
                token: APItokenISO,
                gasUnits: gasUnits,
                wallets: ["this-is-not-a-wallet"]
              };
              let request_did_NOT_produce_an_error = false;
              let response: CheckResourcesResponse | undefined;
              try {
                response = await checkWalletResourcesForTransaction(request, payloadWithInvalidWallet);
                request_did_NOT_produce_an_error = true;
              } catch (error: any) {
                // NOTE: The test currently expects a 500 because address validation is not yet implemented.
                // This should ideally be a 400 Bad Request.
                const failReport = `
              TEST: Returns a failure for a syntactically invalid wallet address
              FAILURE: The API threw an error as expected, but the wallet address was not mentioned in it 
              --------------------------------------------------------------------------------
              - PAYLOAD SENT:
              ${JSON.stringify(payloadWithInvalidWallet, null, 2)}
              
              - ACTUAL ERROR MESSAGE:
              ${error.message}
              --------------------------------------------------------------------------------
            `;
                expect(String(error.message).toLowerCase(), { message: failReport }).toContain('address');
              }
              let failCondition = `
              A nonsense address was provided, but no error was raised, 
              And check Resources marked it as a SUCCESS!
              --------------------------------------------------------------------------------
              - PAYLOAD SENT:
              ${JSON.stringify(payloadWithInvalidWallet, null, 2)}
              --------------------------------------------------------------------------------
              - RESPONSE RECEIVED
              ${response ? JSON.stringify(response, null, 2) : ""}
            `;
            expect(response?.results[0].result, {message:failCondition}).toBe("fail")

              failCondition = `
              A nonsense address was provided, but no error was raised!
              --------------------------------------------------------------------------------
              - PAYLOAD SENT:
              ${JSON.stringify(payloadWithInvalidWallet, null, 2)}
              --------------------------------------------------------------------------------
              - RESPONSE RECEIVED
              ${response ? JSON.stringify(response, null, 2) : ""}
            `;
              expect(request_did_NOT_produce_an_error, { message: failCondition }).toBe(false);

            });

            test('returns a failure for an amount with too much decimal places', async ({ request }) => {
              const payloadWithAmountTooSmall: CheckResourcesPayload = {
                network: blockchain.bcApiLiteral,
                amount: smallAmountWithThisManyDecimals(currency.decimals + 1),
                token: APItokenISO,
                gasUnits: gasUnits,
                wallets: ["this-is-not-a-wallet-but-thats-not-what-we-are-checking"]
              };
              let request_did_NOT_produce_an_error = false;
              let response: CheckResourcesResponse | undefined;
              try {
                response = await checkWalletResourcesForTransaction(request, payloadWithAmountTooSmall);
                request_did_NOT_produce_an_error = true;
              } catch (error: any) {
                // NOTE: The test currently expects a 500 because address validation is not yet implemented.
                // This should ideally be a 400 Bad Request.
                const failReport = `
              TEST: Returns a failure for a syntactically invalid wallet address
              FAILURE: The API threw an error as expected, but it was not the expected 500 Internal Server Error.
              REASON: Address validation is not yet implemented, so we expect a generic server error for now. This should be updated to a 400 error when validation is added.
              --------------------------------------------------------------------------------
              - Decimals on file: ${currency.decimals}
              - PAYLOAD SENT:
              ${JSON.stringify(payloadWithAmountTooSmall, null, 2)}
              
              - ACTUAL ERROR MESSAGE:
              ${error.message}
              --------------------------------------------------------------------------------
            `;
                // expect(error.message, { message: failReport }).toContain('failed with status 400');
                expect(String(error.message).toLowerCase(), { message: failReport }).toContain('amount');

              }
              const failCondition = `
              TEST: Returns a validation error for an amount just below requirements
              FAILURE: Did not produce an error at all.
              --------------------------------------------------------------------------------
              - Decimals on file: ${currency.decimals}
              - PAYLOAD SENT:
              ${JSON.stringify(payloadWithAmountTooSmall, null, 2)}
              --------------------------------------------------------------------------------
              - RESPONSE RECEIVED
              ${response ? JSON.stringify(response, null, 2) : ""}
            `;
              expect(request_did_NOT_produce_an_error, { message: failCondition }).toBe(false);


            });


          });

        }
      })
    }
  });
});


function smallAmountWithThisManyDecimals(decimals: number): string {
  const amount = "0." + "0".repeat(decimals - 1) + "1";
  return amount;
}