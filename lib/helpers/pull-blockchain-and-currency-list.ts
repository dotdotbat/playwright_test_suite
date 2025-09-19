import fetch from 'node-fetch';
import { promises as fs } from 'fs';
import path from 'path';
import * as dotenv from 'dotenv';
import { getBearerTokenFromJsonFile } from './get_Bearer_token_from_context';
import { memoizedBlockchainWithCurrencies } from '../memo/blockchains_and_currencies';
import { expect } from 'playwright/test';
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
    decimals: number;//should be ignored, the decimals are better taken directly from the link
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
    decimals: number;//it better not be null!
    contract_address: string | null;
    is_active: number;
    blockchain: ApiBlockchain;
    currency: ApiCurrency;
}

interface ApiResponse {
    rows: ApiRow[];
}

export interface LinkedCurrency extends ApiCurrency {
    link_id: number;
    is_native: number;
    contract_address: string | null;
    decimals: number;
}

export interface Blockchain extends ApiBlockchain {
    /** The ISO code of the native currency for this blockchain (e.g., 'ETH' for 'Ethereum'). */
    native_currency: LinkedCurrency;
    /** The literal string required by the BC API. */
    bcApiLiteral: string;
    currencies: Record<string, LinkedCurrency>;
    isTestnet: boolean;
}

export type BlockchainLookup = Record<string, Blockchain>;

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
function transformLinksToLookups(rows: ApiRow[]): BlockchainLookup {
    const blockchainsByISO: BlockchainLookup = {};
    const blockchain_links = rows.filter(row=> row.blockchain.iso != "Fiat")
    const active_rows = blockchain_links.filter(row => row.is_active);
    const native_rows = active_rows.filter(row => row.is_native)
    
    for (const native_row of native_rows) { //create all the blockchains from native currencies
        const testnets = ["SOL-DEV", "TONT", "TBTC", "HETH", "TRON-NILE"]
        if (!native_row.decimals){
            throw new Error(`Expected decimals to be present in every currency link, but ${native_row.blockchain.iso} > ${native_row.currency.iso} doesn't`)
        }
        blockchainsByISO[native_row.blockchain.iso] = {

            isTestnet:testnets.includes(native_row.blockchain.iso),
            ...native_row.blockchain,
            bcApiLiteral: getAPIBlockchainLiteral(native_row.blockchain.title),
            currencies:{},
            native_currency: {
                ...native_row.currency,
                is_native: native_row.is_native,
                link_id: native_row.id,
                contract_address: native_row.contract_address,
                decimals: native_row.decimals
            },
        }
    }
    console.log(`created ${Object.entries(blockchainsByISO).length} blockchains`)
    for (const active_row of active_rows) {//populate the created blockchains with currencies
        if (!active_row.decimals){
            throw new Error(`Expected decimals to be present in every currency link, but ${active_row.blockchain.iso} > ${active_row.currency.iso} doesn't`)
        }
        blockchainsByISO[active_row.blockchain.iso].currencies[active_row.currency.iso] = {
            ...active_row.currency,
            is_native: active_row.is_native,
            link_id: active_row.id,
            contract_address: active_row.contract_address,
            decimals: active_row.decimals
        }
    }
    console.log('Data transformation complete.');
    return blockchainsByISO;
}

/**
 * Writes the structured data to a TypeScript file that exports the lookups as a constant.
 */
async function saveLookupsToTsFile(data: BlockchainLookup, filePath: string): Promise<void> {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    const fileContent = `
// This file is auto-generated by a script. Do not edit manually.
import type { BlockchainLookup } from "../helpers/pull-blockchain-and-currency-list";

export const memoizedBlockchainWithCurrencies: BlockchainLookup = ${JSON.stringify(data, null, 2)};
`;
    await fs.writeFile(filePath, fileContent.trim());
    console.log(`✅ Successfully wrote processed data to ${filePath}`);
}

// --- 3. SCRIPT ORCHESTRATOR ---

/**
 * Orchestrates the process of fetching, transforming, and saving data.
 */
export async function generateBlockchainCurrencyLookup() {
    console.log('Starting script to generate blockchain-currency lookup...');
    try {
        const apiResponse = await fetchBlockchainCurrencyLinks();
        const lookupData = transformLinksToLookups(apiResponse.rows);
        await saveLookupsToTsFile(lookupData, OUTPUT_FILE_PATH_TS);
    } catch (error) {
        console.error('❌ An error occurred during the process:', error);
        process.exit(1);
    }
}



/**
 * Retrieves and builds a rich Blockchain object for a given ISO code.
 * @param iso The ISO code of the blockchain (e.g., 'ETH').
 * @returns The fully constructed Blockchain object.
 */
export function getBlockchainByISO(iso: string): Blockchain {
    const apiBlockchainData = memoizedBlockchainWithCurrencies[iso];
    if (!apiBlockchainData) {
        throw new Error(`Blockchain with ISO '${iso}' not found in lookups.`);
    }
    return memoizedBlockchainWithCurrencies[iso];
}

/**
 * Converts a blockchain title from the first API to the literal used by the second API.
 * @param title The title of the blockchain (e.g., 'The Open Network').
 * @returns The API literal for the second API (e.g., 'ton').
 */
function getAPIBlockchainLiteral(title: string): string {
    const titleToApiLiteral: Record<string, string> = {
        'binance smart chain': 'binance',
        'the open network': 'ton',
        'ton testnet': "tonTestnet",
        'tron-nile': 'nile',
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
    const blockchainsByISO = memoizedBlockchainWithCurrencies;
    // Get all keys and filter out 'Fiat' as it's not a real blockchain.
    return Object.keys(blockchainsByISO).filter(iso => iso !== 'Fiat');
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