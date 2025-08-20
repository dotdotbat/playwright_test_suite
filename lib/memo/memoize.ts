import { generateBlockchainCurrencyLookups } from "../helpers/pull-blockchain-and-currency-list";

async function memoize() {
  await generateBlockchainCurrencyLookups();//has to be run after admin dashboard authorization
}

await memoize();