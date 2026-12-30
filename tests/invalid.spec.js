const{test,expect}=require('@playwright/test');
test('login with invalid cred',async({page})=>{
await page.goto('https://www.saucedemo.com/');
await page.locator('#user-name').fill('dddewdewde');
await page.locator('#password').fill('uuhuhuih')
await page.locator('#login-button').click();
await expect(page.locator('[data-test="error"]')).toBeVisible();
await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match');
})