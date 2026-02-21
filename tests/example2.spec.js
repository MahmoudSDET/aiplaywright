// @ts-check
const { test, expect } = require('./fixtures/base.fixture');

test('Login page should display all fields', async ({ loginPage }) => {
  await expect(loginPage.page).toHaveTitle(/LoginPage Practise/);
  await expect(loginPage.usernameInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.signInBtn).toBeVisible();
});
