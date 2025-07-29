import type { APIRequestContext } from '@playwright/test'
import { get_Bearer_token_from_context } from '../admin/get_Bearer_token_from_context'

/**
 * Mirror of the “rows” objects returned by /api/grid/walletBalance
 * (all fields from the API response, in snake_case)
 */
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
    wallet: {
        uuid: string
        title: string
        description: string | null
        law_type: string
        use_type: string
        moderation: string
        blockchain_id: number
        merchant_id: number
        shop_ids: any
        address: string
        incoming_priority: number
        outgoing_priority: number
        settings: any
        created_at: string
        updated_at: string
        is_active: number
        external_relations_counts: any[]
    }
    subjectable: {
        uuid: string
        title: string
        table: string
    }
}

/**
 * The shape of the JSON returned by /api/grid/walletBalance
 */
export interface WalletBalancesResponse {
    rows?: APIWalletBalanceRow[]
}

/**
 * Fetches the full set of wallet‐balance rows, with every property
 * @param request  an authenticated Playwright APIRequestContext
 * @param token    your grid’s XSRF/token string
 * @param startRow paging start (default 0)
 * @param endRow   paging end   (default 100)
 */
export async function getWalletBalances(
    request: APIRequestContext,
    startRow = 0,
    endRow = 100
): Promise<APIWalletBalanceRow[]> {
    const token = await get_Bearer_token_from_context(request)
    const payload = {
        startRow,
        endRow,
        rowGroupCols: [] as any[],
        valueCols: [] as any[],
        pivotCols: [] as any[],
        pivotMode: false,
        groupKeys: [] as any[],
        filterModel: {} as Record<string, unknown>,
        sortModel: [] as any[],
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
        throw new Error('Unexpected response shape – “rows” is missing or not an array')
    }

    return body.rows
}
