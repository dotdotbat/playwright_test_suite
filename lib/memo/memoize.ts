import { generateBlockchainCurrencyLookup } from "../helpers/pull-blockchain-and-currency-list";

async function memoize() {
  await generateBlockchainCurrencyLookup();//has to be run after admin dashboard authorization
}

await memoize();