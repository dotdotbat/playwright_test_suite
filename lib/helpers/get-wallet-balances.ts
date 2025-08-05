import { expect, type APIRequestContext } from '@playwright/test'
import { getBearerTokenFromContext } from './get_Bearer_token_from_context'
import { lookups } from '../memo/blockchains_and_currencies'
import { Blockchain, Currency, getBlockchainByISO, getCurrencyByISO } from './pull-blockchain-and-currency-list'

export interface APIWalletSettings {
  auto: boolean
  seed: string
}

export interface APIWallet {
  uuid: string
  title: string
  description: string | null
  law_type: string
  use_type: string
  moderation: string
  blockchain_id: number
  merchant_id: number
  shop_ids: number[] | null
  address: string
  incoming_priority: number
  outgoing_priority: number
  settings: APIWalletSettings
  created_at: string
  updated_at: string
  is_active: number // Using number for 0 or 1
  external_relations_counts: any[]
}

export interface APISubjectable {
  uuid: string
  title: string
  table: string
}

/**The main interface for a single row in the response */
export interface APIWalletBalanceRow {
  uuid: string
  subject: string
  subject_id: string
  blockchain_id: number
  currency_id: number
  sum: string
  created_at: string
  is_actual: number // Using number for 0 or 1
  is_recalculated: number // Using number for 0 or 1
  external_relations_counts: any[]
  wallet: APIWallet
  subjectable: APISubjectable
}

export interface WalletBalancesResponse {
  rows?: APIWalletBalanceRow[]
}

/**
 * Fetches wallet balances with optional blockchain & currency filters,
 * and an optional descending sort on 'sum'.
 *
 * @param request         Playwright APIRequestContext (authenticated)
 * @param startRow        paging start (default 0)
 * @param endRow          paging end   (default 100)
 * @param blockchainId    optional blockchain_id filter
 * @param currencyId      optional currency_id filter
 * @param sortDescBySum   if true, sorts by 'sum' descending
 */
export async function getWalletBalances(
  request: APIRequestContext,
  startRow = 0,
  endRow = 100,
  blockchainId?: number,
  currencyId?: number,
  sortDescBySum = true,
): Promise<APIWalletBalanceRow[]> {
  const token = await getBearerTokenFromContext(request);

  const filterModel: Record<string, unknown> = {}
  if (blockchainId != null) {
    filterModel.blockchain_id = {
      values: [String(blockchainId)],
      filterType: 'set',
    }
  }
  if (currencyId != null) {
    filterModel.currency_id = {
      values: [String(currencyId)],
      filterType: 'set',
    }
  }

  // Build sortModel if descending sum requested
  const sortModel = sortDescBySum
    ? [{ colId: 'sum', sort: 'desc' }]
    : [{ colId: 'sum', sort: 'asc' }]

  const payload = {
    startRow,
    endRow,
    rowGroupCols: [] as any[],
    valueCols: [] as any[],
    pivotCols: [] as any[],
    pivotMode: false,
    groupKeys: [] as any[],
    filterModel,
    sortModel,
    token,
  }

  const response = await request.post(
    'https://devploua.deltaplan.pro/api/grid/walletBalance',
    {
      headers: { 'Content-Type': 'application/json' },
      data: payload,
    }
  )

  if (!response.ok()) {
    const bodyText = await response.text()
    throw new Error(
      `getWalletBalances failed [${response.status()}]: ${bodyText}`
    )
  }

  const body = (await response.json()) as WalletBalancesResponse
  if (!Array.isArray(body.rows)) {
    throw new Error(
      'Unexpected response shape - “rows” is missing or not an array'
    )
  }

  return body.rows
}

export async function getFattestWalletBalance(
  request: APIRequestContext,
  blockchainId?: number,
  currencyId?: number,
): Promise<APIWalletBalanceRow> {
  const balances = await getWalletBalances(request, 0, 1, blockchainId, currencyId, true);
  expect(balances).toHaveLength(1);
  return balances[0];
}

export async function getSkinniestWalletBalance(
  request: APIRequestContext,
  blockchainId?: number,
  currencyId?: number,
): Promise<APIWalletBalanceRow> {
  const balances = await getWalletBalances(request, 0, 1, blockchainId, currencyId, false);
  expect(balances).toHaveLength(1);
  return balances[0];
}



/**Just the information required for the test */
export interface Wallet {
  address: string;
  balance: number;
  blockchain: Blockchain;
  currency: Currency;
}

const externalWallets = {

}

export async function getWalletWithSufficientBalance(
  request: APIRequestContext,
  blockchainISO: string,
  currencyISO: string,
): Promise<Wallet> {
  const blockchain = getBlockchainByISO(blockchainISO);
  const currency = getCurrencyByISO(currencyISO);
  const devWallet = await getFattestWalletBalance(request, blockchain.id, currency.id);
  const resultWallet: Wallet = {
    address: devWallet.wallet.address,
    balance: parseFloat(devWallet.sum),
    blockchain: blockchain,
    currency: currency,
  };
  return resultWallet
}