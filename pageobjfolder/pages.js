const{LoginPage}=require('./loginpage');
const{ListPage}=require('./listpage');

class Page {

    constructor(page) {

        this.page = page;
            this.loginpage = new LoginPage(this.page);
            this.listpage = new ListPage(this.page);
    }
    //     this.loginpage = new LoginPage(this.page);
    //     this.listpage = new ListPage(this.page);
    // }

    getLoginPage() {
        return this.loginpage;
    }

    getListPage() {
        return this.listpage;
    }

}

module.exports = { Page };