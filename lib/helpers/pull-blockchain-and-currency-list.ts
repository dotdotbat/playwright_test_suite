//this is ai generated. 
import fetch from 'node-fetch';
import { promises as fs } from 'fs';
import path from 'path';
import * as dotenv from 'dotenv';
import { getBearerTokenFromJsonFile } from './get_Bearer_token_from_context';

dotenv.config();

// --- TYPE DEFINITIONS ---
interface ApiBlockchain {
    id: number;
    title: string;
    iso: string;
    token_standard: string | null;
    decimals: number;
    is_active: number;
}
interface ApiCurrency {
    id: number;
    title: string;
    iso: string;
    is_active: number;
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
interface OutputFile {
    blockchainsById: BlockchainLookup;
    currenciesById: CurrencyLookup;
}


// --- 1. CONFIGURATION ---
const API_URL = "https://devploua.deltaplan.pro/api/grid/blockchainCurrencyLink";
const API_AUTH_TOKEN = "Basic YWRtaW46a0cwYUNnS1prenAxcjI4SW95djE=";
const API_XSRF_TOKEN = "YOUR_DYNAMIC_XSRF_TOKEN_HERE"; // This should be dynamically obtained
const API_MAX_RECORDS = 500; // Explicitly define the record limit

const OUTPUT_FILE_PATH = path.join(__dirname, '..', 'memo', 'blockchains_and_currencies.json');
const AUTH_FILE_PATH = 'playwright/.auth/admin.json';


// --- 2. MODULAR FUNCTIONS ---

/**
 * Fetches the raw blockchain-currency link data from the admin dashboard API.
 * @returns {Promise<ApiResponse>} The full API response.
 */
async function fetchBlockchainCurrencyLinks(): Promise<ApiResponse> {
    console.log(`Fetching data from ${API_URL}...`);

    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'accept': 'application/json, text/plain, */*',
            'authorization': API_AUTH_TOKEN,
            'content-type': 'application/json',
            'x-xsrf-token': API_XSRF_TOKEN,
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
 * @param {ApiRow[]} rows - The array of link records from the API.
 * @returns {OutputFile} An object containing the two lookup tables.
 */
function transformLinksToLookups(rows: ApiRow[]): OutputFile {
    const blockchainsById: BlockchainLookup = {};
    const currenciesById: CurrencyLookup = {};

    for (const row of rows) {
        // Skip any links that are not active
        if (!row.is_active) {
            continue;
        }

        const { blockchain, currency, id: link_id, ...linkDetails } = row;

        // --- Populate the blockchainsById lookup ---
        if (!blockchainsById[blockchain.id]) {
            blockchainsById[blockchain.id] = {
                ...blockchain,
                currencies: [],
            };
        }
        blockchainsById[blockchain.id].currencies.push({
            id: currency.id,
            title: currency.title,
            iso: currency.iso,
            link_id: link_id,
            is_native: linkDetails.is_native,
            contract_address: linkDetails.contract_address,
        });

        // --- Populate the currenciesById lookup ---
        if (!currenciesById[currency.id]) {
            currenciesById[currency.id] = {
                ...currency,
                blockchains: [],
            };
        }
        currenciesById[currency.id].blockchains.push({
            id: blockchain.id,
            title: blockchain.title,
            iso: blockchain.iso,
            link_id: link_id,
            is_native: linkDetails.is_native,
            contract_address: linkDetails.contract_address,
        });
    }
    console.log('Data transformation complete.');
    return { blockchainsById, currenciesById };
}

/**
 * Writes the structured data to a JSON file.
 * @param {OutputFile} data - The data to write.
 * @param {string} filePath - The full path to the output file.
 */
async function saveLookupsToFile(data: OutputFile, filePath: string): Promise<void> {
    // Ensure the output directory exists
    await fs.mkdir(path.dirname(filePath), { recursive: true });

    // Write the file with pretty printing (2-space indentation)
    await fs.writeFile(filePath, JSON.stringify(data, null, 2));

    console.log(`✅ Successfully wrote processed data to ${filePath}`);
}


// --- 3. MAIN ORCHESTRATOR ---

/**
 * Orchestrates the process of fetching, transforming, and saving
 * blockchain and currency relationship data.
 */
async function generateBlockchainCurrencyLookups() {
    console.log('Starting script to generate blockchain-currency lookups...');
    try {
        // Step 1: Fetch the data
        const apiResponse = await fetchBlockchainCurrencyLinks();

        // Step 2: Transform the data
        const lookupData = transformLinksToLookups(apiResponse.rows);

        // Step 3: Write the transformed data to a file
        await saveLookupsToFile(lookupData, OUTPUT_FILE_PATH);

    } catch (error) {
        console.error('❌ An error occurred during the process:', error);
        process.exit(1); // Exit with a non-zero code to indicate failure
    }
}

// Run the main function
generateBlockchainCurrencyLookups();