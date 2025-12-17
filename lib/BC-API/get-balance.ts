import type { APIRequestContext } from '@playwright/test';
import { Blockchain, LinkedCurrency } from '../helpers/pull-blockchain-and-currency-list';

export async function queryWalletTokenBalance(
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
        'https://devmainzapada.deltaplan.pro/transactions/balance',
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

export function smallAmountWithThisManyDecimals(decimals: number): string {
  const amount = "0." + "0".repeat(decimals - 1) + "1";
  return amount;
}