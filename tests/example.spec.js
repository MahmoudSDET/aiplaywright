// @ts-check
const { test, expect } = require('./fixtures/base.fixture');

test('Offers page should load successfully', async ({ offersPage }) => {
  await expect(offersPage.page).toHaveURL(/offers/);
  await expect(offersPage.table).toBeVisible();
});
