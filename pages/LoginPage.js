class LoginPage{

    constructor(page){
        this.page = page;
        this.userNameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.locator('#password');
        this.submitButton = page.getByRole('button',{name:'Login'});
        this.errorCloseButton = page.locator('[data-test="error-button"]');
        this.errorMessage = page.locator('[data-test="error"]');

    }

    async launchApplication(){
       await this.page.goto('https://www.saucedemo.com/');
    }
    async enterUserName(username){
        await this.userNameInput.fill(username);
    } 
    async enterPassword(password){
        await this.passwordInput.fill(password);
    }
    async clickLogin(){
        await this.submitButton.click();
    }
    async login(username,password){
        await this.userNameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.submitButton.click();
    }
     async closeErrorMessage() {
        await this.errorCloseButton.click();
    }
    async getErrorMsgText() {
    return await this.errorMessage.textContent();
}

}
module.exports = {LoginPage};