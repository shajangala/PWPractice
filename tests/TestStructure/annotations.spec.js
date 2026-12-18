//Annotations are labels on a test that change how playwright treats it.

import {test,expect} from '@playwright/test';
test.skip('Test should not run',async({page})=>
{
     await page.goto('https://the-internet.herokuapp.com/login');
     await expect(page.getByRole('heading',{name:'Login Page'})).toBeVisible();
});

test.fixme('Test broken',async({page})=>
{
      await page.goto('https://the-internet.herokuapp.com/login');
      await expect(page).toHaveURL(/loginForm$/);
});

test.fail('Test should fail',async({page})=>
{
     await page.goto('https://the-internet.herokuapp.com/login');
     await expect(page.getByRole('heading',{name:'Login Form'})).toBeVisible();
});

test('Test should not run on Firefox',async({page,browserName})=>
{
    test.skip(browserName==='firefox','Not supported Firefox')  
    await page.goto('https://the-internet.herokuapp.com/login');
    await expect(page.getByRole('heading',{name:'Login Page'})).toBeVisible();
});

test('Login',
    {annotation:{type:'issue',description:'https://Github.com/'}},
    async({page})=>
{
     await page.goto('https://the-internet.herokuapp.com/login');
     await expect(page.getByRole('heading',{name:'Login Page'})).toBeVisible();

});