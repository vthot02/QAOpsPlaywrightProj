class LoginPage {

    constructor(page){

        this.page= page;
        this.username= page.getByPlaceholder("Username");
        this.pasword= page.getByRole("textbox", {name:"password"});
        this.login= page.getByRole("button", {name:"Login"});
    }


    async loginToApp(username,password){
        await this.username.fill(username);
        await this.pasword.fill(password);
        await this.login.click();
        await this.page.waitForLoadState('networkidle');
    }

    async navurl(url){
        await this.page.goto(url);
    }
}

module.exports = { LoginPage };