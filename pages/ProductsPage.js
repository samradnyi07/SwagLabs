class ProductsPage{
    constructor(page){
        this.page = page;
        this.title = page.locator('span.title');
        this.productItems = page.locator('.inventory_item');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');
        this.sortDropdown = page.getByTestId('product-sort-container');
        this.cartIcon = page.locator('.shopping_cart_link');
    }

    async getPageTitle(){
        return await this.title.textContent(); 
    }
    async getProductCount(){
        return await this.productItems.count();
    }
    async getProductNames(){
        return await this.productNames.allTextContents();
    }
     async getProductPrices() {
        return await this.productPrices.allTextContents();
    }
    async selectSortingOption(option){
        await this.sortDropdown.selectOption(option);
    }
    async openCart(){
        await this.cartIcon.click();
    }
}
    module.exports = {ProductsPage};
