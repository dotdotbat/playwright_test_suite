import {test,expect,Page,BrowserContext} from "@playwright/test";

export async function expect_table_has_at_least_n_data_entries(n: number, page: Page, header_rows_number=2) {
    await expect(page.getByRole("row").nth(n + header_rows_number),`Expect at least ${n} data entries`).toBeVisible({timeout:10000});
}

export async function expect_table_has_exactly_n_data_entries(n: number, page: Page, header_rows_number=2) {
    await expect(page.getByRole("row").first(),`Expect at least ${n} data entries`).toBeVisible({timeout:10000});
    await expect(page.getByRole("row"),`Expect exactly ${n} data entries`).toHaveCount(n+header_rows_number);
}

export async function scroll_to_reveal_rest_of_the_table(page: Page) {
    await page.locator('body').click();
    await page.mouse.wheel(1000,0)//its a fake scroll table, the other columns don't exist until scrolled near the view
}


