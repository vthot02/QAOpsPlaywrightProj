const { test,expect } = require('@playwright/test');
const { LoginPage } = require('../pageobjfolder/loginpage');
const {Page}= require('../pageobjfolder/pages');
const data1= JSON.parse(JSON.stringify(require('../utils/testData.json')));

async function login(browser, username) {

    const context= await browser.newContext();
    const page = await context.newPage();

    // Declaring the expected result as an array of product names
    const expectedResultForHighToLow= data1.expectedResultForHighToLow;

    // await page.goto("https://www.saucedemo.com/");

    const pages=new Page(page);   
    // const loginpage=new LoginPage(page);
    await pages.getLoginPage().navurl(data1[0].url);
    await pages.getLoginPage().loginToApp(username);
    await page.waitForLoadState('networkidle');
    // await page.screenshot({path: 'myfirstscreenshot.png'},{fullPage: true});
    // await expect(page).toHaveTitle("Swag Labs");

    const reusablefilename= `reusable_${username}.json`;
    //Saving cookie information using below step
    await context.storageState({ path: reusablefilename });

    //Creating new context and passing the cookie information to it
    const newContext = await browser.newContext({ storageState: reusablefilename });
    return newContext;
}

module.exports = { login };