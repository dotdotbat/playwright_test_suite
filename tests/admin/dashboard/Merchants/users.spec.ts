import { test, expect } from '@playwright/test';
import { expect_table_has_at_least_n_data_entries, expect_table_has_exactly_n_data_entries, scroll_to_reveal_rest_of_the_table } from '../../../../util-steps';
import { randomUUID } from 'crypto';
import { create_standard_entity_with_title, delete_all_entities_with_title, delete_entity, does_entity_exist, does_entity_with_title_exist, is_entity_active } from '../api-helpers';
require("dotenv").config()

test.describe("Users table", ()=>{
    test('can be navigated to', async ({page})=>{
        await page.goto('https://devploua.deltaplan.pro/');
        await expect(page.getByRole('heading', { name: 'Home page' })).toBeVisible();
        try{
            await expect(page.getByRole('link', { name: 'Users' })).toBeVisible();
        }catch{
            await page.getByText('chevron_right Merchants').click();
        }
        await page.getByRole('link', { name: 'Users' }).click();
        await expect(page).toHaveURL('https://devploua.deltaplan.pro/table/user');
    });
  
});

test.describe("User", ()=>{
    test('can be created and deleted', async ({page, request})=>{
        const test_title = 'Creation form filling test user';
        await delete_all_entities_with_title(request, 'user', test_title);
        expect(await does_entity_with_title_exist(request, 'user', test_title)).toBeFalsy();
        
        await test.step('open create user dialog', async () => {
            await page.goto("https://devploua.deltaplan.pro/table/user/new");
        });

        await test.step('Fill in details', async () => {
            await page.getByRole('textbox', { name: 'Title' }).fill(test_title);
            await page.getByRole('textbox', { name: 'Email' }).fill(randomUUID() + "@unique.mali");
            await page.getByRole('textbox', { name: 'Description' }).fill('This a user created during an automated test. It should not stick around for long. Unless something went wrong...');
            await page.getByRole('combobox', { name: 'Merchant' }).locator('span').click();
            await page.getByRole('textbox', { name: 'Type here...' }).pressSequentially('Scapegoat merchant');
            await page.getByRole('option', { name: 'Scapegoat merchant' }).click();
            await page.getByRole('combobox', { name: 'Role' }).locator('span').click();
            await page.getByRole('option', { name: 'Signatory' }).click();
        });
        
        await test.step('save', async () => {
            await page.getByRole('button', { name: 'Save' }).click();
        });
        
        await expect(page).not.toHaveURL("https://devploua.deltaplan.pro/table/user/new");
        expect(await does_entity_with_title_exist(request,'user', test_title), {message:"Expected the created user to exist in the database"}).toBe(true);
        
        page.once('dialog', dialog => {
            console.log(`Dialog message: ${dialog.message()}`);
            dialog.accept().catch(() => {});
        });
        await page.getByRole('button', { name: 'Delete' }).click();
        await expect(page).toHaveURL("https://devploua.deltaplan.pro/table/user");

        expect(await does_entity_with_title_exist(request,'user', test_title), {message:"Expected the created user to no longer exist in the database after pressing the deletion button"}).toBe(false);
    })
    
    
    
});