//Multiple windows/tab- Some links open in a new tab/window. e.g,Open in new tab. PW teaches every page as a separate page object.

import {test,expect} from '@playwright/test';

test('Open and check the new tab',async({page})=>
{
     await page.goto('https://the-internet.herokuapp.com/windows');
     const newTabPromise=page.waitForEvent('popup');
     await page.getByRole('link',{name:'Click Here'}).click();
     const newTab=await newTabPromise;
     await expect(newTab).toHaveURL(/\/windows\/new$/);
     await expect(newTab.getByRole('heading',{name:'New Window',level:3})).toHaveText('New Window');

});

test('Both tabs should work',async({page,context})=>
{
    await page.goto('https://the-internet.herokuapp.com/windows');
    const newTabPromise=page.waitForEvent('popup');
    await page.getByRole('link',{name:'Click Here'}).click();
    const newpage=await newTabPromise;
    await expect(page.getByRole('heading',{name:'Opening a new window'})).toHaveText('Opening a new window');
    await expect(context.pages().length).toBe(2);
    await newpage.close();
    await expect(context.pages()).toHaveLength(1);

});