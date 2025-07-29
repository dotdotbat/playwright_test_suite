import type { APIRequestContext } from '@playwright/test'
import { get_Bearer_token_from_context } from '../admin/get_Bearer_token_from_context'

export interface APIWalletBalanceRow {
  uuid: string
  subject: string
  subject_id: string
  blockchain_id: number
  currency_id: number
  sum: string
  created_at: string
  is_actual: number
  is_recalculated: number
  external_relations_counts: any[]
  wallet: { /* ... */ }
  subjectable: { /* ... */ }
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
  sortDescBySum = false
): Promise<APIWalletBalanceRow[]> {
  const token = await get_Bearer_token_from_context(request)

  // Build filterModel dynamically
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
    : []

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
