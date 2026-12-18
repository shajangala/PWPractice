// test.describe() - groups related tests in a block, like a folder inside a file.
import {test,expect} from '@playwright/test';

test.describe('Login page',()=>
{
    test('Valid login',async({page})=>
    {
           await page.goto('https://the-internet.herokuapp.com/login');
           await page.locator('#username').fill('tomsmith');
           await page.locator('#password').fill('SuperSecretPassword!');
           await page.locator('button[type="submit"]').click();
           await expect(page).toHaveURL(/secure/);
    });

    test('Wrong password',async({page})=>
    {
          await page.goto('https://the-internet.herokuapp.com/login');
          await page.locator('#username').fill('tomsmith');
          await page.locator('#password').fill('1234');
          await page.locator('button[type="submit"]').click();
          await expect(page.locator('#flash')).toContainText('Your password is invalid!');
    });
});

test.describe('Checkboxes page',()=>
{
     test('First checkbox is not checked',async({page})=>
    {
        await page.goto('https://the-internet.herokuapp.com/checkboxes');
        await expect(page.getByRole('checkbox').nth(0)).not.toBeChecked();
    });
});