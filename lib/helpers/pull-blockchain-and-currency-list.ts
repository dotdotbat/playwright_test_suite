//this is ai generated.
import fetch from 'node-fetch';
import { promises as fs } from 'fs';
import path from 'path';
import * as dotenv from 'dotenv';
import { getBearerTokenFromJsonFile } from './get_Bearer_token_from_context';
import { lookups } from '../memo/blockchains_and_currencies';
import test, { expect } from 'playwright/test';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { adminDashboardURL } from '../../playwright.config';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
// const __dirname = import.meta.dirname;

dotenv.config();

// --- TYPE DEFINITIONS (Raw data from the source API) ---

interface ApiBlockchain {
    id: number;
    title: string;
    iso: string;
    token_standard: string | null;
    compatibility: string | null;
    minor_unit: string | null;
    address_regexp: string | null;
    explorer_wallet_url: string | null;
    explorer_tx_url: string | null;
    block_confirmations: number;
    external_relations_counts: any[];
    decimals: number;
    is_active: number;
}

interface ApiCurrency {
    id: number;
    title: string;
    iso: string;
    is_active: number;
    external_relations_counts: any[];
}

interface ApiRow {
    id: number;
    blockchain_id: number;
    currency_id: number;
    is_native: number;
    is_for_outgoing: number;
    is_for_incoming: number;
    decimals: number | null;
    contract_address: string | null;
    is_active: number;
    blockchain: ApiBlockchain;
    currency: ApiCurrency;
}

interface ApiResponse {
    rows: ApiRow[];
}

interface LinkedCurrency {
    id: number;
    title: string;
    iso: string;
    link_id: number;
    is_native: number;
    contract_address: string | null;
}

interface LinkedBlockchain {
    id: number;
    title: string;
    iso: string;
    link_id: number;
    is_native: number;
    contract_address: string | null;
}

type BlockchainLookup = Record<string, ApiBlockchain & { currencies: LinkedCurrency[] }>;
type CurrencyLookup = Record<string, ApiCurrency & { blockchains: LinkedBlockchain[] }>;

export interface OutputFileLookups {
    blockchainsByISO: BlockchainLookup;
    currenciesByISO: CurrencyLookup;
}


// --- 1. CONFIGURATION ---
const API_URL = adminDashboardURL + "/api/grid/blockchainCurrencyLink";
const API_AUTH_TOKEN = "Basic YWRtaW46a0cwYUNnS1prenAxcjI4SW95djE=";
const API_MAX_RECORDS = 500;
const OUTPUT_FILE_PATH_TS = path.join(__dirname, '..', 'memo', 'blockchains_and_currencies.ts');
const AUTH_FILE_PATH = 'playwright/.auth/admin.json';


// --- 2. DATA FETCHING AND PROCESSING (No changes needed here) ---

/**
 * Fetches the raw blockchain-currency link data from the admin dashboard API.
 */
async function fetchBlockchainCurrencyLinks(): Promise<ApiResponse> {
    console.log(`Fetching data from ${API_URL}...`);
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'accept': 'application/json, text/plain, */*',
            'authorization': API_AUTH_TOKEN,
            'content-type': 'application/json',
        },
        body: JSON.stringify({
            startRow: 0,
            endRow: API_MAX_RECORDS,
            filterModel: {},
            sortModel: [],
            token: getBearerTokenFromJsonFile(AUTH_FILE_PATH),
        }),
    });
    if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}: ${response.statusText}`);
    }
    const data: ApiResponse = await response.json();
    console.log(`Successfully fetched ${data.rows.length} records.`);
    return data;
}

/**
 * Transforms the raw API data into structured lookup tables.
 */
function transformLinksToLookups(rows: ApiRow[]): OutputFileLookups {
    const blockchainsByISO: BlockchainLookup = {};
    const currenciesByISO: CurrencyLookup = {};

    for (const row of rows) {
        if (!row.is_active) {
            continue;
        }
        const { blockchain, currency, id: link_id, ...linkDetails } = row;
        if (!blockchainsByISO[blockchain.iso]) {
            blockchainsByISO[blockchain.iso] = { ...blockchain, currencies: [] };
        }
        blockchainsByISO[blockchain.iso].currencies.push({
            iso: currency.iso,
            title: currency.title,
            id: currency.id,
            link_id: link_id,
            is_native: linkDetails.is_native,
            contract_address: linkDetails.contract_address,
        });
        if (!currenciesByISO[currency.iso]) {
            currenciesByISO[currency.iso] = { ...currency, blockchains: [] };
        }
        currenciesByISO[currency.iso].blockchains.push({
            iso: blockchain.iso,
            title: blockchain.title,
            id: blockchain.id,
            link_id: link_id,
            is_native: linkDetails.is_native,
            contract_address: linkDetails.contract_address,
        });
    }
    console.log('Data transformation complete.');
    return { blockchainsByISO, currenciesByISO };
}

/**
 * Writes the structured data to a TypeScript file that exports the lookups as a constant.
 */
async function saveLookupsToTsFile(data: OutputFileLookups, filePath: string): Promise<void> {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    const fileContent = `
// This file is auto-generated by a script. Do not edit manually.
import type { OutputFileLookups } from "../helpers/pull-blockchain-and-currency-list";

