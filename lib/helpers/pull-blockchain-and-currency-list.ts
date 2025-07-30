//this is ai generated. And heavily corrected by me. But yes, AI generated. Thats why the variable and function naming is vague shit. 
import fetch from 'node-fetch';
import { promises as fs } from 'fs';
import path from 'path';
import * as dotenv from 'dotenv';
import { getBearerTokenFromJsonFile } from './get_Bearer_token_from_context';

dotenv.config();



// --- 1. TYPE DEFINITIONS ---
// Types based on the API response structure

interface ApiBlockchain {
    id: number;
    title: string;
    iso: string;
    token_standard: string | null;
    decimals: number;
    is_active: number;
    // Add any other blockchain properties you need
}

interface ApiCurrency {
    id: number;
    title: string;
    iso: string;
    is_active: number;
    // Add any other currency properties you need
}

// Represents a single item in the "rows" array from the API
interface ApiRow {
    id: number; // This is the link's unique ID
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

// Represents the entire API response
interface ApiResponse {
    rows: ApiRow[];
}


// --- 2. OUTPUT STRUCTURE DEFINITIONS ---
// These types define the shape of our final JSON file

// Represents a currency linked to a specific blockchain
interface LinkedCurrency {
    // Contains all properties from the currency object
    id: number;
    title: string;
    iso: string;
    // Contains properties specific to the link
    link_id: number;
    is_native: number;
    contract_address: string | null;
}

// Represents a blockchain linked to a specific currency
interface LinkedBlockchain {
    // Contains all properties from the blockchain object
    id: number;
    title: string;
    iso: string;
    // Contains properties specific to the link
    link_id: number;
    is_native: number;
    contract_address: string | null;
}

// The final structure for our blockchain lookup table
type BlockchainLookup = Record<string, ApiBlockchain & { currencies: LinkedCurrency[] }>;

// The final structure for our currency lookup table
type CurrencyLookup = Record<string, ApiCurrency & { blockchains: LinkedBlockchain[] }>;

// The final JSON file structure
interface OutputFile {
    blockchainsById: BlockchainLookup;
    currenciesById: CurrencyLookup;
}


// --- 3. MAIN FUNCTION ---

async function fetchAndProcessData() {
    console.log('Starting data fetch and processing...');

    // Get credentials securely from environment variables
    const API_URL = "https://devploua.deltaplan.pro/api/grid/blockchainCurrencyLink";
    const API_AUTH_TOKEN = "Basic YWRtaW46a0cwYUNnS1prenAxcjI4SW95djE=";
    const API_XSRF_TOKEN = "YOUR_DYNAMIC_XSRF_TOKEN_HERE";

    try {
        // Step 1: Fetch data from the API
        console.log(`Fetching data from ${API_URL}...`);
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'accept': 'application/json, text/plain, */*',
                'authorization': API_AUTH_TOKEN,
                'content-type': 'application/json',
                'x-xsrf-token': API_XSRF_TOKEN,
            },
            body: JSON.stringify({ // The body for fetching all rows
                startRow: 0,
                endRow: 500, // Adjust if you have more than 500 records
                filterModel: {},
                sortModel: [],
                token: getBearerTokenFromJsonFile('playwright/.auth/admin.json'),
            }),
        });

        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}: ${response.statusText}`);
        }

        const data: ApiResponse = await response.json();
        console.log(`Successfully fetched ${data.rows.length} records.`);

        // Step 2: Transform the data into the desired lookup structures
        const blockchainsById: BlockchainLookup = {};
        const currenciesById: CurrencyLookup = {};

        for (const row of data.rows) {
            if (!row.is_active){
                continue;
            }
            const { blockchain, currency, id: link_id, ...linkDetails } = row;

            if (!blockchainsById[blockchain.id]) {
                // If this blockchain is not in our map yet, add it.
                blockchainsById[blockchain.id] = {
                    ...blockchain, // Copy all direct properties of the blockchain
                    currencies: [], // Add the new currencies array
                };
            }
            // Add the linked currency to this blockchain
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
                // If this currency is not in our map yet, add it.
                currenciesById[currency.id] = {
                    ...currency, // Copy all direct properties of the currency
                    blockchains: [], // Add the new blockchains array
                };
            }
            // Add the linked blockchain to this currency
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

        // Step 3: Write the transformed data to a JSON file
        const outputData: OutputFile = { blockchainsById, currenciesById };
        const outputFilePath = path.join(__dirname, '..', 'output', 'processedData.json');

        // Ensure the output directory exists
        await fs.mkdir(path.dirname(outputFilePath), { recursive: true });

        // Write the file with pretty printing (2-space indentation)
        await fs.writeFile(outputFilePath, JSON.stringify(outputData, null, 2));

        console.log(`✅ Successfully wrote processed data to ${outputFilePath}`);

    } catch (error) {
        console.error('❌ An error occurred:', error);
    }
}

// Run the main function
fetchAndProcessData();