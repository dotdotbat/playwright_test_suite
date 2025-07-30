import test, { expect } from "playwright/test";
import { create_standard_entity_with_title, delete_all_entities_with_title, delete_entity, is_entity_active } from "../../../lib/helpers/admin-api-helpers";

test.describe('Simple activation and deactivation of enitites', () => {
    
    const testedEntityTypeList = ['merchant', 'shop', 'user'] as const;
    testedEntityTypeList.forEach((testedEntityType)=>{
        test(`${testedEntityType} activation and deactivation`, async ({ page , request}) => {
            test.slow();
            const test_title = `temp ${testedEntityType} for activation and deactivation tests`;
            await delete_all_entities_with_title(request, testedEntityType, test_title);
            const uuid = await create_standard_entity_with_title(request, testedEntityType, test_title);
        
            await test.step(`open the card of the ${testedEntityType} created for this test`, async () => {
                await page.goto(`https://devploua.deltaplan.pro/table/${testedEntityType}/${uuid}`);
            })
            expect(await is_entity_active(request, testedEntityType, uuid), { message: `Created ${testedEntityType} should be active` }).toBeTruthy();
            await page.getByRole('button', { name: 'Deactivate' }).click();
            expect(await is_entity_active(request, testedEntityType, uuid)).toBeFalsy();
            await expect(page.getByRole('button', { name: 'Activate' })).toBeVisible();
            await page.getByRole('button', { name: 'Activate' }).click();
            expect(await is_entity_active(request, testedEntityType, uuid)).toBeTruthy();
            await delete_entity(request, testedEntityType, uuid);
        });
    })
});