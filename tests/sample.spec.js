const { test,expect } = require('@playwright/test');
const { login } = require('./reusable');

let newContext1, newContext2;

test.describe('smoke tests @detail', () => {
test.beforeEach('login test', async ({ browser }) => {
    newContext1= await login(browser, "standard_user");
    newContext2= await login(browser, "problem_user");
});


test("vendor test1 @priority1", async ({ browser }) => {

    // Declaring the expected result as an array of product names
    const expectedResultForHighToLow= ["Sauce Labs Fleece Jacket", "Sauce Labs Backpack", "Sauce Labs Bolt T-Shirt", "Test.allTheThings() T-Shirt (Red)", "Sauce Labs Bike Light", "Sauce Labs Onesie"];

    // newContext= await login(browser, "standard_user");
    // const context= await browser.newContext();
    const page= await newContext1.newPage();
    await page.goto("https://www.saucedemo.com/inventory.html");
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByRole("textbox", {name:"password"}).fill("secret_sauce");
    await page.getByRole("button", {name:"Login"}).click();

    await page.waitForLoadState('networkidle');
    await page.screenshot({path: 'myfirstscreenshot.png'},{fullPage: true});
    await expect(page).toHaveTitle("Swag Labs");

    await page.locator("select.product_sort_container").selectOption("hilo");
    // await page.locator("select.product_sort_container").selectText("Price (high to low)");

    await page.waitForLoadState('networkidle');

    await page.screenshot({path: 'mysecondsscreenshot.png'},{fullPage: true});

    //Retrieving all the product names in array format
    const actualResult = await page.locator(".inventory_item_name").allTextContents();
    console.log("Actual Result: " + actualResult);
    //Comparing the expected and actual result using expect assertion
    expect(actualResult).toEqual(expectedResultForHighToLow);

    await page.locator(".inventory_item_description").filter({hasText:"Test.allTheThings() T-Shirt (Red)"}).getByRole("button", {name:"Add to cart"}).click();

    await page.waitForLoadState('networkidle');
    await expect(page.locator(".shopping_cart_link")).toHaveText("1");

    //Clicking on Menu
    await page.getByRole("button", {name:"Open Menu"}).click();

    //Clicking on Logout button
    await page.getByRole("link", {name:"Logout"}).click();

});

test("vendor test2 @priority1",async ({ browser }) => {

    // Declaring the expected result as an array of product names
    const expectedResultForHighToLow= ["Sauce Labs Fleece Jacket", "Sauce Labs Backpack", "Sauce Labs Bolt T-Shirt", "Test.allTheThings() T-Shirt (Red)", "Sauce Labs Bike Light", "Sauce Labs Onesie"];

    // newContext= await login(browser, "standard_user");
    // const context= await browser.newContext();
    const page= await newContext1.newPage();
    await page.goto("https://www.saucedemo.com/inventory.html");
    // await page.getByPlaceholder("Username").fill("standard_user");
    // await page.getByRole("textbox", {name:"password"}).fill("secret_sauce");
    // await page.getByRole("button", {name:"Login"}).click();

    await page.waitForLoadState('networkidle');
    await page.screenshot({path: 'myfirstscreenshot.png'},{fullPage: true});
    await expect(page).toHaveTitle("Swag Labs");

    await page.locator("select.product_sort_container").selectOption("hilo");
    // await page.locator("select.product_sort_container").selectText("Price (high to low)");

    await page.waitForLoadState('networkidle');

    await page.screenshot({path: 'mysecondsscreenshot.png'},{fullPage: true});

    //Retrieving all the product names in array format
    const actualResult = await page.locator(".inventory_item_name").allTextContents();
    console.log("Actual Result: " + actualResult);
    //Comparing the expected and actual result using expect assertion
    expect(actualResult).toEqual(expectedResultForHighToLow);

    await page.locator(".inventory_item_description").filter({hasText:"Test.allTheThings() T-Shirt (Red)"}).getByRole("button", {name:"Add to cart"}).click();

    await page.waitForLoadState('networkidle');
    await expect(page.locator(".shopping_cart_link")).toHaveText("1");

    //Clicking on Menu
    await page.getByRole("button", {name:"Open Menu"}).click();

    //Clicking on Logout button
    await page.getByRole("link", {name:"Logout"}).click();

});

test("merchant test1 @priority2",async ({ browser }) => {

    // Declaring the expected result as an array of product names
    const expectedResultForHighToLow= ["Sauce Labs Fleece Jacket", "Sauce Labs Backpack", "Sauce Labs Bolt T-Shirt", "Test.allTheThings() T-Shirt (Red)", "Sauce Labs Bike Light", "Sauce Labs Onesie"];

    // const context= await browser.newContext();
    const page= await newContext2.newPage();
    await page.goto("https://www.saucedemo.com/inventory.html");
    // await page.getByPlaceholder("Username").fill("standard_user");
    // await page.getByRole("textbox", {name:"password"}).fill("secret_sauce");
    // await page.getByRole("button", {name:"Login"}).click();

    await page.waitForLoadState('networkidle');
    await page.screenshot({path: 'myfirstscreenshot.png'},{fullPage: true});
    await expect(page).toHaveTitle("Swag Labs");

    await page.locator("select.product_sort_container").selectOption("hilo");
    // await page.locator("select.product_sort_container").selectText("Price (high to low)");

    await page.waitForLoadState('networkidle');

    await page.screenshot({path: 'mysecondsscreenshot.png'},{fullPage: true});

    //Retrieving all the product names in array format
    const actualResult = await page.locator(".inventory_item_name").allTextContents();
    console.log("Actual Result: " + actualResult);
    //Comparing the expected and actual result using expect assertion
    expect(actualResult).toEqual(expectedResultForHighToLow);

    await page.locator(".inventory_item_description").filter({hasText:"Test.allTheThings() T-Shirt (Red)"}).getByRole("button", {name:"Add to cart"}).click();

    await page.waitForLoadState('networkidle');
    await expect(page.locator(".shopping_cart_link")).toHaveText("1");

    //Clicking on Menu
    await page.getByRole("button", {name:"Open Menu"}).click();

    //Clicking on Logout button
    await page.getByRole("link", {name:"Logout"}).click();

});

test("merchant test2 @priority2",async ({ browser }) => {

    // Declaring the expected result as an array of product names
    const expectedResultForHighToLow= ["Sauce Labs Fleece Jacket", "Sauce Labs Backpack", "Sauce Labs Bolt T-Shirt", "Test.allTheThings() T-Shirt (Red)", "Sauce Labs Bike Light", "Sauce Labs Onesie"];

    // const context= await browser.newContext();
    const page= await newContext2.newPage();
    await page.goto("https://www.saucedemo.com/inventory.html");
    // await page.getByPlaceholder("Username").fill("standard_user");
    // await page.getByRole("textbox", {name:"password"}).fill("secret_sauce");
    // await page.getByRole("button", {name:"Login"}).click();

    await page.waitForLoadState('networkidle');
    await page.screenshot({path: 'myfirstscreenshot.png'},{fullPage: true});
    await expect(page).toHaveTitle("Swag Labs");

    await page.locator("select.product_sort_container").selectOption("hilo");
    // await page.locator("select.product_sort_container").selectText("Price (high to low)");

    await page.waitForLoadState('networkidle');

    await page.screenshot({path: 'mysecondsscreenshot.png'},{fullPage: true});

    //Retrieving all the product names in array format
    const actualResult = await page.locator(".inventory_item_name").allTextContents();
    console.log("Actual Result: " + actualResult);
    //Comparing the expected and actual result using expect assertion
    expect(actualResult).toEqual(expectedResultForHighToLow);

    await page.locator(".inventory_item_description").filter({hasText:"Test.allTheThings() T-Shirt (Red)"}).getByRole("button", {name:"Add to cart"}).click();

    await page.waitForLoadState('networkidle');
    await expect(page.locator(".shopping_cart_link")).toHaveText("1");

    //Clicking on Menu
    await page.getByRole("button", {name:"Open Menu"}).click();

    //Clicking on Logout button
    await page.getByRole("link", {name:"Logout"}).click();

})
});
