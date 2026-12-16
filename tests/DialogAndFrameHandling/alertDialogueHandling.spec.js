//Dialogs- Dialogs are browser pop-ups that come from JS, not from HTML.

import {test,expect} from '@playwright/test';
test('Alert',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    page.once('dialog',async dialog=>
    {
       expect(dialog.type()).toBe('alert');
       expect(dialog.message()).toBe('I am a JS Alert');
       await dialog.accept();
    });
    await page.getByRole('button',{name:'Click for JS Alert'}).click();
    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
});

test('Confirm',async({page})=>{
      await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
      page.once('dialog',async dialog=>{
          await dialog.dismiss();
      });
      await page.getByRole('button',{name:'Click for JS Confirm'}).click();
      await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
});

test('Prompt',async({page})=>
{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
   page.once('dialog',async dialog=>{
       await dialog.accept('Shamili');
   });
   await page.getByRole('button',{name:'Click for JS Prompt'}).click();
    await expect(page.locator('#result')).toHaveText('You entered: Shamili');
});

test('No listener',async({page})=>
{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    await page.getByRole('button',{name:'Click for JS Confirm'}).click();
        await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
});