const { test,expect } = require("@playwright/test")
test('Get last product',async({page})=>{
await page.goto('https://www.saucedemo.com/');
await page.locator('#user-name').fill('standard_user');
await page.locator('#password').fill('secret_sauce');
await page.locator('#login-button').click();
await expect(page).toHaveURL(/inventory/);
await page.locator('#add-to-cart-sauce-labs-backpack').click();
await page.locator('.shopping_cart_link').click();
await page.locator('#checkout').click();
await page.locator('#first-name').fill('John');
await page.locator('#last-name').fill('Smith');
await page.locator('#postal-code').fill('560068');
await page.locator('#continue').click();
await expect(page.locator('.summary_subtotal_label'))
    .toHaveText('Item total: $29.99');

await expect(page.locator('.summary_tax_label'))
    .toHaveText('Tax: $2.40');

await expect(page.locator('.summary_total_label'))
    .toHaveText('Total: $32.39');

await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
await page.locator('#finish').click();
await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
await page.locator('#back-to-products').click();

})
