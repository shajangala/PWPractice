// Built-in assertions: These are playwright defined assertion methods to check the button, text, URL, Title and so on 
import {test,expect} from '@playwright/test';
test('Built-in Assertions',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/login');
    await expect(page).toHaveTitle('The Internet');
    await expect(page).toHaveURL(/login/);
    await expect(page.locator('button[type="submit"]')).toBeEnabled();
    await expect(page.locator('button[type="submit"]')).not.toBeDisabled();
    await expect(page.locator('#username')).toBeEditable();
    await expect(page.locator('#username')).toHaveValue('');
    await expect(page.locator('#username')).toBeEmpty();
    await expect(page.locator('#username')).toHaveAttribute('type','text');
    await expect(page.locator('#password')).toHaveAttribute('type','password');
    await expect(page.locator('#flash')).not.toBeVisible();
});