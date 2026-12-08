import { test, expect } from '@playwright/test';

test('verify amazon page opening', async ({ page }) => {
  await page.goto('https://amazon.in/');

})