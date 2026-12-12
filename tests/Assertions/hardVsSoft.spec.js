// hard assertion- These are normal expect assertion if it fails next step of the test won't execute.It stops at that moment.
// soft assertion- These assertion won't stop the execution of the test if it fails but at the end it shows the status as failed and records the failed step.

import {test,expect} from '@playwright/test';

test('Soft assertions',async({page})=>
{
     await page.goto('https://the-internet.herokuapp.com/login');
     await expect.soft(page.getByRole('heading',{name:'Login Page',level:2})).toHaveText('Login Page');
     await expect.soft(page.getByRole('heading',{name:'Login Page',level:2})).toHaveText('Login form');
     await expect.soft(page.locator('button[type="submit"]')).toBeVisible();
});

test('Hard assertions',async({page})=>
{
    await page.goto('https://the-internet.herokuapp.com/login');
    await expect(page.getByRole('heading',{name:'Login Page',level:2})).toBeVisible();
    await expect(page.getByRole('heading',{name:'Login Page',level:2})).toHaveText('Login Form');
    await expect(page.locator('button[type="submit"]')).toBeVisible();
});