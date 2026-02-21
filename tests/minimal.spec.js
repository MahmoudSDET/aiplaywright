const { test, expect } = require('@playwright/test');

test('minimal test', async ({ page }) => {
  await page.goto('https://example.com');
  expect(true).toBe(true);
});
