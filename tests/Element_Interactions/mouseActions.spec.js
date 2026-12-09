// Mouse Actions are nothing but how the user does with the mouse like click, doubleclick, right click and hover.

import {test,expect} from '@playwright/test';
test('Mouse Actions1',async({page})=>{
      await page.goto('https://demoqa.com/buttons');
      //dblclick()- double clicks the button.
      await page.getByRole('button',{name:'Double Click Me'}).dblclick();
      await expect(page.getByText('You have done a double click')).toBeVisible();
      //click({button:'right})- There is no right click in playwright so we use option click() 
      await page.getByRole('button',{name:'Right Click Me'}).click({button:'right'});
      await expect(page.getByText('You have done a right click')).toBeVisible();
      //click()- It clicks a normal click
      await page.getByRole('button',{name:'Click Me',exact:true}).click();
      await expect(page.getByText('You have done a dynamic click')).toBeVisible();
});

test('Mouse Actions2',async({page})=>{
await page.goto('https://the-internet.herokuapp.com/hovers');
await expect(page.getByRole('heading',{name:'user1'})).not.toBeVisible();
await expect(page.getByRole('link',{name:'View profile'})).not.toBeVisible();
await page.locator('.figure:nth-child(3)').hover();
await expect(page.getByRole('heading',{name:'user1',level:5})).toBeVisible();
await page.getByRole('link',{name:'View profile'}).nth(0).click();
await expect(page).toHaveURL('https://the-internet.herokuapp.com/users/1'); 
});

test('Mouse Actions3',async({page})=>{
const text="Good";
await page.goto('https://testautomationpractice.blogspot.com/');
await page.locator('#field1').fill(text);
await page.getByRole('button',{name:'Copy Text'}).dblclick();
await expect(page.locator('#field2')).toHaveValue(text);
});