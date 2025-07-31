// tests/wallet-balances.spec.ts
import { test, expect } from '@playwright/test'
import {
  getWalletBalances,
  getFattestWalletBalance,
  getSkinniestWalletBalance,
  APIWalletBalanceRow,
} from '../../lib/helpers/get-wallet-balances'

test.describe('Get Wallet Balances via admin dashboard API', {tag:"@internal-dev"}, () => {
  test('returns a non-empty array of wallet balance rows', async ({ request }) => {
    const rows = await getWalletBalances(request, 0, 1, 4, 6, true)
    expect(Array.isArray(rows)).toBeTruthy()
    expect(rows.length).toBeGreaterThan(0)
    const first = rows[0] as APIWalletBalanceRow
    expect(first).toHaveProperty('uuid')
    expect(first).toHaveProperty('currency_id')
    expect(typeof first.sum).toBe('string')
    expect(first).toHaveProperty('wallet')
    expect(first.wallet).toHaveProperty('address')
  })
})

test.describe('Wallet Balance Helper Functions', () => {
  test('getFattestWalletBalance returns the highest balance > 0 and matches filters', async ({ request }) => {
    const blockchainId = 8
    const currencyId = 1

    // Fetch the fattest wallet for the given blockchain & currency
    const fattest = await getFattestWalletBalance(request, blockchainId, currencyId)

    // Verify the filters were applied
    expect(fattest.blockchain_id).toBe(blockchainId)
    expect(fattest.currency_id).toBe(currencyId)

    // The fattest should have a positive sum
    const sumNum = parseFloat(fattest.sum)
    expect(sumNum).toBeGreaterThan(0)
  })

  test('getSkinniestWalletBalance returns the lowest balance < 0 and matches filters', async ({ request }) => {
    const blockchainId = 8
    const currencyId = 1

    // Fetch the skinniest wallet for the given blockchain & currency
    const skinniest = await getSkinniestWalletBalance(request, blockchainId, currencyId)

    // Verify the filters were applied
    expect(skinniest.blockchain_id).toBe(blockchainId)
    expect(skinniest.currency_id).toBe(currencyId)

    // The skinniest should have a negative sum
    const sumNum = parseFloat(skinniest.sum)
    expect(sumNum).toBeLessThan(0)
  })

})
