const { test,expect } = require("@playwright/test")
test('Get last product',async({page})=>{
await page.goto('https://www.saucedemo.com/');
await page.locator('#user-name').fill('standard_user');
await page.locator('#password').fill('secret_sauce');
await page.locator('#login-button').click();
await expect(page).toHaveURL(/inventory/);
await page.locator('#add-to-cart-sauce-labs-backpack').click();
await page.locator('#add-to-cart-sauce-labs-bike-light').click();

await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
await page.locator('.shopping_cart_link').click();

await expect(page.locator('.cart_item')).toHaveCount(2);
await expect(page.locator('.inventory_item_name').nth(0)).toHaveText('Sauce Labs Backpack');
await expect(page.locator('.inventory_item_name').nth(1)).toHaveText('Sauce Labs Bike Light');
await page.locator('#remove-sauce-labs-backpack').click();
await expect(page.locator('.cart_item')).toHaveCount(1);
await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Bike Light');

})