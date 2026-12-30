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
await page.locator('#last-name').fill('Smith');
await page.locator('#postal-code').fill('560068');
await page.locator('#continue').click();
await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');
})