// Tags A tag is a label like @smoke/@regression that you put on a test so that we can run tests using groups by label.

import {test,expect} from '@playwright/test';

test('Login Page Title',{tag:'@smoke'},async({page})=>
{
    await page.goto('https://the-internet.herokuapp.com/login');
    await expect(page.getByRole('heading',{name:'Login Page'})).toBeVisible();
});

test('Valid login checking',{tag:['@smoke','@regression']},async({page})=>
{
           await page.goto('https://the-internet.herokuapp.com/login');
           await page.locator('#username').fill('tomsmith');
           await page.locator('#password').fill('SuperSecretPassword!');
           await page.locator('button[type="submit"]').click();
           await expect(page).toHaveURL(/secure/);
});

test('Invalid password',{tag:'@regression'},async({page})=>
{
          await page.goto('https://the-internet.herokuapp.com/login');
          await page.locator('#username').fill('tomsmith');
          await page.locator('#password').fill('1234');
          await page.locator('button[type="submit"]').click();
          await expect(page.locator('#flash')).toContainText('Your password is invalid!');
});

test('Second checkbox should be checked @regression',async({page})=>
{
       await page.goto('https://the-internet.herokuapp.com/checkboxes');
       await expect(page.getByRole('checkbox').nth(1)).toBeChecked();
});