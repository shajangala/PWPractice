//Clicking a link/button saves a file

import {test,expect} from '@playwright/test';

test('Download first file',async({page})=>
{
     await page.goto('https://the-internet.herokuapp.com/download');
     const firstlink= await page.locator('#content a').first().textContent();
     console.log(firstlink);
     const downloadPromise=page.waitForEvent('download');
     await page.locator('#content a').first().click();
     const download=await downloadPromise;
     expect(download.suggestedFilename()).toBe(firstlink);
});

test('Save the file',async({page})=>{
      await page.goto('https://the-internet.herokuapp.com/download');
      const downloadPromise=page.waitForEvent('download');
      await page.locator('#content a').first().click();
      const download=await downloadPromise;
      await download.saveAs('downloads/'+download.suggestedFilename());
      console.log(download.suggestedFilename());
});