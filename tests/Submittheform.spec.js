// @ts-check
import { test, expect } from '@playwright/test';
const path = require('path');

test('submiting the form ', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');
  await page.fill('#firstName', 'Hussain');
  await page.fill('#lastName', 'Alhilal');
  await page.fill('#userEmail', 'hussainhe218@gmail.com');
  await page.locator('#gender-radio-1').click();
  await expect(page.locator('#gender-radio-1')).toBeChecked();
  await page.fill('#userNumber', '0595139033');

 await page.locator('#dateOfBirthInput').click();
 await page.locator('#dateOfBirth > div.react-datepicker__tab-loop > div.react-datepicker-popper > div > div > div > div > div:nth-child(2) > div.react-datepicker__month > div:nth-child(3) > div.react-datepicker__day.react-datepicker__day--015').click();

await page.locator('#subjectsInput').fill('Maths');
await page.keyboard.press('Enter');

await page.locator('#hobbies-checkbox-1').check(); 

const filePath = path.join(
  __dirname,
  '..',
  'test-data',
  'WIN_20260423_09_46_58_Pro.jpg'
);

await page.setInputFiles('#uploadPicture', filePath);

await page.fill('#currentAddress', 'Riyadh, Saudi Arabia');

await page.locator('#state').click();
await page.locator('#react-select-3-option-0').click();

await page.locator('#city').click();
await page.locator('#react-select-4-option-0').click();

await page.locator('#submit').click();

await expect(page.locator('#example-modal-sizes-title-lg')).toHaveText('Thanks for submitting the form');
});