export const lookups: OutputFileLookups = ${JSON.stringify(data, null, 2)};
`;
    await fs.writeFile(filePath, fileContent.trim());
    console.log(`✅ Successfully wrote processed data to ${filePath}`);
}

// --- 3. SCRIPT ORCHESTRATOR ---

/**
 * Orchestrates the process of fetching, transforming, and saving data.
 */
export async function generateBlockchainCurrencyLookups() {
    console.log('Starting script to generate blockchain-currency lookups...');
    try {
        const apiResponse = await fetchBlockchainCurrencyLinks();
        const lookupData = transformLinksToLookups(apiResponse.rows);
        await saveLookupsToTsFile(lookupData, OUTPUT_FILE_PATH_TS);
    } catch (error) {
        console.error('❌ An error occurred during the process:', error);
        process.exit(1);
    }
}


// --- 4. REFACTORED DOMAIN MODELS & HELPERS ---

// REFACTORED: This is the rich `Blockchain` object you'll use throughout your project.
export interface Blockchain extends ApiBlockchain {
    /** The ISO code of the native currency for this blockchain (e.g., 'ETH' for 'Ethereum'). */
    native_currency_iso: string;
    /** A list of ISO codes for all currencies supported on this blockchain. */
    currency_isos: string[];
    /** The literal string required by the second API. */
    bcApiLiteral: string;
}

// REFACTORED: This is the `Currency` object, which is an alias for now but can be extended later.
export interface Currency extends ApiCurrency { }


/**
 * Retrieves and builds a rich Blockchain object for a given ISO code.
 * @param iso The ISO code of the blockchain (e.g., 'ETH').
 * @returns The fully constructed Blockchain object.
 */
export function getBlockchainByISO(iso: string): Blockchain {
    const { blockchainsByISO } = lookups;
    const apiBlockchainData = blockchainsByISO[iso];

    if (!apiBlockchainData) {
        throw new Error(`Blockchain with ISO '${iso}' not found in lookups.`);
    }

    // Find the native currency from the linked currencies
    const nativeCurrency = apiBlockchainData.currencies.find(c => c.is_native === 1);
    if (!nativeCurrency) {
        throw new Error(`Couldn't find the native currency for '${iso}' Blockchain`);
    }

    return {
        ...apiBlockchainData,
        // REFACTORED: Add native currency ISO. Use nullish coalescing for safety.
        native_currency_iso: nativeCurrency.iso,
        // REFACTORED: Create a simple array of currency ISOs.
        currency_isos: apiBlockchainData.currencies.map(c => c.iso),
        // REFACTORED: Add the API literal.
        bcApiLiteral: getAPIBlockchainTitle(apiBlockchainData.title)
    };
}

/**
 * Retrieves a Currency object for a given ISO code.
 * @param iso The ISO code of the currency (e.g., 'USDT').
 * @returns The Currency object.
 */
export function getCurrencyByISO(iso: string): Currency {
    const { currenciesByISO } = lookups;
    const apiCurrencyData = currenciesByISO[iso];

    if (!apiCurrencyData) {
        throw new Error(`Currency with ISO '${iso}' not found in lookups.`);
    }

    return {
        ...apiCurrencyData,
    };
}

/**
 * Converts a blockchain title from the first API to the literal used by the second API.
 * @param title The title of the blockchain (e.g., 'The Open Network').
 * @returns The API literal for the second API (e.g., 'ton').
 */
function getAPIBlockchainTitle(title: string): string {
    const titleToApiLiteral: Record<string, string> = {
        'binance smart chain': 'binance',
        'the open network': 'ton',
        'ton testnet': "tonTestnet",
        'tron-nile' : 'nile',
    };

    const apiLiteral = titleToApiLiteral[title.toLowerCase()] ?? toCamelCase(title);

    const supportedNetworks = new Set([
        'polygon', 'binance', 'ethereum', 'hardhat', 'tron', 'nile',
        'solana', 'solanaDevnet', 'bitcoin', 'bitcoinTestnet', 'ton', 'tonTestnet'
    ]);

    const failReport = `
    CONFIGURATION ERROR: A blockchain title from our internal lookups was converted to an unsupported API literal.
    DETAILS: The title '${title}' was converted to the API literal '${apiLiteral}', which is not present in the set of supported networks for the 'check-resources' endpoint.
    ACTION: Please update the 'supportedNetworks' set in the test file to include '${apiLiteral}' or correct the conversion logic.
  `;
    expect(supportedNetworks, { message: failReport }).toContain(apiLiteral);

    return apiLiteral;
}

// REFACTORED: New function to get all blockchain ISOs.
/**
 * Returns a list of all available blockchain ISOs, excluding 'Fiat'.
 * @returns An array of blockchain ISO strings.
 */
export function getAllBlockchainISOs(): string[] {
    const { blockchainsByISO } = lookups;
    // Get all keys and filter out 'Fiat' as it's not a real blockchain.
    return Object.keys(blockchainsByISO).filter(iso => iso !== 'Fiat');
}

/**
 * Generates all possible pairs of supported blockchains and their associated currencies.
 * @returns An array of objects, each containing a `blockchain` and a `currency`.
 */
export function getBlockchainCurrencyPairs(include_testnets=false): {
    blockchain: Blockchain;
    currency: Currency;
}[] {
    const testnets = ["SOL-DEV", "TONT", "TBTC", "HETH", "TRON-NILE"]
    const pairs = [];
    // Use the new helper to get a clean list of ISOs to iterate over.
    let blockchainISOs = getAllBlockchainISOs();
    for (const bcISO of blockchainISOs) {
        if (testnets.includes(bcISO)){
            if(!include_testnets){
                continue;
            }
        }
        // Get the rich blockchain object.
        const blockchain = getBlockchainByISO(bcISO);
        // Iterate through the simple list of currency ISOs.
        for (const curISO of blockchain.currency_isos) {
            pairs.push({
                blockchain: blockchain,
                currency: getCurrencyByISO(curISO),
            });
        }
    }
    return pairs;
}

function toCamelCase(input: string): string {
  return input
    .toLowerCase()
    .split(' ')
    .map((word, index) =>
      index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join('');
}