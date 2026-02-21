// @ts-check

/**
 * BasePage — Abstract base class for all Page Objects.
 *
 * Contains shared navigation helpers and utility methods
 * that every page can inherit.
 */
class BasePage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
    }

    /**
     * Navigate to the page URL (must be set by subclasses).
     */
    async navigate() {
        if (!this.url) {
            throw new Error('Page URL is not defined. Set this.url in the subclass constructor.');
        }
        await this.page.goto(this.url);
        return this;
    }

    /**
     * Get the current page title.
     * @returns {Promise<string>}
     */
    async getTitle() {
        return await this.page.title();
    }

    /**
     * Get the current page URL.
     * @returns {string}
     */
    getCurrentURL() {
        return this.page.url();
    }

    /**
     * Wait for a specific element to be visible.
     * @param {string} selector
     */
    async waitForElement(selector) {
        await this.page.locator(selector).waitFor({ state: 'visible' });
    }

    /**
     * Take a screenshot and return its buffer.
     * @param {string} [name] - Optional name for the screenshot file.
     */
    async takeScreenshot(name) {
        return await this.page.screenshot({ path: name, fullPage: true });
    }
}

module.exports = { BasePage };
