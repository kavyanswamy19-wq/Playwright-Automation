const { test,expect } = require("@playwright/test")
test('Get last product',async({page})=>{
     await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
await page.locator('#login-button').click();
 await expect(page).toHaveURL(/inventory/);
 await page.pause();
 const productcount=await page.locator('.inventory_item').count();
expect(productcount).toBe(6);
 await expect(page.locator('.inventory_item_name').last()).toHaveText('Test.allTheThings() T-Shirt (Red)');

})