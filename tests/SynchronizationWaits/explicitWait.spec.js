// Explicit wait- A wait that the tester given for some action/something which auto-waiting doesn't know.

import {test,expect} from '@playwright/test';

test('Explicit wait',async({page})=>
{
     await page.goto('https://the-internet.herokuapp.com/login');
     await page.locator('#username').fill('tomsmith');
     await page.locator('#password').fill('SuperSecretPassword!');
     await page.locator('button[type="submit"]').click();
     await page.waitForURL(/secure/);
     await expect(page.locator('#flash')).toContainText('You logged into a secure area!');

});
test('Explicit wait2',async({page})=>
{
      await page.goto('https://the-internet.herokuapp.com/dynamic_loading/2');
      await page.waitForLoadState('domcontentloaded');
      await page.getByRole('button',{name:'Start'}).click();
      await page.locator('#loading').waitFor({state:'hidden',timeout:1000});
      await expect(page.locator('#finish').getByRole('heading',{name:'Hello World!'})).toBeVisible();
});