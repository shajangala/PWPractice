// custom fixtures-User defined fixtures 

import {test as base,expect} from '@playwright/test';

const test=base.extend({
testUser: async({},use)=>
{
    await use({username:'tomsmith',password:'SuperSecretPassword!'});
},
loggedInPage:async({page,testUser},use)=>
       {
                await page.goto('https://the-internet.herokuapp.com/login');
                await page.locator('#username').fill(testUser.username);
                await page.locator('#password').fill(testUser.password);
                await page.locator('button[type="submit"]').click();

                await use(page);

                await page.getByRole('link',{name:'logout'}).click();

       },
});

test('Test1',async({loggedInPage})=>
{
    await expect(loggedInPage).toHaveURL(/secure/);
     
});

test('Test2',async({loggedInPage})=>
{
     await expect(loggedInPage.locator('#flash')).toContainText('You logged into a secure area!');
});

test('Test3',async({page})=>
{
     await page.goto('https://the-internet.herokuapp.com/secure');
     await expect(page).toHaveURL(/login/);
});