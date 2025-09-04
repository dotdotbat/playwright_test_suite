import test, { APIRequestContext, expect, request } from "playwright/test";
import { Blockchain, LinkedCurrency } from "../../lib/helpers/pull-blockchain-and-currency-list";
import { getExternalWalletWithPositiveBalance } from "../../lib/helpers/get-wallet-balances";
import * as allure from "allure-js-commons";
import { memoizedBlockchainWithCurrencies } from "../../lib/memo/blockchains_and_currencies";


test.describe('/transactions/balance endpoint', () => {
    test.describe('when accessed without headers', () => {
        test.use({ extraHTTPHeaders: {} });
        test('refuses an unauthorized connection (401 Unauthorized)', async () => {
            const unauthorizedRequest = await request.newContext();

            const payload = {
                address: "some inconsequentual address",
                blockchain: "BTC",
                token: "BTC",
            }
            const response = await unauthorizedRequest.get('https://devzapada.deltaplan.pro/transactions/balance', {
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
        for (const [blockchainISO, blockchain] of Object.entries(memoizedBlockchainWithCurrencies)) {
            if (blockchain.isTestnet){
                continue;
            }
            test.describe(`${blockchainISO} blockchain`, () => {
                for (const [_, currency] of Object.entries(blockchain.currencies)) {
                    test(`get balance of a ${blockchain.iso} wallet in ${currency.iso}`, async ({ request }) => {
                        if (blockchain.iso == "TON" && currency.iso == "USDT") {
                            allure.issue("https://app.asana.com/1/1204389167704364/project/1211021223918699/task/1211062168286875?focus=true", "[BC]: check-resources для TON. Не учитывает USDT")
                            // test.fail()
                        }
                        const wallet = getExternalWalletWithPositiveBalance(blockchain, currency);
                        let executionReport = `Chosen an external wallet: ${wallet.address}\n`
                        executionReport += `Network: ${blockchain.title}\n`
                        const expected_balance = wallet.balances[currency.iso];
                        executionReport += `Memorized balance: ${expected_balance} ${currency.iso}\n`
                        const response = await queryWalletTokenBalance(request, blockchain, wallet.address, currency);
                        executionReport += `Recieved response: ${JSON.stringify(response)}`
                        expect(response.success, { message: executionReport }).toBe(true);
                        expect(response.balance, { message: executionReport }).toBeCloseTo(expected_balance, 3)
                    });
                }
            });
        }
    });



    test.describe('will not return a balance for a non-existing wallet', () => {
        for (const [blockchainISO, blockchain] of Object.entries(memoizedBlockchainWithCurrencies)) {
            test.describe(`${blockchainISO} blockchain`, () => {
                for (const [_, currency] of Object.entries(blockchain.currencies)) {
                    test(`get balance of non existant ${blockchain.iso} wallet in ${currency.iso}`, async ({ request }) => {
                        const response = await queryWalletTokenBalance(request, blockchain, "not-a-real-address-I-assure-you", currency);
                        expect(response.success).toBe(false);
                        expect.soft(response.balance).toBeNull();
                        expect.soft(response.error).toContain('Invalid wallet address')
                    });
                }
            });

        }
    });
});

async function queryWalletTokenBalance(
    request: APIRequestContext,
    blockchain: Blockchain,
    address: string,
    token: LinkedCurrency
) {
    const payload: Record<string, string | number | boolean> = {
        address: address,
        network: blockchain.bcApiLiteral,
    };

    //if isn't native currency, specify token
    if (!token.is_native) {
        payload.token = token.iso
    }

    const response = await request.get(
        'https://devzapada.deltaplan.pro/transactions/balance',
        { params: payload }
    );

    const responseBody = await response.json().catch(() => null);
    const status = response.status();

    // Normalize output
    if (typeof responseBody === 'string' || typeof responseBody === 'number') {
        return {
            success: true,
            balance: parseFloat(responseBody as string),
            error: null,
            statusCode: 200
        };
    }

    // If it’s the error object
    return {
        success: false,
        balance: null,
        error: responseBody?.message || 'Unknown error',
        statusCode: responseBody?.statusCode || null
    };
}