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
        expect(response.ok()).toBe(false);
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

fetch("https://devploua.deltaplan.pro/api/grid/walletBalance", {
  "headers": {
    "accept": "application/json, text/plain, */*",
    "accept-language": "en-US,en;q=0.9,ja;q=0.8",
    "authorization": "Basic YWRtaW46a0cwYUNnS1prenAxcjI4SW95djE=",
    "content-type": "application/json",
    "priority": "u=1, i",
    "sec-ch-ua": "\"Not)A;Brand\";v=\"8\", \"Chromium\";v=\"138\", \"Microsoft Edge\";v=\"138\"",
    "sec-ch-ua-mobile": "?0",
    "sec-ch-ua-platform": "\"Windows\"",
    "sec-fetch-dest": "empty",
    "sec-fetch-mode": "cors",
    "sec-fetch-site": "same-origin",
    "x-xsrf-token": "eyJpdiI6ImpaYmJUTnNlOXY0UGtWY1M2YjZuYkE9PSIsInZhbHVlIjoiamJPNkNzS3pBdW1IMXlqcllVdUZKdzg0U1dLb1p5bU4wU0YyOGFyZ1FsVThJajVsR0t6YWpGS2Q4MS9COUdDS0xBeEY3andmRk5UZ0RmU0ZtMlBBVXdxQVF4eDVwbFQ3RW5Od3NHai85Y3NkTkt3QWdhaGlyQjdwQjNKblI1TXoiLCJtYWMiOiJmYTNlYjRmOWJkMGNiMjMxYTZiNTQ0ZDhmOTEyNzkxMWFkNmRjYzM2MjAwYzRmNGIzMTg5MjE0YWYzNDFkZWY1IiwidGFnIjoiIn0=",
    "cookie": "__ddg1_=EXkLRvZnE6in2YtW2SgH; XSRF-TOKEN=eyJpdiI6ImpaYmJUTnNlOXY0UGtWY1M2YjZuYkE9PSIsInZhbHVlIjoiamJPNkNzS3pBdW1IMXlqcllVdUZKdzg0U1dLb1p5bU4wU0YyOGFyZ1FsVThJajVsR0t6YWpGS2Q4MS9COUdDS0xBeEY3andmRk5UZ0RmU0ZtMlBBVXdxQVF4eDVwbFQ3RW5Od3NHai85Y3NkTkt3QWdhaGlyQjdwQjNKblI1TXoiLCJtYWMiOiJmYTNlYjRmOWJkMGNiMjMxYTZiNTQ0ZDhmOTEyNzkxMWFkNmRjYzM2MjAwYzRmNGIzMTg5MjE0YWYzNDFkZWY1IiwidGFnIjoiIn0%3D; deltaplan_admin_session=eyJpdiI6ImZnSFBlV1JwUXRZRFFvS1A1OWtqOXc9PSIsInZhbHVlIjoiQ1UwYWxyRmdGYUxxMHEydUtuVG5qdHh6bEUvVjI2TnhnM0tCcmJsSjlSdmU5cTlDeVIvV3U1NjZGSWErSmxzRzkyR1VtVnNzWXo1YmJJZ0FXWlFDR3FZTVJWajd1WnFvTU5kdmIzUFV4YS9MUzRlWWM4bTZSbEc0YmVhazFHbzEiLCJtYWMiOiIxNjcyM2U4YzdhNmRmNTcyMDEwYTY5NTI5NGQyOTgwYzdlYmJiM2FjYzI1NTgwYTk1OTc1MDkzMDFhZjRmZGZiIiwidGFnIjoiIn0%3D",
    "Referer": "https://devploua.deltaplan.pro/table/wallet_balance"
  },
  "body": "{\"startRow\":0,\"endRow\":100,\"rowGroupCols\":[],\"valueCols\":[],\"pivotCols\":[],\"pivotMode\":false,\"groupKeys\":[],\"filterModel\":{},\"sortModel\":[],\"token\":\"9HPjHXjIbO2U7H1OQSiM3WSg6zRrgli6QH8l0AbDvuTuRwGTXPrQewBDwkRtGGQt\"}",
  "method": "POST"
});