import { expect, type APIRequestContext } from '@playwright/test'
import { getBearerTokenFromContext } from './get_Bearer_token_from_context'
import { Blockchain, getBlockchainByISO, LinkedCurrency} from './pull-blockchain-and-currency-list'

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
    '/api/grid/walletBalance',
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
): Promise<APIWalletBalanceRow | null> {
  const balances = await getWalletBalances(request, 0, 1, blockchainId, currencyId, true);
  if (!balances) {
    return null;
  }
  return balances[0];
}

export async function getSkinniestWalletBalance(
  request: APIRequestContext,
  blockchainId?: number,
  currencyId?: number,
): Promise<APIWalletBalanceRow> {
  const requestString = 
  `blockchain id: ${blockchainId},
  currency id: ${currencyId}
  `

  const balances = await getWalletBalances(request, 0, 1, blockchainId, currencyId, false);
  expect(balances, {message:requestString}).toHaveLength(1);
  const first_result = balances[0];
  expect(first_result.wallet.address).toBeTruthy();
  return balances[0];
}



/**Just the information required for the test */
export interface Wallet {
  address: string;
  blockchain: Blockchain;
  balances: Record<string, number>;
}

const externalWallets: Record<string, Wallet[]> = {
  'BTC': [{
    address: "34xp4vRoCGJym3xR7yCVPFHoCNxv4Twseo",
    blockchain: getBlockchainByISO("BTC"),
    balances: {
      "BTC": 248597.58110535,
    },
  }],
  'POL': [{
    address: "0xb19d0c947e331522803Ec018dd44D166997094b7",
    blockchain: getBlockchainByISO("POL"),
    balances: {
      "USDC": 	740000,
    }
  },
  {
    address: "0x7D341e757f893e1a13D40370d0F6065ca9c4777E",
    blockchain: getBlockchainByISO("POL"),
    balances:
    {
      "POL": 77152757.1336,
      "USDT": 896.4984
    },
  },
  ],
  'SOL': [{
    address: "DbeJqfqhUJuTdBmjvEuWiRph4Wgry6hpWt53ZxG6jQv2",//GMuLAbTfRUMwnQG6i6WdK3F2YVhN5VNxxoviqrqbSmUQ pretty stable too
    balances: {
      "SOL":  9965.08802851,
    },
    blockchain: getBlockchainByISO("SOL"),
  },
  {
    address: "5zgGPtncJBgtpbmfyU5V6A59jxUeCtd7oV7U5Xt35Qhx",
    balances: { "USDC": 707530.47536 },
    blockchain: getBlockchainByISO("SOL")
  },
  {
    address: "Q6XprfkF8RQQKoQVG33xT88H7wi8Uk1B1CC7YAs69Gi",
    balances: { "USDT": 338.65881 },//it also has another token account with more usdt, but check resources returns this balance
    blockchain: getBlockchainByISO("SOL")
  }
  ],
  'TON': [{
    address: "UQBCn-qrsH7Kd_4Y0G66nvprwfD49oa-jTxAoXurwR9YJRRp",
    balances: {
      "TON": 8.9037,
      "USDT": 300000,
    },
    blockchain: getBlockchainByISO("TON"),
  }],
  'ETH': [{
    address: "0x48Bb9B14483E43c7726dF702b271D410e7460656",
    balances: {
      "ETH": 0.0498,
      "USDT": 200000000
    },
    blockchain: getBlockchainByISO("ETH"),
  },
  {
    address: "0x804a7934bD8Cd166D35D8Fb5A1eb1035C8ee05ce",
    balances: {
      "ETH": 11.83432250129765747,
      "USDC": 50000000.015,
      "USDT": 25500000.03
    },
    blockchain: getBlockchainByISO("ETH"),
  }
  ],
  'TRON': [{
    address: "TCtVtrdy8sSXGMx1QYUjMrAvau1pduC2Aa",
    balances: {
      "TRX": 224.404288,
      "USDT": 50000003.770001
    },
    blockchain: getBlockchainByISO("TRON"),
  }]
  ,
  'BSC': [{
    address: "0x9EF34a9E740A74385c07e3030beBBa2D562C7872",
    balances: {
      "BNB": 7999999.9919,
    },
    blockchain: getBlockchainByISO("BSC"),
  },
  {
    address: "0x92574A9541B68C1A26DEF936bc7B3645FA5fc0D2",// go ahead and find a holder for 
    //https://bscscan.com/token/0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d?a=0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d
    // and https://bscscan.com/token/0x55d398326f99059ff775485246999027b3197955?a=0x92574A9541B68C1A26DEF936bc7B3645FA5fc0D2
    //which somehow are reconginzed as USDC and USDT
    balances: {
      "USDC": 0.0989999998999,
      "USDT": 0.0989999999,
      "BNB": 0.0109702687999
    },
    blockchain: getBlockchainByISO("BSC"),
  }
  ],
  "SOL-DEV":
    [
      {
        address: 'jYBS6RidbiFH8geRwxQbAjmhraNo4SkkADkdLAbhq1r',
        blockchain: getBlockchainByISO("SOL-DEV"),
        balances: {
          "SOL": 5,
          "USDC": 0,
          "USDT": 0,
        }
      // {
      //   "seedPhrase": "tomato trim general transfer amount forest toilet blossom mercy logic anchor buzz",
      //   "privateKey": "RWWuyUZVSLzPJBD2Pp7ByCHjQmwk8RtTzyPM19KLsyTZvrCvcc2Y2rc55Ubmn4FuwsWBWwPrfwoCU27r2W9tXEp",
      //   "address": "jYBS6RidbiFH8geRwxQbAjmhraNo4SkkADkdLAbhq1r",
      //   "network": "solanaDevnet"
      // }
    }
  ]
}

export function getExternalWalletWithPositiveBalance(blockchain: Blockchain, currency: LinkedCurrency): Wallet {
  // Example hardcoded wallets for test purposes
  if (externalWallets[blockchain.iso]) {
    for (const wallet of externalWallets[blockchain.iso]) {
      if (wallet.balances[currency.iso]) {
        const balanceAmount = wallet.balances[currency.iso];
        if (typeof balanceAmount === 'number' && balanceAmount > 0) {
          return wallet;
        }
      }
    }
  }
  throw new Error(`No test wallet found for ${blockchain.iso} and ${currency.iso}`);
}

export async function getWalletWithPositiveBalance(
  request: APIRequestContext,
  blockchain: Blockchain,
  currency: LinkedCurrency,
): Promise<Wallet> {
  try {
    return getExternalWalletWithPositiveBalance(blockchain, currency);
  } catch (error) {


    const devWallet = (await getFattestWalletBalance(request, blockchain.id, currency.id))!;
    if (!devWallet) {
      expect(false, { message: "Have not found a wallet on dev or in the external wallet list. Please add an external wallet with stable positive balance." }).toBeTruthy();
    }
    let resultWallet: Wallet = {
      address: devWallet.wallet.address,
      balances: {
        [currency.iso]: parseFloat(devWallet.sum),
      },
      blockchain: blockchain,
    };
    expect(resultWallet.balances[currency.iso]).toBeGreaterThan(0);
    return resultWallet
  }
}



