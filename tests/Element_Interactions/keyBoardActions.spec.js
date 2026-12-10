// Keyboard actions - It is like pressing the enter,tab,esc, control+A, backspace/delete, arrows.
// example - moving to next input field we use tab, unneccesary dialogues we will close with esc, submitting the form Enter.

import {test,expect} from '@playwright/test';
test('keyboard actions1',async({page})=>
{
    await page.goto('https://the-internet.herokuapp.com/key_presses');
    await page.locator('#target').press("Tab");
    await expect(page.locator('#result')).toHaveText('You entered: TAB');
    await page.keyboard.press('Escape');
    await expect(page.locator('#result')).toHaveText('You entered: ESCAPE');
    await page.locator('#target').pressSequentially('abc');
    await expect(page.locator('#target')).toHaveValue('abc');
    await expect(page.locator('#result')).toHaveText('You entered: C');
    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.press('Backspace');
    await expect(page.locator('#target')).toHaveValue('');
});
test('keyboard actions2',async({page})=>{
   await page.goto('https://the-internet.herokuapp.com/login');
   await page.getByLabel('Username').fill('tomsmith');
   await page.getByLabel('Username').press('Tab');
   await expect(page.getByLabel('Password')).toBeFocused();
   await page.getByLabel('Password').fill('SuperSecretPassword!');
   await page.keyboard.press('Enter');
   await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure');
   await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
});