// @ts-check
const { BasePage } = require('./BasePage');

/**
 * LoginPage — Page Object for the Login Page Practise page.
 *
 * URL: https://rahulshettyacademy.com/loginpagePractise/
 */
class LoginPage extends BasePage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        super(page);
        this.url = 'https://rahulshettyacademy.com/loginpagePractise/';

        // --- Locators ---
        this.usernameInput = page.locator('#username');
        this.passwordInput = page.locator('#password');
        this.signInBtn = page.locator('#signInBtn');
        this.userTypeDropdown = page.locator('select.form-control');
        this.termsCheckbox = page.locator('#terms');
        this.alertMessage = page.locator('.alert-danger');
    }

    // --- Actions ---

    /**
     * Enter username.
     * @param {string} username
     */
    async enterUsername(username) {
        await this.usernameInput.fill(username);
        return this;
    }

    /**
     * Enter password.
     * @param {string} password
     */
    async enterPassword(password) {
        await this.passwordInput.fill(password);
        return this;
    }

    /**
     * Click the Sign In button.
     */
    async clickSignIn() {
        await this.signInBtn.click();
        return this;
    }

    /**
     * Perform a full login with username and password.
     * @param {string} username
     * @param {string} password
     */
    async login(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickSignIn();
        return this;
    }

    /**
     * Select user type from the dropdown.
     * @param {string} userType - visible text of the option
     */
    async selectUserType(userType) {
        await this.userTypeDropdown.selectOption({ label: userType });
        return this;
    }

    /**
     * Accept the terms and conditions checkbox.
     */
    async acceptTerms() {
        await this.termsCheckbox.check();
        return this;
    }

    /**
     * Get the alert/error message text.
     * @returns {Promise<string>}
     */
    async getAlertMessage() {
        return await this.alertMessage.textContent();
    }
}

module.exports = { LoginPage };
