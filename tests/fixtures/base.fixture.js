// @ts-check
const base = require('@playwright/test');
const { OffersPage } = require('../pages/OffersPage');
const { LoginPage } = require('../pages/LoginPage');
const { AngularPracticePage } = require('../pages/AngularPracticePage');

/**
 * Custom test fixtures — extends Playwright's base test.
 *
 * Each fixture lazily creates a Page Object, navigates to its URL,
 * and provides it to the test. Cleanup happens automatically.
 *
 * @see https://playwright.dev/docs/test-fixtures
 */
const test = base.test.extend({
    /**
     * OffersPage fixture — auto-navigated.
     * Usage: test('...', async ({ offersPage }) => { ... })
     */
    offersPage: async ({ page }, use) => {
        const offersPage = new OffersPage(page);
        await offersPage.navigate();
        await use(offersPage);
    },

    /**
     * LoginPage fixture — auto-navigated.
     * Usage: test('...', async ({ loginPage }) => { ... })
     */
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await use(loginPage);
    },

    /**
     * AngularPracticePage fixture — auto-navigated.
     * Usage: test('...', async ({ angularPracticePage }) => { ... })
     */
    angularPracticePage: async ({ page }, use) => {
        const angularPracticePage = new AngularPracticePage(page);
        await angularPracticePage.navigate();
        await use(angularPracticePage);
    },
});

const expect = base.expect;

module.exports = { test, expect };
