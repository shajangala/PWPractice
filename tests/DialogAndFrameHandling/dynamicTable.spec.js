// A dynamic table is a table where data or structure changes

import {test,expect} from '@playwright/test';

test('Find a column',async({page})=>
{
     await page.goto('https://practice.expandtesting.com/dynamic-table');
     const headerArray = await page.locator('table[class="table table-striped"] thead tr th').allTextContents();
     console.log(headerArray);
     const indexOfCPU= headerArray.indexOf('CPU');
     console.log(indexOfCPU);
     expect(indexOfCPU).not.toBe(-1);

});

test.only('Chrome CPU matches the label',async({page})=>
{
    await page.goto('https://practice.expandtesting.com/dynamic-table');
    const columnHeader= await page.locator('table[class="table table-striped"] thead tr th').allTextContents();
    const index1=columnHeader.indexOf('CPU');
    console.log(index1);
    const chromeRow= page.locator('table[class="table table-striped"] tbody tr').filter({hasText:'Chrome'});
    const cpuValue= await chromeRow.locator('table[class="table table-striped"] tbody tr td').nth(1).textContent();
    console.log(cpuValue);


});