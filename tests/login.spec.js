// @ts-check
import { test, expect } from '@playwright/test';

const baseURL = 'https://practicetestautomation.com/practice-test-login/';
test.describe('Login tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(baseURL);
  });

  test('Positive LogIn test', async ({ page }) => {
    //await page.pause();
    await page.locator('#username').fill('student');
    await page.locator('#password').fill('Password123');
    await page.locator('#submit').click();

    await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/');

    await expect(page.locator('body')).toContainText('Congratulations');
    await expect(page.locator('body')).toContainText('You successfully logged in!');

    const logOutButton = page.getByRole('link', { name: 'Log out' });
    await expect(logOutButton).toBeVisible();


  });

  test('Negative username test', async ({ page }) => {
    await page.locator('#username').fill('Hussain');
    await page.locator('#password').fill('Password123');
    await page.locator('#submit').click();

    const errorMessage = page.locator('#error');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('invalid');

  });

  test('Negative password test', async ({ page }) => {
    await page.locator('#username').fill('student');
    await page.locator('#password').fill('Hussain123');
    await page.locator('#submit').click();
    
    const errorMessage = page.locator('#error');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toHaveText('Your password is invalid!');

  });



});