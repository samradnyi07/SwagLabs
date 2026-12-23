 const {test, expect} = require('@playwright/test');
const{POManager} = require('../pages/POManager');

test('LOGIN_001_Verify login with valid credential',async({page})=>
{
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    await loginPage.launchApplication();
    await loginPage.login('standard_user','secret_sauce');
    
})
test('LOGIN_002_Verify login with invalid credentials',async({page})=>
{
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    await loginPage.launchApplication();
    await loginPage.login('Samradnyi','DEshpande');
     const actualError = await loginPage.getErrorMsgText();
     expect(actualError.trim()).toBe(
        'Epic sadface: Username and password do not match any user in this service'
    );
})
test('Verify login with empty fields',async({page})=>
{
    const poManager = new POManager(page);
     const loginPage = poManager.getLoginPage();
    await loginPage.launchApplication();
    await loginPage.login('','');
        const actualError = await loginPage.getErrorMsgText();
     expect(actualError.trim()).toBe('Epic sadface: Username is required');
})

test('Verify login with missing password',async({page})=>
{
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    await loginPage.launchApplication();
    await loginPage.login('Samradnyi','');
    const actualError = await loginPage.getErrorMsgText();
     expect(actualError.trim()).toContain('Epic sadface: Password is required');
})
test('LOGIN_005_Verify login page UI elements', async ({ page }) => {

    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();

    await loginPage.launchApplication();

    await expect(page).toHaveTitle('Swag Labs');
    await expect(loginPage.userNameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.submitButton).toBeVisible();
    await expect(loginPage.submitButton).toBeEnabled();
});