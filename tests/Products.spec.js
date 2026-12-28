const{test,expect} = require('@playwright/test');
const{POManager} = require('../pages/POManager.js');

test('PRODUCT_001_Verify products page after successful login',async({page})=>
{
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    const productPage = poManager.getProductPage();

    //Login
    await loginPage.launchApplication();
    await loginPage.login('standard_user', 'secret_sauce')
    //verify product page
    expect(await productPage.getPageTitle()).toBe('Products');
    await expect (page).toHaveURL(/inventory.html/);
})

test('PRODUCT_002_Verify product names and prices',async({page})=>
{
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    const productPage = poManager.getProductPage();

    await loginPage.launchApplication();
    await loginPage.login('standard_user', 'secret_sauce');

    const productNames = productPage.getProductNames();
    const productPrices = productPage.getProductPrices();

    expect(productNames.length).toBe(6);
    
})