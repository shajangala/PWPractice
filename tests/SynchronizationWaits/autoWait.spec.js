// auto wait mechanism of PW is whether the the element(locator) is found, visble,stable, clickable or editable, receving events

import {test,expect} from '@playwright/test';
test('autowait',async({page})=>
{
     await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
     await expect(page.locator('input[type="text"]')).toBeDisabled();
     await page.getByRole('button',{name:'Enable'}).click();
     await page.locator('input[type="text"]').fill("hello");
     await expect(page.locator('input[type="text"]')).toHaveValue('hello');
     await expect(page.locator('input[type="text"]')).toBeEnabled();
     await expect(page.locator('#message')).toHaveText("It's enabled!");
});

