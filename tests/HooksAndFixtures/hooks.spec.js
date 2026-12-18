// Hooks are the functions that run automatically before and after the tests ,so no need to repeat the same code again and again.

import {test,expect} from '@playwright/test';

test.beforeAll(async()=>
{
      console.log("Start of all tests");
});

test.beforeEach(async({page})=>
{
      await page.goto('https://the-internet.herokuapp.com/login');
});

test.afterEach(async({page})=>
{
      const titlePage=await page.title();
      console.log(titlePage);
});

test.afterAll(async()=>
{
     console.log("End of all the tests");
});

test('Heading of the page',async({page})=>
{
    await expect(page.getByRole('heading',{name:'Login Page'})).toBeVisible();
});

test('Valid login',async({page})=>
{
     await page.locator('#username').fill('tomsmith');
     await page.locator('#password').fill('SuperSecretPassword!');
     await page.locator('button[type="submit"]').click();
     await expect(page).toHaveURL(/secure/);
});

test('Invalid password',async({page})=>
{
    await page.locator('#username').fill('tomsmith');
    await page.locator('#password').fill('1234');
    await page.locator('button[type="submit"]').click();
    await expect(page.locator('#flash')).toContainText('Your password is invalid!');
});