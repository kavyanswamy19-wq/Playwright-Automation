const { test,expect } = require("@playwright/test")
test('Get last product',async({page})=>{
await page.goto('https://www.saucedemo.com/');
await page.locator('#user-name').fill('standard_user');
await page.locator('#password').fill('secret_sauce');
await page.locator('#login-button').click();
await expect(page).toHaveURL(/inventory/);
   const productimages = page.locator('.inventory_item_img img');
const count = await productimages.count();
 for(let i=0;i<count;i++){
    const imageSrc= await productimages.nth(i).getAttribute('src');
    console.log(imageSrc);
    expect(imageSrc).not.toBeNull();
    expect(imageSrc).not.toBe();
 }
})