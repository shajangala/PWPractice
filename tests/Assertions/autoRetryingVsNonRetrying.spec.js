//Assertion - The check at the end of the test whether the expected result is present or not.

import {test,expect} from '@playwright/test';
// Auto-retrying assertion toHaveText(),toBeChecked(),toHaveValue(),toContainText(),toBeFocused(),toHaveCount(),toHaveTitle(),toHaveURL()
test('Auto-retrying Assertion',async({page})=>
{
     await page.goto('https://the-internet.herokuapp.com/dynamic_loading/2');
     await page.getByRole('button',{name:'Start'}).click();
     await expect(page.locator('#finish')).toHaveText('Hello World!');
});

// Non-retrying assertion toBe(),toEqual(),toContain(),toBeTruthy()
test('Non-retrying Assertion',async({page})=>
{
     await page.goto('https://the-internet.herokuapp.com/dynamic_loading/2');
     await page.getByRole('button',{name:'Start'}).click();
     const msg= await page.locator('#finish').isVisible();
    // expect(msg).toBe(true);

});