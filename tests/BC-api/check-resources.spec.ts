import { test, expect, request } from '@playwright/test';
import { CheckResourcesPayload, checkWalletResourcesForTransaction } from '../../lib/BC-API/check-resourses';

/**
 * NOTE: The 'request' object used in these tests is automatically configured
 * with the 'x-api-key' from your playwright.config.ts 'extraHTTPHeaders'.
 */

test.describe.only('POST /transactions/check-resources Endpoint', () => {
  test.describe('when accessed without headers', () => {
    test.use({ extraHTTPHeaders: {} });
    test('refuses an unauthorized connection (401 Unauthorized)', async () => {
      const unauthorizedRequest = await request.newContext();
      const state = unauthorizedRequest.storageState();
      (await state).origins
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

      const body = await response.json();
      expect(body.error).toBe('Unauthorized');
      expect(body.message).toBe('API key is missing');
      expect(response.status()).toBe(401);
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

    // This test expects the function to throw an error. We catch it to make assertions.
    try {
      await checkWalletResourcesForTransaction(request, invalidPayload);
      // If the function doesn't throw, the test fails.
      test.fail(true, 'The API should have returned a 400 Bad Request, but it did not throw an error.');
    } catch (error: any) {
      // Assert on the contents of the thrown error message.
      expect(error.message).toContain('API request to https://devzapada.deltaplan.pro/transactions/check-resources failed with status 400');
      expect(error.message).toContain('Amount must be a valid number string');
    }
  });

  test('identifies that a wallet has sufficient resources for a transaction', async ({ request }) => {
    // ASSUMPTION: This test uses a known public address (e.g., Vitalik Buterin's)
    // that is virtually guaranteed to have sufficient Polygon (MATIC) for gas.
    const payload: CheckResourcesPayload = {
      network: "polygon",
      amount: "1", // A very small amount
      token: "USDC", // Assuming the check is primarily for gas, not the token itself
      gasUnits: "gwei",
      wallets: ["0x0000000000000000000000000000000000001010"] // The most well-funded wallet in existance
    };

    const response = await checkWalletResourcesForTransaction(request, payload);

    expect(response.results[0].wallet).toBe(payload.wallets[0]);
    expect(response.results[0].result).toBe('success');
    expect(response.results[0].resources.estimatedFee).not.toBe('');
  });

  test('identifies that a wallet has insufficient balance for a transaction', async ({ request }) => {
    const payload: CheckResourcesPayload = {
      network: "polygon",
      amount: "9999999999999999999999999999999999999", // too much
      token: "USDC",
      gasUnits: "ether",
      wallets: ["0x000000000000000000000000400000000000dEaD"] // it has 0 USDC, but a lot of other coins. 
    };

    const response = await checkWalletResourcesForTransaction(request, payload);
    const first = response.results[0];
    expect(first.wallet).toBe(payload.wallets[0]);
    expect(first.result).toBe('fail');
  });

  test.fixme('returns a failure for a syntactically invalid wallet address', async ({ request }) => {
    // This payload contains a wallet address that is not a valid hex string.
    const payloadWithInvalidWallet = {
      network: "polygon",
      amount: "100",
      token: "USDC",
      gasUnits: 'wei' as const,
      wallets: ["this-is-not-a-wallet"]
    };

    // We expect a 400 Bad Request error.
    try {
      await checkWalletResourcesForTransaction(request, payloadWithInvalidWallet);
      test.fail(true, 'API should have thrown a 400 error for the invalid wallet format.');
    } catch (error: any) {
      expect(error.message).toContain('failed with status 400');
      // The specific error message may vary, but it should indicate a validation problem.
      expect(error.message.toLowerCase()).toContain('wallet');
    }
  });
});