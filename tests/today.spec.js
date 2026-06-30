const { test,expect } = require('@playwright/test');
const { login } = require('./reusable');
const { ListPage } = require('../pageobjfolder/listpage');
const {Page}= require('../pageobjfolder/pages');
const data= JSON.parse(JSON.stringify(require('../utils/testData.json')));

let newContext1, newContext2;


test("vendor test1 @priority1", async ({ browser }) => {

    const context= await browser.newContext();
    const page = await context.newPage();


    // Declaring the expected result as an array of product names
    const expectedResultForHighToLow= ["Sauce Labs Fleece Jacket", "Sauce Labs Backpack", "Sauce Labs Bolt T-Shirt", "Test.allTheThings() T-Shirt (Red)", "Sauce Labs Bike Light", "Sauce Labs Onesie"];
    await page.goto(data[0].url);

    await page.getByRole("textbox", {name:"Username"}).fill(data[0].username);
    await page.locator(".form_group #password").fill("giuhguhi");
    await page.pause(2000);
    await page.getByRole("button", {name:"Login"}).click();
});