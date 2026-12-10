// Drag and Drop- When we press mouse on an element then move to another place is called drag and drop.
// example like reordering items of an page.

import {test,expect} from '@playwright/test';
let source;
let target;
test.beforeEach(async({page})=>{
         source=page.locator('#column-a');
         target=page.locator('#column-b');
});

test('drag and drop object',async({page})=>
{

    await page.goto('https://the-internet.herokuapp.com/drag_and_drop');
    await expect(page.locator('#column-a')).toHaveText('A');
    await source.dragTo(target);
    await expect(page.locator('#column-a')).toHaveText('B');
    await expect(page.locator('#column-b')).toHaveText('A');
    await page.dragAndDrop('#column-b','#column-a');
});

test('drag and drop object using manual moves',async({page})=>
{
    
    await page.goto('https://practice.expandtesting.com/drag-and-drop');
    await expect(page.locator('#column-a')).toHaveText('A');
    await source.hover(); //hover the source element
    await page.mouse.down(); // holds the source element for dragging it
    await target.hover(); //drags till the target element found
    await page.mouse.up(); //drop the source element into target
     await expect(page.locator('#column-a')).toHaveText('B');
    await expect(page.locator('#column-b')).toHaveText('A');
});