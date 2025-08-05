// global-setup.ts

import { generateBlockchainCurrencyLookups } from "../lib/helpers/pull-blockchain-and-currency-list";

async function globalSetup() {
  console.log('--- Running Playwright Global Setup ---');
  await generateBlockchainCurrencyLookups();
  //depends on successful authorization to the admin dashboard
  //so don't activate the global setup unless you are authorized
  console.log('--- Global Setup Complete ---');
}

export default globalSetup;