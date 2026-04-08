import { test, expect } from '@playwright/test';
import path from 'path';

const url = 'file://' + path.resolve(__dirname, '../index.html');

test('successful login', async ({ page }) => {
  await page.goto(url);

  await page.locator('#username').fill('admin');
  await page.locator('#password').fill('1234');
  await page.locator('#login-btn').click();

  await expect(page.locator('#success')).toBeVisible();
});

test('failed login', async ({ page }) => {
  await page.goto(url);

  await page.locator('#username').fill('admin');
  await page.locator('#password').fill('wrong');
  await page.locator('#login-btn').click();

  await expect(page.locator('#error')).toBeVisible();
});