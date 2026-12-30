
const { test, expect } = require('@playwright/test');

test('Login with valid credentials', async ({ page }) => {

    // Open website
    await page.goto('https://www.saucedemo.com/');

    // Enter username
    await page.locator('#user-name').fill('standard_user');

    // Enter password
    await page.locator('#password').fill('secret_sauce');

    // Click login button
    await page.locator('#login-button').click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory/);

    // Verify page heading
    await expect(page.locator('.title')).toHaveText('Products');

});