import test, { expect, PlaywrightTestArgs, PlaywrightTestOptions, PlaywrightWorkerArgs, PlaywrightWorkerOptions } from "@playwright/test";
import * as allure from "allure-js-commons";
import { memoizedBlockchainWithCurrencies } from "../../lib/memo/blockchains_and_currencies";
import { Blockchain, LinkedCurrency } from "../../lib/helpers/pull-blockchain-and-currency-list";

type BlockchainCurrencyPairCallback = (
  blockchain: Blockchain,
  currency: LinkedCurrency,
  playwrightArgs: PlaywrightTestArgs & PlaywrightTestOptions & PlaywrightWorkerArgs & PlaywrightWorkerOptions
)=>Promise<void>;


function testByBlockchainCurrencies(
  testTitle: string,
  options: { skipTestnets: boolean },
  testCallback : BlockchainCurrencyPairCallback
) {
  test.describe(testTitle, () => {
    for (const [_, blockchain] of Object.entries(memoizedBlockchainWithCurrencies)) {
      if (options.skipTestnets && blockchain.isTestnet) { continue }
      test.describe(blockchain.iso, () => {
        for (const [_, currency] of Object.entries(blockchain.currencies)) {
          test(`BC ${blockchain.iso} > ${currency.iso} ${testTitle}`, async (playwrightArgs) => {
            allure.parameter("BC", blockchain.iso);
            allure.parameter("Curr", currency.iso);
            await testCallback(blockchain, currency, playwrightArgs)
          });
        }
      });
    }
  });
}

testByBlockchainCurrencies(
  "Get transaction by hash",
  {skipTestnets:true},
  async (blockchain, currency, {request})=>
  {
    console.log(blockchain.iso, " > ", currency.iso);
  }
)
