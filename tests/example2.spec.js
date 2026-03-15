// @ts-check
const { test, expect } = require('./fixtures/base.fixture');

test('Login page should display all fields', async ({ loginPage }) => {
  await expect(loginPage.page).toHaveTitle(/LoginPage Practise/);
  await expect(loginPage.usernameInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.signInBtn).toBeVisible();
});

test.describe('Angular Practice Form', () => {
  test('should display all form fields', async ({ angularPracticePage }) => {
    await expect(angularPracticePage.page).toHaveTitle('ProtoCommerce');
    await expect(angularPracticePage.nameInput).toBeVisible();
    await expect(angularPracticePage.emailInput).toBeVisible();
    await expect(angularPracticePage.passwordInput).toBeVisible();
    await expect(angularPracticePage.iceCreamCheckbox).toBeVisible();
    await expect(angularPracticePage.genderDropdown).toBeVisible();
    await expect(angularPracticePage.studentRadio).toBeVisible();
    await expect(angularPracticePage.employedRadio).toBeVisible();
    await expect(angularPracticePage.dateOfBirth).toBeVisible();
    await expect(angularPracticePage.submitBtn).toBeVisible();
  });

  test('should fill name and verify two-way data binding', async ({ angularPracticePage }) => {
    await angularPracticePage.fillName('John Doe');
    const boundInput = angularPracticePage.page.locator('input[name="name"]').last();
    await expect(boundInput).toHaveValue('John Doe');
  });

  test('should select gender from dropdown', async ({ angularPracticePage }) => {
    await angularPracticePage.selectGender('Female');
    await expect(angularPracticePage.genderDropdown).toHaveValue('Female');
  });

  test('should select employment status radio button', async ({ angularPracticePage }) => {
    await angularPracticePage.selectEmploymentStatus('Employed');
    await expect(angularPracticePage.employedRadio).toBeChecked();
    await expect(angularPracticePage.studentRadio).not.toBeChecked();
  });

  test('should check the ice cream checkbox', async ({ angularPracticePage }) => {
    await expect(angularPracticePage.iceCreamCheckbox).not.toBeChecked();
    await angularPracticePage.checkIceCream();
    await expect(angularPracticePage.iceCreamCheckbox).toBeChecked();
  });

  test('should have Entrepreneur radio button disabled', async ({ angularPracticePage }) => {
    await expect(angularPracticePage.entrepreneurRadio).toBeDisabled();
  });

  test('should set date of birth', async ({ angularPracticePage }) => {
    await angularPracticePage.fillDateOfBirth('1995-06-15');
    await expect(angularPracticePage.dateOfBirth).toHaveValue('1995-06-15');
  });

  test('should fill and submit the complete form', async ({ angularPracticePage }) => {
    await angularPracticePage.fillName('Jane Smith');
    await angularPracticePage.fillEmail('jane@example.com');
    await angularPracticePage.fillPassword('SecurePass123');
    await angularPracticePage.checkIceCream();
    await angularPracticePage.selectGender('Female');
    await angularPracticePage.selectEmploymentStatus('Employed');
    await angularPracticePage.fillDateOfBirth('1990-01-20');
    await angularPracticePage.clickSubmit();

    const alertMsg = angularPracticePage.page.locator('.alert-success');
    await expect(alertMsg).toBeVisible();
    await expect(alertMsg).toContainText('Success');
  });

  test('should enforce minimum length validation on name field', async ({ angularPracticePage }) => {
    await angularPracticePage.fillName('A');
    await angularPracticePage.clickSubmit();
    const validationMsg = angularPracticePage.page.locator('.alert-danger');
    await expect(validationMsg).toBeVisible();
  });
});
