//date picker- it is a field where user can select the date

import {test,expect} from '@playwright/test';
test('Native date picker',async({page})=>{
     await page.goto('https://testautomationpractice.blogspot.com/');
     await page.locator('#start-date').fill('2026-12-25');
     await expect(page.locator('#start-date')).toHaveValue('2026-12-25');
});

test('Custom picker',async({page})=>
{
     await page.goto('https://testautomationpractice.blogspot.com/');
     await page.locator('#datepicker').fill('25/12/2026');
     await expect(page.locator('#datepicker')).toHaveValue('25/12/2026');
});

test('Custom date picker',async({page})=>
{
     await page.goto('https://testautomationpractice.blogspot.com/');
     await page.locator('#datepicker').click();
     while(true)
     {
     const month= await page.locator('.ui-datepicker-month').textContent();
     const year= await page.locator('.ui-datepicker-year').textContent();
     if(month==='March' && year==='2027') 
        break;
     await page.locator('.ui-icon-circle-triangle-e').click();
    }
    await page.locator('a[data-date="10"]').click();
    await expect(page.locator('#datepicker')).toHaveValue('03/10/2027');
});