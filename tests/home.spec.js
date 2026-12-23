const{test,expect} = require('@playwright/test');

test('Verify SauceDemo login page',async({page})=>
{
    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveTitle('Swag Labs');
    await expect(page.locator("//input[@placeholder = 'Username']")).toBeVisible();
    
})