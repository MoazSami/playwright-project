import { test, expect } from '@playwright/test';

test('successful login', async ({ page }) => {
  await page.goto('https://gulfterminal.com/pmo/LandingPage/DemoLogin');

   await page.locator('#identifireInp').fill('123456');
  await page.locator('[aria-label="كلمة المرور"]').fill('12345678');
  await page.locator('[aria-label="submit"]').click();

  await expect(page).toHaveURL('https://gulfterminal.com/pmo/Home');
});

test('failed login', async ({ page }) => {
  await page.goto('https://gulfterminal.com/pmo/LandingPage/DemoLogin');

  await page.locator('#identifireInp').fill('123456');
  await page.locator('[aria-label="كلمة المرور"]').fill('123445678');
  await page.locator('[aria-label="submit"]').click();

  await expect(page.locator('li')).toBeVisible();

});