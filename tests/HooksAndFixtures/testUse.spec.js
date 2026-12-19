//test.use() -Changes the settings per test/group without touching the playwright.config.js

import {test,expect} from '@playwright/test';

test.use({baseURL:'https://the-internet.herokuapp.com'});
test('Check heading',async({page})=>
{
    await page.goto('/login');
    await expect(page.getByRole('heading',{name:'Login Page'})).toBeVisible();
    console.log(page.viewportSize());
})

test.describe('Small screen',()=>
{
    test.use({viewport:{width:375,height:667}});
    test('Checking the width of the screen',async({page})=>
    {
       await page.goto('/login');
       console.log(page.viewportSize());
       expect(page.viewportSize().width).toBe(375);
    });
});