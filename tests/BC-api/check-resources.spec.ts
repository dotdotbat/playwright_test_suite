import { APIRequestContext, APIResponse, expect, test } from "playwright/test";

//todo:obtain blockchain:currencies list
const blockchains = {
    'Bitcoin': ['Bitcoin'],
    'Binance': ['USDT', 'USDC'],
}


test.describe.skip('Check resorces endpoint', () => {
    test.skip('refuses an unauthorized connection', async ({request})=>{
        request = remove_header(request, "x-api-key");
        //send request
        const response = await check_resources( request, "Bitcoin", "Bitcoin", "examplewalletaddress");
        expect(response.OK()).
    });
    test.describe('identifies that a wallet has insufficient balance for a transaction', () => {
        test.skip('Blockchain wallet with 0 currency', async ({page})=>{
        //obtain a wallet with 0 funds
        //send request
        //expect not enough resources error
        });
    });
    
    test.skip('identifies that the wallet has sufficient resorces for a transaction', async ({page})=>{
        //obtain a wallet with sufficient resources
        //send request
        //expect success
    });
    test.skip('returns an error when the wallet doesnt exist', async ({page})=>{
        //get non existant wallet address
        //send request
        //expect failure.
    });
});


function remove_header(request: APIRequestContext, header_name: string): import("playwright-core").APIRequestContext {
    throw new Error("Function not implemented.");
}

async function check_resources(request: APIRequestContext, blockchain: string, currency: string, walletAddress: string):Promise<APIResponse> {
    throw new Error("Function not implemented.");
}

