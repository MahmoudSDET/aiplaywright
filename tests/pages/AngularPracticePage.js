// @ts-check
const { BasePage } = require('./BasePage');

/**
 * AngularPracticePage — Page Object for the Angular Practice form.
 *
 * URL: https://rahulshettyacademy.com/angularpractice/
 */
class AngularPracticePage extends BasePage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        super(page);
        this.url = 'https://rahulshettyacademy.com/angularpractice/';

        // --- Locators ---
        this.nameInput = page.locator('input[name="name"]').first();
        this.emailInput = page.locator('input[name="email"]');
        this.passwordInput = page.locator('#exampleInputPassword1');
        this.iceCreamCheckbox = page.locator('#exampleCheck1');
        this.genderDropdown = page.locator('#exampleFormControlSelect1');
        this.studentRadio = page.locator('#inlineRadio1');
        this.employedRadio = page.locator('#inlineRadio2');
        this.entrepreneurRadio = page.locator('#inlineRadio3');
        this.dateOfBirth = page.locator('input[name="bday"]');
        this.submitBtn = page.locator('input[type="submit"]');
        this.twoWayBindingInput = page.locator('.ng-pristine.ng-valid, .ng-dirty.ng-valid').last();
    }

    // --- Actions ---

    async fillName(name) {
        await this.nameInput.fill(name);
        return this;
    }

    async fillEmail(email) {
        await this.emailInput.fill(email);
        return this;
    }

    async fillPassword(password) {
        await this.passwordInput.fill(password);
        return this;
    }

    async checkIceCream() {
        await this.iceCreamCheckbox.check();
        return this;
    }

    async selectGender(gender) {
        await this.genderDropdown.selectOption({ label: gender });
        return this;
    }

    async selectEmploymentStatus(status) {
        const radio = {
            Student: this.studentRadio,
            Employed: this.employedRadio,
            Entrepreneur: this.entrepreneurRadio,
        };
        await radio[status].check();
        return this;
    }

    async fillDateOfBirth(date) {
        await this.dateOfBirth.fill(date);
        return this;
    }

    async clickSubmit() {
        await this.submitBtn.click();
        return this;
    }
}

module.exports = { AngularPracticePage };
