// File upload - testing a page where user has to upload like resume, photo and excel and soon
// here in playwright we have one problem i.e, once we click upload button operating system window will open which is out of the browser.
// For handling this we have solution setInputFiles() it will handles directly when <input type="file"> element so no OS window.

import {test,expect} from '@playwright/test';
test('File upload1',async({page})=>
{
   await page.goto('https://the-internet.herokuapp.com/upload');
   await page.locator('#file-upload').setInputFiles('test-data/sample.txt');
   await page.getByRole('button',{name:'Upload'}).click();
   await expect(page.getByRole('heading',{name:'File Uploaded!',level:3})).toBeVisible();
   await expect(page.locator('#uploaded-files')).toContainText('sample.txt');
});
test('File upload2',async({page})=>{
   await page.goto('https://the-internet.herokuapp.com/upload');
   await page.locator('#file-upload').setInputFiles('test-data/sample.txt');
   await expect(page.locator('#file-upload')).toHaveValue(/\.txt$/);
   await page.locator('#file-upload').setInputFiles([]);
   await expect(page.locator('#file-upload')).toHaveValue('');
});
test('File upload3',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/upload');
    const filechooserPromise=page.waitForEvent('filechooser');
    await page.locator('#file-upload').click();
    const filechoose=await filechooserPromise;
    await filechoose.setFiles('test-data/sample.txt');
});