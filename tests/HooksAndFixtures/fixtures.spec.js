// Fixture is a something the playwright prepares for your test and cleans up after it.we can call by name in async({}) it will ready

import {test,expect} from '@playwright/test';

test('Checking the fixtures',async({page,context})=>
{
      await page.goto('https://the-internet.herokuapp.com/login');
      const pageCount=context.pages().length;
      expect(pageCount).toBe(1);
});

test('Printing the browser name',async({page,browserName})=>{
        await page.goto('https://the-internet.herokuapp.com/login');
        console.log(browserName);
        await expect(page.getByRole('heading',{name:'Login Page'})).toBeVisible();     
});

test('API',async({request})=>
{
        const response= await request.get('https://jsonplaceholder.typicode.com/users/1');
        expect(response.status()).toBe(200);
        const body= await response.json();
        console.log(body);
        expect(body.name).toBe('Leanne Graham');
        expect(body.email).toBe('Sincere@april.biz');
});

test('Login works',async({page})=>
{
     await page.goto('https://the-internet.herokuapp.com/login');
     await page.locator('#username').fill('tomsmith');
     await page.locator('#password').fill('SuperSecretPassword!');
     await page.locator('button[type="submit"]').click();
     await expect(page).toHaveURL(/secure/);
});
test('New test with home page',async({page})=>
{
     await page.goto('https://the-internet.herokuapp.com/secure');
     await expect(page).toHaveURL('https://the-internet.herokuapp.com/login');
});