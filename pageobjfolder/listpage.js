const { test,expect } = require('@playwright/test');

class ListPage {
    constructor(page) {

        this.page= page;
        this.cart= page.locator("select.product_sort_container");
        this.itemNames= page.locator(".inventory_item_name");
        this.itemDesc=page.locator(".inventory_item_description");
        this.cartLink=page.locator(".shopping_cart_link");
        this.menu=page.getByRole("button", {name:"Open Menu"})
        this.logout=page.getByRole("link", {name:"Logout"})
    }

    async getscreenshot(){
        await this.page.screenshot({path: 'myfirstscreenshot.png'},{fullPage: true});
    }   

    async verifyTitle(){
        await expect(this.page).toHaveTitle("Swag Labs");
    }

    async sortCart(expectedResultForHighToLow){
        await this.cart.selectOption("hilo");
        const actualResult = await this.itemNames.allTextContents();
        console.log("Actual Result: " + actualResult);
        expect(actualResult).toEqual(expectedResultForHighToLow);
        await this.itemDesc.filter({hasText:"Test.allTheThings() T-Shirt (Red)"}).getByRole("button", {name:"Add to cart"}).click();
        await this.page.waitForLoadState('networkidle');
        await expect(this.cartLink).toHaveText("1");
        await this.menu.click();
        await this.logout.click();
    }

    async asyncwaitIdle(){
        await this.page.waitForLoadState('networkidle');
    }

    // async lowToHigh(){
    //     await this.cart.selectOption("lohi");
    // }
}

module.exports = { ListPage };
