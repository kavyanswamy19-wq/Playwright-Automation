const { test,expect } = require("@playwright/test")
test('Get last product',async({page})=>{
await page.goto('https://www.saucedemo.com/');
await page.locator('#user-name').fill('standard_user');
await page.locator('#password').fill('secret_sauce');
await page.locator('#login-button').click();
await expect(page).toHaveURL(/inventory/);
   await page.locator('.inventory_item_name')
        .filter({ hasText: 'Sauce Labs Backpack' }).click();
const productimage=await page.locator('.inventory_details_img');
await expect(productimage).toBeVisible('src');
 const imageSrc=await productimage.getAttribute('src');
expect(imageSrc).not.toBeNull();
expect(imageSrc).not.toBe();
})