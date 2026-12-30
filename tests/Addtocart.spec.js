const { test,expect } = require("@playwright/test")
test('Add product to cart',async({page})=>{
     await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
await page.locator('#login-button').click();
  await expect(page).toHaveURL(/inventory/);
  await expect(page.locator('.title')).toHaveText('Products');
  await page.locator('#add-to-cart-sauce-labs-backpack').click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  await page.locator('.shopping_cart_link').click();
  await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack')
await page.getByRole('button', { name: 'Remove' }).click();
await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
await expect(page.locator('.cart_item')).toHaveCount(0);
})