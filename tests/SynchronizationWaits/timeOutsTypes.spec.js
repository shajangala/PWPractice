//timeouts - The maximum timeout playwright waits before it gives up and fails. Without timeouts a broken test would wait forever.

import {test,expect} from '@playwright/test';
test('Timeouts1',async({page})=>
{
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/2');
    await page.getByRole('button',{name:'Start'}).click();
    await expect(page.locator('#finish')).toBeVisible({timeout:10000});
});

test('Timeouts2',async({page})=>
{
    await test.slow();
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/2');
    await page.getByRole('button',{name:'Start'}).click();
    await expect(page.locator('#finish')).toBeVisible({timeout:10000});
});

test('Timeouts3',async({page})=>
{
    test.setTimeout(3000); 
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/2');
     await page.getByRole('button',{name:'Start'}).click();
    await expect(page.locator('#finish')).toBeVisible({timeout:10000});
    //Get the timeout error because the test is 3s Hello world will come 5+s 
    // if we give 10s the timeout is 3s so Hello world will visible after around 3s later so it will fail
});