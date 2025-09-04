// tests/wallet-balances.spec.ts
import { test, expect } from '@playwright/test'
import {
  getWalletBalances,
  getSkinniestWalletBalance,
  APIWalletBalanceRow,
  getWalletWithPositiveBalance,
} from '../../lib/helpers/get-wallet-balances'
import { memoizedBlockchainWithCurrencies } from '../../lib/memo/blockchains_and_currencies'

test.describe('Get Wallet Balances via admin dashboard API', { tag: "@internal-dev" }, () => {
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

test.describe('positive Wallet Balance Helper Functions', () => {
  test.describe('get positive wallet can return a wallet for every blockchain currency combo', () => {
    for (const [blockchainISO, blockchain] of Object.entries(memoizedBlockchainWithCurrencies)) {
      if (blockchain.isTestnet) {
        continue;
      }
      test.describe(`get sufficient wallet can return a wallet for ${blockchain.iso}`, () => {
        for (const [currencyISO, currency] of Object.entries(blockchain.currencies)) {
          test(`get sufficient wallet can return a wallet for ${blockchain.iso} and ${currency.iso}`, async ({ request }) => {
            // Fetch the fattest wallet for the given blockchain & currency
            const fattest = await getWalletWithPositiveBalance(request, blockchain, currency)
            // Verify the filters were applied
            expect(fattest.blockchain.iso).toBe(blockchain.iso)
            expect(Object.keys(fattest.balances)).toContain(currency.iso)
            // The fattest should have a positive sum

            expect(fattest.balances[currency.iso]).toBeGreaterThan(0)

          });
        }
      })
    }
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
    expect(sumNum).toBeLessThanOrEqual(0)
  })

})
