import type { APIRequestContext } from '@playwright/test';

export type GasUnit = 'wei' | 'gwei' | 'ether';

export interface CheckResourcesPayload {
  network: string;
  amount: string;
  token: string | null;
  gasUnits: GasUnit;
  wallets: string[];
}

interface WalletResourceDetails {
  nativeBalance: string;
  tokenBalance: object | null;
  gasLimit: string;
  gasPrice: string;
  estimatedFee: string;
  gasUnits: GasUnit;
  energy: object | null; 
}

interface WalletResourcesResult {
  wallet: string;
  result: 'success' | 'fail' | string;
  resources: WalletResourceDetails;
}

export interface CheckResourcesResponse {
  results: WalletResourcesResult[];
}

/**
 * Checks the required resources for a transaction for a list of wallets.
 *
 * @param {APIRequestContext} request - auth headers are expected to be pre-configured.
 * @param {CheckResourcesPayload} payload
 * @returns {Promise<CheckResourcesResponse>}
 */
export async function checkWalletResourcesForTransaction(
  request: APIRequestContext,
  payload: CheckResourcesPayload
): Promise<CheckResourcesResponse> {
  const url = 'https://devmainzapada.deltaplan.pro/transactions/check-resources';

  const response = await request.post(url, {
    data: payload,
  });

  if (!response.ok()) {
    const errorText = await response.text();
    throw new Error(
      `API request to ${url} failed with status ${response.status()}: ${errorText}`
    );
  }

  return await response.json() as CheckResourcesResponse;
}