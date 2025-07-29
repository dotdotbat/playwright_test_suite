import { test, expect } from '@playwright/test'
import { APIWalletBalanceRow, getWalletBalances } from './get-wallet-balances'


test.describe('Wallet Balances API', () => {

  test('returns a non-empty array of wallet balance rows', async ({ request }) => {
    // 2. call our wrapper
    const rows = await getWalletBalances(request, 0, 1, 4, 6, true)

    // 3. basic shape assertions
    expect(Array.isArray(rows)).toBeTruthy()
    expect(rows.length).toBeGreaterThan(0)

    // 4. spot-check first row
    const first = rows[0] as APIWalletBalanceRow
    expect(first).toHaveProperty('uuid')
    expect(first).toHaveProperty('currency_id')
    expect(typeof first.sum).toBe('string')
    expect(first).toHaveProperty('wallet')
    expect(first.wallet).toHaveProperty('address')
  })

})
