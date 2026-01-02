class LoginPage {
    
    selectors = {
        email_tb: $('#email'),
        password_tb: $('#password'),
        login_btn: $('[data-test="login-submit"]'),
        error_box: $('[data-test="login-error"]')
    }

    async open() {
        await browser.url('/auth/login');
    }

    async login(email, password) {
        await this.selectors.email_tb.setValue(email);
        await this.selectors.password_tb.setValue(password);
        await this.selectors.login_btn.click();
    }

}

export default LoginPage;

