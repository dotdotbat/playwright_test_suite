import { test } from "playwright/test";

//todo:obtain blockchain:currencies list
const blockchains = {
    'Bitcoin': ['Bitcoin'],
    'Binance':
}

test.describe.skip('Check resorces endpoint', () => {
    test.skip('refuses an unauthorized connection', async ({request})=>{
        
        test.use({head})
        //remove the x-api-key header from the request 
        //send request
        //expect the request to return an unauthorized error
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
        
    });
});