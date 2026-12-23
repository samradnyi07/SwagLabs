class ProductsPage{
    constructor(page){
        this.page = page;
        this.title = page.locator('span.title');
        this.productItems = page.locator('.inventory_container');
        this.productNames = page.locator('.inventory_item_name ');
        this.productPrices = page.locator('.inventory_item_price');
        this.sortDropdown = page.getByTestId('product-sort-container');
        this.cartIcon = page.getByRole('button', { name: 'Cart, empty' });
    }

    async getPageTitle(){
        return await this.title.textContent(); 
    }
    
}