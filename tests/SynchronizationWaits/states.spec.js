// states- In playwright we have visible, hidden, attatched and detached for checking this we use waitFor().

import {test,expect} from '@playwright/test';

test('state practice',async({page})=>{
     await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
     await expect(page.locator('input[type="checkbox"]')).toBeAttached();
     await page.getByRole('button',{name:'Remove'}).click();
     await page.locator('input[type="checkbox"]').waitFor({state:'detached'});
     await expect(page.locator('#message')).toHaveText("It's gone!");
     await expect(page.locator('input[type="checkbox"]')).toBeHidden();
     await page.getByRole('button',{name:'Add'}).click();
     await page.locator('input[type="checkbox"]').waitFor();
     await expect(page.locator('#message')).toHaveText("It's back!");

});