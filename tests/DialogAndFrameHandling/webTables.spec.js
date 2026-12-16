//web table- Web table is data in rows and columns made with HTML table tags.

import {test,expect} from '@playwright/test';

test('table structure',async({page})=>
{
    await page.goto('https://the-internet.herokuapp.com/tables');
    await expect(page.locator('#table1 tbody tr')).toHaveCount(4);
    await expect(page.locator('#table1 thead th')).toHaveCount(6);
    await expect(page.locator('#table1 thead th').nth(0)).toHaveText('Last Name');
});

test('Find a row by text',async({page})=>
{
    await page.goto('https://the-internet.herokuapp.com/tables');
    const Doerow= page.locator('#table1 tbody tr').filter({hasText:'Doe'});
    await expect(Doerow.locator('td').nth(2)).toHaveText('jdoe@hotmail.com');
    await expect(Doerow.locator('td').nth(3)).toHaveText('$100.00');
});

test('Read a whole column',async({page})=>
{
     await page.goto('https://the-internet.herokuapp.com/tables');
     const column1=await page.locator('#table1 tbody tr td:nth-child(1)').allTextContents();
     console.log(column1);
     expect(column1).toEqual(["Smith", "Bach", "Doe", "Conway"]);

});

test('Each row with Loop',async({page})=>
{
     await page.goto('https://the-internet.herokuapp.com/tables');
     const rows=await page.locator('#table1 tbody tr').count();
     let firstName=await page.locator('#table1 tbody tr td:nth-child(2)').allTextContents();
     let eMail=await page.locator('#table1 tbody tr td:nth-child(3)').allTextContents();
     for(let i=0;i<rows;i++)
     {  
        console.log(`${firstName[i]}-${eMail[i]}`);
     }
});

test('Click edit button',async({page})=>
{
      await page.goto('https://the-internet.herokuapp.com/tables');
      await page.locator('#table1 tbody tr').filter({hasText:'Bach'}).getByRole('link',{name:'Edit'}).click();
      await expect(page).toHaveURL(/#edit$/);
});
