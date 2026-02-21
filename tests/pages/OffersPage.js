// @ts-check
const { BasePage } = require('./BasePage');

/**
 * OffersPage — Page Object for the Selenium Practise Offers page.
 *
 * URL: https://rahulshettyacademy.com/seleniumPractise/#/offers
 */
class OffersPage extends BasePage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        super(page);
        this.url = 'https://rahulshettyacademy.com/seleniumPractise/#/offers';

        // --- Locators ---
        this.searchField = page.locator('#search-field');
        this.table = page.locator('table');
        this.tableRows = page.locator('table tbody tr');
        this.pageLinks = page.locator('.pagination li');
    }

    // --- Actions ---

    /**
     * Search for a product in the search field.
     * @param {string} term
     */
    async searchProduct(term) {
        await this.searchField.fill(term);
        return this;
    }

    /**
     * Clear the search field.
     */
    async clearSearch() {
        await this.searchField.clear();
        return this;
    }

    /**
     * Get all visible product names from the table.
     * @returns {Promise<string[]>}
     */
    async getProductNames() {
        return await this.tableRows.locator('td:first-child').allTextContents();
    }

    /**
     * Get the count of visible table rows.
     * @returns {Promise<number>}
     */
    async getRowCount() {
        return await this.tableRows.count();
    }
}

module.exports = { OffersPage };
