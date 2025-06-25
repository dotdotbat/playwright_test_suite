import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
require("dotenv").config()

test.beforeEach(async ({ page }) => {

    await page.goto('https://devploua.deltaplan.pro/table/blockchain');
}) ;

test.describe("Blockchain table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Blockchain', exact: true })).toBeVisible();
        }
        catch{
            await page.getByText('chevron_right System Settings').click();
        }

        await page.getByRole('link', { name: 'Blockchain', exact: true }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/blockchain')
    });

    test('Has all columns', async ({ page }) => {        
        await test.step('Filter rows to entry with known values',async () => {
            await page.goto("https://devploua.deltaplan.pro/table/blockchain?page=1&pageSize=25&filterModel%5Bid%5D%5BfilterType%5D=number&filterModel%5Bid%5D%5Btype%5D=equals&filterModel%5Bid%5D%5Bfilter%5D=8")
        });

        await test.step('Number',async ()=>{
            await expect(page.getByText('#', {exact:true})).toBeVisible();
            await expect(page.getByRole('link', { name: '8' })).toBeVisible();
        });
        
        await test.step('Title',async ()=>{
            await expect(page.getByText('Title', { exact: true })).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'Polygon', exact: true })).toBeVisible();
        });
        
        await test.step('ISO',async ()=>{
            await expect(page.getByText('ISO')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'POL', exact: true })).toBeVisible();
        });
        
        await test.step('Token Standard',async ()=>{
            await expect(page.getByText('Token Standard')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'ERC-' })).toBeVisible();
        });
        
        await test.step('Compatibility',async ()=>{
            await expect(page.getByText('Compatibility')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'evm' })).toBeVisible();
        });
        
        await test.step('Decimals',async ()=>{
            await expect(page.getByText('Decimals')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: '18' })).toBeVisible();
        });
        
        await test.step('Minor Unit',async ()=>{
            await expect(page.getByText('Minor Unit')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: 'wei' })).toBeVisible();
        });

        await scroll_to_reveal_rest_of_the_table(page);
        
        await test.step('Address RegExp',async ()=>{
            await expect(page.getByText('Address RegExp')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: '^0x[a-fA-F0-9]{40}$' })).toBeVisible();
        });
        
        await test.step('Explorer Wallet URL',async ()=>{
            await expect(page.getByText('Explorer Wallet URL')).toBeVisible();
            await expect(page.getByRole('link', { name: 'https://polygonscan.com/address/{%id%}' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('https://polygonscan.com/address/{%id%}');
        });
        
        await test.step('Explorer TX URL',async ()=>{
            await expect(page.getByText('Explorer TX URL')).toBeVisible();
            await expect(page.getByRole('link', { name: 'https://polygonscan.com/tx/{%' })).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('https://polygonscan.com/tx/{%id%}');
        });

        
        await test.step('Block Confirmations',async ()=>{
            await expect(page.getByText('Block Confirmations')).toBeVisible();
            await expect(page.getByRole('gridcell', { name: '0', exact: true })).toBeVisible();
        });
        
        await test.step('Active',async ()=>{
            await expect(page.getByText('Active')).toBeVisible();
            await expect(page.getByRole('checkbox', { name: 'Press SPACE to toggle cell' })).toBeChecked();
        });
        
        await test.step('Currencies',async ()=>{
            await expect(page.getByRole('grid').getByText('Currencies')).toBeVisible();
            await expect(page.getByRole('grid')).toContainText('POL, USDT, USDC');
        });
     
    }) 
})