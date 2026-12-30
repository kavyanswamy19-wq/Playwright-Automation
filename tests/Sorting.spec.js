const { test,expect } = require("@playwright/test")
test('Add product to cart',async({page})=>{
     await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
await page.locator('#login-button').click();
 await expect(page).toHaveURL(/inventory/);
 await page.locator('.product_sort_container').selectOption('lohi');
 await expect(page.locator('.inventory_item_name').first()).toHaveText('Sauce Labs Onesie');
  await expect(page.locator('.inventory_item_price').first()).toHaveText('$7.99');
 
})