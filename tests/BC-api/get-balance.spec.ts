import test, { expect, request } from "playwright/test";
import { getBlockchainCurrencyPairs } from "../../lib/helpers/pull-blockchain-and-currency-list";

test.describe.skip('/transactions/balance endpoint', () => {
    test.describe('when accessed without headers', () => {
        test.use({ extraHTTPHeaders: {} });
        test('refuses an unauthorized connection (401 Unauthorized)', async () => {
            const unauthorizedRequest = await request.newContext();
            
            const payload = {
                address:"some inconsequentual address",
                blockchain: "BTC",
                token: "BTC",
            }
            const response = await unauthorizedRequest.post('https://devzapada.deltaplan.pro/transactions/balance', {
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
    test.describe('returns the correct balance for', () => {
        const pairs = getBlockchainCurrencyPairs();
        for (const { blockchain, currency } of pairs) {
            test(`get balance of a ${blockchain.iso} wallet in ${currency.iso}`, async ({ page }) => {
                // const wallet = externalWalletBalanceLookup(blockchain, currency);
                // const expected_balance = wallet.balance;
                // const actual_balance = await getWalletBalance(request, blockchain, currency, wallet) as number;
                // expect(actual_balance).toBeCloseTo(expected_balance, 3)
            });
        }
    });
    test.describe('will not return a balance for a non-existing wallet', () => {
        const pairs = getBlockchainCurrencyPairs();
        for (const { blockchain, currency } of pairs) {
            test(`get balance of non existant ${blockchain.iso} wallet in ${currency.iso}`, async ({ page }) => {
                // const mockWallet = getMockWallet();
                // mockWallet.address = 'not-a-real-address-I-assure-you'
                // const actual_balance = await getWalletBalance(request, blockchain, currency, mockWallet);
            });
        }
    });
});

